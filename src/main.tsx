import { observeServer } from "./hooks/observeServer";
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
      const value = content instanceof HTMLAnchorElement && content.protocol === "https:"
        ? content.href : content.textContent!.trim();
      await navigator.clipboard.writeText(value);
      feedback.textContent = label + " copied";
      button.classList.add("copied");
    } catch {
      if (content instanceof HTMLAnchorElement && content.protocol === "https:") {
        window.prompt("Copy " + label, content.href);
        return;
      }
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
setupCopy("#copy-instagram", "#instagram", "#instagram-confirmation", "Instagram profile link");
setupCopy("#copy-server-instagram", "#server-instagram", "#server-instagram-confirmation", "Server Instagram profile link");
setupCopy("#copy-invite", "#invite", "#invite-confirmation", "Discord invite link");
observePresence();
observeServer();

// Only an active story confirmed by the owner API gets a ring. The client
// checks expiry even when the page has been open or cached for hours.
const photo = document.querySelector<HTMLElement>(".instagram-photo[data-story-until]");
if (photo) {
  const until = Number(photo.dataset.storyUntil);
  const refresh = () => {
    const left = until - Date.now();
    const active = left > 0 && left <= 86400000;
    photo.classList.toggle("has-story", active);
    if (active) window.setTimeout(() => photo.classList.remove("has-story"), left);
  };
  refresh();
  window.addEventListener("pageshow", refresh);
}
