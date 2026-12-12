const el = (id) => document.getElementById(id);
const controls = ['device', 'arch', 'sdk', 'dpi', 'output-format'].map(el);
const output = el('output-format');
const formatKey = 'nation.output-format';
const hosted = document.documentElement.hasAttribute('data-pages');
const apiOrigin = hosted ? 'http://127.0.0.1:3000' : '';
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let options;
let busy = false;
let expiryTimer;

async function api(url, body) {
  const response = await fetch(apiOrigin + url, {
    method: body ? 'POST' : 'GET',
    credentials: hosted ? 'omit' : 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(22_000),
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || 'The server could not complete this request.');
    err.status = response.status;
    err.alternatives = data.alternatives;
    throw err;
  }
  return data;
}

function connectionError() {
  el('connection-state').textContent = 'Server unavailable';
  el('connection').classList.remove('connected');
  el('setup').open = true;
}

// Never probe localhost on page load. Wait for a click before contacting Nation.
async function connect() {
  el('connect').disabled = true;
  el('connection-state').textContent = 'Connecting…';
  try {
    const info = await api('/api/companion');
    if (info.service !== 'nation' || info.protocol !== 1) throw new Error('Unexpected server.');
    el('connection-state').textContent = 'Local server connected';
    el('connection').classList.add('connected');
    el('setup').open = false;
    return true;
  } catch {
    connectionError();
    return false;
  } finally {
    el('connect').disabled = false;
  }
}

function storeLink() {
  if (!hosted) return;
  const link = el('store-link');
  const input = el('query').value.trim();
  link.hidden = !input;
  if (!input) return;
  let pkg = input;
  if (/^(?:https:\/\/)?play\.google\.com\//i.test(input)) {
    try {
      const url = new URL(/^https:/i.test(input) ? input : 'https://' + input);
      pkg = url.searchParams.get('id') || '';
    } catch {
      pkg = '';
    }
  }
  link.href = /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(pkg)
    ? 'https://play.google.com/store/apps/details?id=' + encodeURIComponent(pkg)
    : 'https://play.google.com/store/search?c=apps&q=' + encodeURIComponent(input);
}

function status(message = '', error = false) {
  el('status').textContent = message;
  el('status').classList.toggle('error', error);
  el('status').hidden = !message;
}

function setBusy(value) {
  busy = value;
  if (!value) el('transfer').hidden = true;
  el('generate').disabled = value || !options;
  el('query').readOnly = value;
  el('example').disabled = value;
  el('filters').disabled = value;
  output.disabled = value || !options;
  el('spin').hidden = !value;
  el('down-arrow').hidden = value;
  el('form').setAttribute('aria-busy', String(value));
  el('generate-label').textContent = value ? 'Preparing download' : 'Generate Download Link';
}

function resetResult() {
  storeLink();
  clearTimeout(expiryTimer);
  el('transfer').hidden = true;
  el('result').hidden = true;
  el('ready').hidden = true;
  el('download').removeAttribute('href');
  el('choices').hidden = true;
  el('matches').replaceChildren();
  el('alternatives').hidden = true;
  el('alternatives').replaceChildren();
  status();
}

const dpiLabel = (d) => (d === 'auto' ? 'Auto' : d === 'nodpi' ? 'nodpi' : d + ' dpi');
function sync(profileChanged) {
  const p = options.profiles.find((x) => x.id === el('device').value);
  if (profileChanged) {
    el('arch').value = p.arch;
    el('sdk').value = String(p.sdk);
    el('dpi').value = 'auto';
  }
  const dpi = el('dpi').value;
  el('summary-model').textContent = p.name;
  el('summary-arch').textContent = el('arch').value;
  el('summary-os').textContent = options.systems[el('sdk').value] + ' · API ' + el('sdk').value;
  const format = options.formats.find((item) => item.id === output.value);
  el('summary-format').textContent = format.label;
  el('format-hint').textContent = format.hint;
  el('summary-dpi').textContent =
    dpi === 'auto' ? p.dpi + ' dpi · Auto' : dpi === 'nodpi' ? 'No density split' : dpi + ' dpi';
  el('density-note').textContent =
    dpi === 'auto'
      ? 'Auto uses the selected device’s screen density.'
      : dpi === 'nodpi'
        ? 'Checks the delivery at ' + p.dpi + ' dpi and accepts sets without a density-specific split.'
        : 'Google Play selects the closest published resources for this density.';
}

