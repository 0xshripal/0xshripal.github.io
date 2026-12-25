import { observePresence } from "./hooks/useLanyard";

function setupThemes() {
  const control = document.querySelector<HTMLDetailsElement>(".theme")!;
  const options = control.querySelectorAll("button");
  const toggle = control.querySelector("summary")!;
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const sync = () => {
    const mode = root.dataset.theme || "system";
    const dark = mode === "dark" || (mode === "system" && system.matches);
    document.querySelector('meta[name="theme-color"]')!.setAttribute("content", dark ? "#13161b" : "#fbfaf9");
    options.forEach(option => option.setAttribute("aria-pressed", String(option.value === mode)));
  };
  sync();
  if (system.addEventListener) system.addEventListener("change", sync);
  options.forEach(option => option.addEventListener("click", () => {
    root.dataset.theme = option.value;
    try { localStorage.setItem("theme-preference", option.value); } catch {}
    sync();
    control.open = false;
    toggle.focus({ preventScroll: true });
  }));
  const dismiss = (event: Event) => {
    if (control.open && !control.contains(event.target as Node)) control.open = false;
  };
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  control.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      control.open = false;
      toggle.focus();
    }
  });
  control.hidden = false;
}

function setupCopy(trigger: string, source: string, status: string, label: string) {
  const button = document.querySelector<HTMLButtonElement>(trigger)!;
  const content = document.querySelector(source)!;
  const feedback = document.querySelector(status)!;
  if (!navigator.clipboard?.writeText) return;
  button.hidden = false;
  let reset: number;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(content.textContent!.trim());
      feedback.textContent = label + " copied";
      button.classList.add("copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(content);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      feedback.textContent = "Select and copy the " + label + " manually.";
    }
    reset = window.setTimeout(() => {
      feedback.textContent = "";
      button.classList.remove("copied");
    }, 1800);
  });
}

document.querySelector("#year")!.textContent = String(new Date().getFullYear());
setupThemes();
setupCopy("#copy", ".email a", "#confirmation", "Email address");
setupCopy("#copy-id", "#discord-number", "#id-confirmation", "Discord user ID");
observePresence();


// Resolve the public server identity from its permanent invite.
async function loadServerIdentity() {
  try {
    const response = await fetch("https://discord.com/api/v10/invites/NusKxP8PVu");
    if (!response.ok) return;
    const { guild } = await response.json();
    if (!guild) return;
    const name = document.querySelector("#server-name");
    if (name && typeof guild.name === "string") name.textContent = guild.name;
    const avatar = document.querySelector<HTMLImageElement>("#server-avatar");
    if (!avatar || !/^\d+$/.test(guild.id) || !/^(a_)?[a-f0-9]+$/.test(guild.icon || "")) return;
    avatar.addEventListener("load", () => {
      avatar.hidden = false;
      avatar.parentElement?.querySelector("svg")?.setAttribute("style", "display:none");
    }, { once: true });
    avatar.src = "https://cdn.discordapp.com/icons/" + guild.id + "/" + guild.icon + ".webp?size=128";
  } catch { /* Keep the branded fallback when the invite API is unavailable. */ }
}
void loadServerIdentity();
