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

function setupEmail() {
  const button = document.querySelector<HTMLButtonElement>("#copy")!;
  const link = document.querySelector<HTMLAnchorElement>(".email a")!;
  const feedback = document.querySelector("#confirmation")!;
  if (!navigator.clipboard?.writeText) return;
  button.hidden = false;
  let reset: number;
  button.addEventListener("click", async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(link.textContent!.trim());
      feedback.textContent = "Email address copied";
      button.classList.add("copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      feedback.textContent = "Select and copy the email address manually.";
    }
    reset = window.setTimeout(() => {
      feedback.textContent = "";
      button.classList.remove("copied");
    }, 1800);
  });
}

document.querySelector("#year")!.textContent = String(new Date().getFullYear());
setupThemes();
setupEmail();
observePresence();
