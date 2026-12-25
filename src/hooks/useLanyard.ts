import { profileSnapshot } from "../profileSnapshot";

const labels = { online: "Online", idle: "Idle", dnd: "Do not disturb", offline: "Offline" };
type Presence = {
  discord_status: keyof typeof labels;
  discord_user: {
    id: string;
    username: string;
    global_name?: string | null;
    avatar?: string | null;
    avatar_decoration_data?: { asset: string } | null;
  };
  spotify?: { song: string; artist: string };
  activities?: { type: number; name: string; details?: string; state?: string }[];
};

// Keep the masthead and the full-size profile in sync, retaining the build
// snapshot while a new image downloads or if the CDN cannot be reached.
function avatarUpdater() {
  const avatars = document.querySelectorAll<HTMLImageElement>(".avatar");
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!;
  const localAvatar = avatars[0].src;
  const localFrame = document.querySelector<HTMLImageElement>(".frame")?.src;
  let avatar = profileSnapshot.avatarHash;
  let frame = profileSnapshot.decorationAsset;

  return (user: Presence["discord_user"]) => {
    const hash = user.avatar;
    const asset = user.avatar_decoration_data?.asset ?? null;
    if (hash && hash !== avatar && /^\w+$/.test(hash)) {
      avatar = hash;
      const next = new Image();
      next.onload = () => {
        if (avatar !== hash) return;
        avatars.forEach(img => { img.src = next.src; });
        icon.href = next.src;
      };
      next.onerror = () => { if (avatar === hash) avatar = null; };
      next.src = hash === profileSnapshot.avatarHash ? localAvatar
        : "https://cdn.discordapp.com/avatars/" + user.id + "/" + hash + ".png?size=128";
    }
    if (asset === frame) return;
    if (!asset) {
      frame = null;
      document.querySelectorAll(".portrait .frame").forEach(img => img.remove());
    } else if (/^\w+$/.test(asset)) {
      frame = asset;
      const next = new Image();
      next.onload = () => {
        if (frame !== asset) return;
        avatars.forEach(img => {
          const decoration = img.parentElement!.querySelector<HTMLImageElement>(".frame") ?? new Image();
          decoration.className = "frame";
          decoration.alt = "";
          decoration.src = next.src;
          if (!decoration.isConnected) img.after(decoration);
        });
      };
      next.onerror = () => { if (frame === asset) frame = null; };
      next.src = asset === profileSnapshot.decorationAsset && localFrame ? localFrame
        : "https://cdn.discordapp.com/avatar-decoration-presets/" + asset + ".png?size=160&passthrough=true";
    }
  };
}

export function observePresence() {
  const link = document.querySelector<HTMLAnchorElement>("#discord")!;
  const status = document.querySelector<HTMLElement>("#presence")!;
  const activity = document.querySelector<HTMLElement>("#activity")!;
  const name = document.querySelector("#discord-name")!;
  const handle = document.querySelector("#discord-handle")!;
  const id = link.pathname.split("/").pop()!;
  const updateAvatar = avatarUpdater();
  let nearby = !("IntersectionObserver" in window);
  let socket: WebSocket | null = null;
  let ping: number | undefined;
  let timeout: number | undefined;
  let retry: number | undefined;
  let request: AbortController | null = null;
  let delay = 5000;

  function showStatus(text: string, value = "") {
    status.dataset.value = value;
    status.textContent = text;
    if (!value) activity.hidden = true;
  }

  function display(data: Presence) {
    const user = data.discord_user;
    if (user.username) {
      name.textContent = user.global_name || user.username;
      handle.textContent = "@" + user.username;
    }
    updateAvatar(user);
    const state = data.discord_status;
    if (Object.prototype.hasOwnProperty.call(labels, state)) showStatus(labels[state], state);
    else showStatus("Status unavailable");
    const app = data.activities?.find(item => item.type !== 4 && item.name !== "Spotify");
    const track = data.spotify;
    const details = [
      track && "Listening to " + track.song + " by " + track.artist,
      app && [app.name, app.details].filter(Boolean).join(" · "),
    ].filter(Boolean);
    activity.replaceChildren();
    const addActivity = (text: string, platform: string) => {
      if (activity.childNodes.length) activity.append(document.createTextNode(" / "));
      const brand = platform.toLowerCase();
      const key = brand.includes("spotify") ? "spotify" : brand.includes("youtube") ? "youtube" : brand.includes("apple music") ? "applemusic" : "";
      if (key) {
        const logo = document.createElement("img");
        logo.src = "https://cdn.simpleicons.org/" + key + "/" + (key === "spotify" ? "1DB954" : key === "youtube" ? "FF0000" : "FA243C");
        logo.alt = platform;
        logo.width = 16;
        logo.height = 16;
        logo.style.cssText = "display:inline-block;vertical-align:-3px;margin-right:6px";
        logo.onerror = () => logo.remove();
        activity.append(logo);
      }
      activity.append(document.createTextNode(text));
    };
    if (track) addActivity("Listening to " + track.song + " by " + track.artist, "Spotify");
    if (app) addActivity(app.type === 2 ? "Listening to " + ([app.details, app.state].filter(Boolean).join(" · ") || app.name) : [app.name, app.details].filter(Boolean).join(" · "), app.name);
    activity.hidden = !details.length || !status.dataset.value || state === "offline";
  }

  function stop() {
    window.clearTimeout(timeout);
    window.clearTimeout(retry);
    window.clearInterval(ping);
    retry = undefined;
    request?.abort();
    request = null;
    const old = socket;
    socket = null;
    old?.close();
    showStatus("Status unavailable");
  }

  // If a network blocks WebSockets, fetch a fresh status while backing off.
  // Never treat a failed connection as an offline Discord user.
  async function fallback() {
    stop();
    const controller = new AbortController();
    request = controller;
    timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch("https://api.lanyard.rest/v1/users/" + id, {
        cache: "no-store", signal: controller.signal,
      });
      const data = response.ok && (await response.json()).data;
      if (request === controller && data?.discord_user?.id === id) display(data);
    } catch { /* Keep the public profile and the unavailable label. */ }
    if (request !== controller) return;
    window.clearTimeout(timeout);
    request = null;
    retry = window.setTimeout(() => { retry = undefined; connect(); }, delay);
    delay = Math.min(60000, delay * 2);
  }

  function connect() {
    if (!nearby || document.hidden || !navigator.onLine) return stop();
    if (socket || request || retry !== undefined) return;
    if (!status.dataset.value) showStatus("Checking…");
    let ws: WebSocket;
    try { ws = new WebSocket("wss://api.lanyard.rest/socket"); }
    catch { void fallback(); return; }
    socket = ws;
    timeout = window.setTimeout(fallback, 7000);
    ws.onmessage = event => {
      if (ws !== socket || ws.readyState !== WebSocket.OPEN) return;
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (msg?.op === 1 && msg.d?.heartbeat_interval >= 1000) {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }));
        window.clearInterval(ping);
        ping = window.setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send('{"op":3}');
        }, msg.d.heartbeat_interval);
      } else if (msg?.op === 0 && msg.d?.discord_user?.id === id) {
        window.clearTimeout(timeout);
        delay = 5000;
        display(msg.d);
      }
    };
    ws.onclose = () => { if (socket === ws) void fallback(); };
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      connect();
    }, { rootMargin: "150px" }).observe(link);
  } else connect();
  document.addEventListener("visibilitychange", connect);
  window.addEventListener("online", connect);
  window.addEventListener("offline", stop);
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", connect);
}
