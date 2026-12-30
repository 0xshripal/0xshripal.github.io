import { server } from "../social.json";

// The checked-in icon, name and invite work without a live API connection.
// Only ask Discord for a fresh member count when this card comes into view.
export function observeServer() {
  const link = document.querySelector<HTMLAnchorElement>("#invite")!;
  const online = document.querySelector<HTMLElement>("#server-online")!;
  const members = document.querySelector<HTMLElement>("#server-members")!;
  const icon = document.querySelector<HTMLImageElement>("#server-icon")!;
  const name = document.querySelector("#server-name")!;
  const endpoint = "https://discord.com/api/v10/invites/" + server.code + "?with_counts=true";
  let nearby = !("IntersectionObserver" in window);
  let loading = false;
  let nextCheck = 0;
  let timer: number | undefined;

  async function update() {
    window.clearTimeout(timer);
    if (loading || !nearby || document.hidden || !navigator.onLine) return;
    if (Date.now() < nextCheck) {
      timer = window.setTimeout(update, nextCheck - Date.now());
      return;
    }
    loading = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(endpoint, {
        signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer",
      });
      const invite = response.ok && await response.json();
      if (invite.code !== server.code || invite.guild?.id !== server.id) {
        online.hidden = true;
        return;
      }
      const total = invite.approximate_member_count;
      const active = invite.approximate_presence_count;
      if (Number.isSafeInteger(total) && total >= 0) {
        members.textContent = total.toLocaleString("en-IN") + (total === 1 ? " member" : " members");
        members.title = "Approximate member count from Discord";
      }
      online.hidden = !Number.isSafeInteger(active) || active < 0 || !Number.isSafeInteger(total) || total < active;
      if (!online.hidden) {
        online.textContent = active.toLocaleString("en-IN") + " online /";
        online.title = "Approximate online count from Discord";
      }
      if (invite.guild.name) name.textContent = invite.guild.name;
      const hash = invite.guild.icon;
      if (hash && hash !== server.iconHash && /^\w+$/.test(hash)) {
        const url = "https://cdn.discordapp.com/icons/" + server.id + "/" + hash + ".webp?size=128";
        if (url !== icon.src) {
          const next = new Image();
          next.onload = () => { icon.src = url; };
          next.src = url;
        }
      }
    } catch {
      online.hidden = true;
    } finally {
      window.clearTimeout(timeout);
      loading = false;
      nextCheck = Date.now() + 120000;
      if (nearby && !document.hidden) timer = window.setTimeout(update, 120000);
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      update();
    }, { rootMargin: "150px" }).observe(link);
  } else update();
  document.addEventListener("visibilitychange", update);
  window.addEventListener("offline", () => { online.hidden = true; });
  window.addEventListener("online", () => { nextCheck = 0; update(); });
}
