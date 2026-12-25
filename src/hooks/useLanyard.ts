import { profileSnapshot } from "../profileSnapshot";

const labels = { online: "Online", idle: "Idle", dnd: "Do not disturb", offline: "Offline" };
type Presence = {
  discord_status: keyof typeof labels;
  discord_user: { id: string; username: string; avatar?: string; avatar_decoration_data?: { asset: string } };
  spotify?: { song: string; artist: string };
  activities?: { type: number; name: string; details?: string }[];
};

function updateAvatar(user: Presence["discord_user"]) {
  const avatar = document.querySelector<HTMLImageElement>(".avatar")!;
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')!;
  const frame = document.querySelector<HTMLImageElement>(".frame");
  const asset = user.avatar_decoration_data?.asset;
  if (user.avatar && user.avatar !== profileSnapshot.avatarHash && /^[\w]+$/.test(user.avatar)) {
    const next = new Image();
    next.onload = () => { avatar.src = icon.href = next.src; };
    next.src = "https://cdn.discordapp.com/avatars/" + user.id + "/" + user.avatar + ".png?size=128";
  }
  if (!asset) frame?.remove();
  else if (asset !== profileSnapshot.decorationAsset && /^[\w]+$/.test(asset)) {
    const next = new Image();
    next.className = "frame";
    next.alt = "";
    next.onload = () => frame ? frame.replaceWith(next) : avatar.after(next);
    next.src = "https://cdn.discordapp.com/avatar-decoration-presets/" + asset + ".png?size=160&passthrough=true";
  }
}

// One subscription while Contact is in view. The profile link also works offline.
export function observePresence() {
  const link = document.querySelector<HTMLAnchorElement>("#discord")!;
  const status = document.querySelector<HTMLElement>("#presence")!;
  const activity = document.querySelector<HTMLElement>("#activity")!;
  const id = link.pathname.split("/").pop();
  if (!("IntersectionObserver" in window) || !("WebSocket" in window)) return;
  let nearby = false;
  let socket: WebSocket | null = null;
  let ping: number | undefined;
  let retry: number | undefined;
  let delay = 5000;
  let profileKey = "";

  function display(data: Presence) {
    const user = data.discord_user;
    const key = user.avatar + "/" + user.avatar_decoration_data?.asset;
    if (key !== profileKey) {
      profileKey = key;
      updateAvatar(user);
    }
    status.dataset.value = data.discord_status;
    status.textContent = labels[data.discord_status] || "";
    link.title = "@" + user.username;
    const app = data.activities?.find(item => item.type !== 4 && item.name !== "Spotify");
    const track = data.spotify;
    const details = [
      track && "Listening to " + track.song + " by " + track.artist,
      app && [app.name, app.details].filter(Boolean).join(" · "),
    ].filter(Boolean);
    activity.textContent = details.join(" / ");
    activity.hidden = !details.length;
  }

  function stop() {
    window.clearTimeout(retry);
    window.clearInterval(ping);
    retry = undefined;
    const old = socket;
    socket = null;
    old?.close();
    status.textContent = "";
    activity.hidden = true;
  }

  function connect() {
    if (!nearby || document.hidden || !navigator.onLine) return stop();
    if (socket || retry !== undefined) return;
    let ws: WebSocket;
    try { ws = new WebSocket("wss://api.lanyard.rest/socket"); } catch { return; }
    socket = ws;
    ws.onmessage = event => {
      if (ws !== socket || ws.readyState !== WebSocket.OPEN) return;
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (msg.op === 1 && msg.d?.heartbeat_interval >= 1000) {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: id } }));
        window.clearInterval(ping);
        ping = window.setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send('{"op":3}');
        }, msg.d.heartbeat_interval);
      } else if (msg.op === 0 && msg.d?.discord_user?.id === id) {
        delay = 5000;
        display(msg.d);
      }
    };
    ws.onclose = () => {
      if (socket !== ws) return;
      stop();
      retry = window.setTimeout(() => { retry = undefined; connect(); }, delay);
      delay = Math.min(60000, delay * 2);
    };
  }

  new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    connect();
  }, { rootMargin: "100px" }).observe(link);
  document.addEventListener("visibilitychange", connect);
  window.addEventListener("online", connect);
  window.addEventListener("offline", stop);
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", connect);
}