function showAlternatives(ids) {
  if (!Array.isArray(ids)) return;
  const group = el('alternatives');
  for (const format of options.formats.filter((item) => ids.includes(item.id))) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Use ' + format.label;
    button.addEventListener('click', () => {
      if (busy) return;
      output.value = format.id;
      output.dispatchEvent(new Event('change'));
      el('form').requestSubmit();
    });
    group.append(button);
  }
  group.hidden = !group.childElementCount;
}

function showChoices(choices) {
  if (!choices.length) {
    status('No matching apps found. Try the package ID or the Play Store link.');
    return;
  }
  for (const app of choices) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const title = document.createElement('b');
    const id = document.createElement('small');
    title.textContent = app.name;
    id.textContent = app.id;
    button.append(title, id);
    button.addEventListener('click', () => {
      el('query').value = app.id;
      el('form').requestSubmit();
    });
    li.append(button);
    el('matches').append(li);
  }
  el('choices').hidden = false;
  status('Choose the matching app to generate its link.');
  el('matches').querySelector('button').focus();
}

function showApp(app) {
  el('result').hidden = false;
  el('result-title').textContent = app.name;
  el('result-id').textContent = app.id;
  el('developer').textContent = app.developer || 'Developer unavailable';
  const icon = el('icon');
  const fallback = document.querySelector('.app-fallback');
  icon.hidden = true;
  fallback.hidden = false;
  icon.onload = () => {
    icon.hidden = false;
    fallback.hidden = true;
  };
  icon.onerror = () => {
    icon.hidden = true;
    fallback.hidden = false;
  };
  if (app.icon) icon.src = app.icon;
  else icon.removeAttribute('src');
}

function fileSize(bytes) {
  const power = bytes >= 1024 ** 3 ? 3 : bytes >= 1024 ** 2 ? 2 : bytes >= 1024 ? 1 : 0;
  return (
    (bytes / 1024 ** power).toLocaleString(undefined, { maximumFractionDigits: 2 }) +
    ' ' +
    ['B', 'KiB', 'MiB', 'GiB'][power]
  );
}

function showProgress(progress) {
  el('transfer').hidden = !progress;
  if (!progress) return;
  const { received, total } = progress;
  el('progress').max = total;
  el('progress').value = received;
  el('amount').textContent =
    fileSize(received) + ' / ' + fileSize(total) + ' · ' + Math.floor((received / total) * 100) + '%';
}

function showReady(data) {
  el('ready').hidden = false;
  el('version').textContent =
    data.version === String(data.versionCode)
      ? data.version
      : data.version + ' (' + data.versionCode + ')';
  el('size').textContent = fileSize(data.size);
  el('size').title = data.size.toLocaleString() + ' bytes';
  el('format').textContent = data.ext.toUpperCase();
  const obbs = data.obbCount || 0;
  const apkCount = data.parts - obbs;
  const contents =
    apkCount +
    (apkCount === 1 ? ' APK' : ' APKs') +
    (obbs ? ' and ' + obbs + (obbs === 1 ? ' OBB' : ' OBBs') : '');
  const instructions = {
    apk: 'Single APK, ready to install.',
    apks: contents + '. Open with a split APK installer.',
    xapk: contents + ' with a manifest. Open with an XAPK installer.',
    zip: contents + '. Extract the ZIP to access the original files.',
  };
  el('parts').textContent = instructions[data.ext];
  el('download-label').textContent = 'Direct Download (.' + data.ext + ')';
  if (!/^\/files\/[0-9a-f]{48}$/.test(data.download))
    throw new Error('Invalid download link. Try again.');
  el('download').href = apiOrigin + data.download;
  el('download').download = data.filename;
  el('download').hidden = false;
  el('expires').textContent =
    'Link expires at ' +
    new Date(data.expires).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }) +
    '.';
  expiryTimer = setTimeout(
    () => {
      el('download').removeAttribute('href');
      el('download').hidden = true;
      el('expires').textContent = 'Link expired. Generate a new one to download.';
    },
    Math.max(0, data.expires - Date.now()),
  );
  status('Your download is ready.');
  el('result').scrollIntoView({ block: 'nearest' });
}

async function watch({ token, jobTimeoutMs }) {
  // Allow an extra minute to retrieve the final status after the worker deadline.
  const until = Date.now() + jobTimeoutMs + 60_000;
  let failures = 0;
  while (Date.now() < until) {
    await delay(1800);
    let data;
    try {
      data = await api('/api/jobs/' + token);
      failures = 0;
    } catch (err) {
      if (err.status || ++failures > 3) throw err;
      status('Reconnecting to your download…');
      continue;
    }
    if (data.state === 'ready') {
      showReady(data);
      return;
    }
    showProgress(data.progress);
    status(data.message);
  }
  throw new Error('The job timed out. Generate a new link.');
}

el('form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy || !options) return;
  resetResult();
  setBusy(true);
  try {
    if (hosted && !(await connect())) {
      status('Start Nation on this computer or open the app on Google Play.', true);
      el('connection').scrollIntoView({ block: 'nearest' });
      return;
    }
    status('Looking up the app on Google Play…');
    const lookup = await api('/api/lookup', { query: el('query').value });
    if (lookup.choices) {
      showChoices(lookup.choices);
      return;
    }
    showApp(lookup.app);
    status('Requesting the selected device configuration…');
    const job = await api('/api/jobs', {
      id: lookup.app.id,
      device: el('device').value,
      arch: el('arch').value,
      sdk: Number(el('sdk').value),
      dpi: el('dpi').value,
      format: output.value,
    });
    await watch(job);
  } catch (err) {
    if (hosted && err instanceof TypeError) {
      connectionError();
      status('Lost the local connection. Check that Nation is running and try again.', true);
      return;
    }
    status(
      err.name === 'TimeoutError' ? 'The server took too long to respond. Try again.' : err.message,
      true,
    );
    showAlternatives(err.alternatives);
  } finally {
    setBusy(false);
  }
});

el('query').addEventListener('input', resetResult);
el('example').addEventListener('click', () => {
  resetResult();
  el('query').value = el('example').textContent;
  storeLink();
  el('query').focus();
});
for (const control of controls)
  control.addEventListener('change', () => {
    if (el('choices').hidden) resetResult();
    if (control === output) {
      try {
        localStorage.setItem(formatKey, output.value);
      } catch {
        // The choice still works when storage is disabled.
      }
    }
    sync(control.id === 'device');
  });

try {
  if (hosted) {
    el('connection').hidden = false;
    el('connect').addEventListener('click', async () => {
      if (busy) return;
      if (await connect()) status();
    });
    storeLink();
  }
  options = hosted ? await (await fetch('./options.json?v=1.3')).json() : await api('/api/options');
  el('device').replaceChildren(...options.profiles.map((p) => new Option(p.name, p.id)));
  el('arch').replaceChildren(...options.architectures.map((x) => new Option(x, x)));
  el('sdk').replaceChildren(
    ...Object.entries(options.systems)
      .reverse()
      .map(([v, label]) => new Option('Android ' + label, v)),
  );
  el('dpi').replaceChildren(...options.densities.map((d) => new Option(dpiLabel(d), d)));
  output.replaceChildren(...options.formats.map((item) => new Option(item.label, item.id)));
  try {
    const saved = localStorage.getItem(formatKey);
    if (options.formats.some((item) => item.id === saved)) output.value = saved;
  } catch {
    // Auto is the default in browsers without storage access.
  }
  sync(true);
  setBusy(false);
} catch {
  status('Could not load device profiles. Check the server and refresh this page.', true);
}
