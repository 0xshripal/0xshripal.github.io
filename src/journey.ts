import { createArtwork } from "./journeyArt";

const clamp = (n: number, max = 1) => Math.min(max, Math.max(0, n));

export function setupJourney() {
  const details = document.querySelector<HTMLDetailsElement>(".journey")!;
  const cover = details.querySelector("summary")!;
  const track = details.querySelector<HTMLElement>(".journey-track")!;
  const frame = details.querySelector<HTMLElement>(".journey-frame")!;
  const next = details.querySelector<HTMLButtonElement>(".journey-next")!;
  const close = details.querySelector<HTMLButtonElement>(".journey-close")!;
  const canvas = frame.querySelector("canvas")!;
  const scenes = Array.from(frame.querySelectorAll("li"));
  const steps = Array.from(frame.querySelectorAll<HTMLButtonElement>(".journey-steps button"));
  const last = steps.length - 1;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let draw: ReturnType<typeof createArtwork>;
  let current = -1, offset = 0, stride = 1, pending = 0, entered = 0;
  let playing = false;
  let previous = -1, painted = 0, updated = 0;

  function select(index: number) {
    if (current === index) return;
    if (scenes[current]?.contains(document.activeElement)) frame.focus({ preventScroll: true });
    current = index;
    scenes.forEach((scene, i) => {
      scene.classList.toggle("is-current", i === index);
      if (i === index) steps[i].setAttribute("aria-current", "step");
      else steps[i].removeAttribute("aria-current");
    });
    const done = current === last;
    next.querySelector("span + span")!.textContent = done ? "Tech stack" : "Scroll to explore";
    next.setAttribute("aria-label", done ? "Continue to tech stack" : "Next chapter");
  }

  function render(time: number) {
    pending = 0;
    if (!playing || document.hidden) return;
    const rect = track.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const pos = clamp((offset - rect.top) / stride, last);
    const intro = Math.pow(clamp(1 - (time - entered) / 760), 3);
    select(Math.round(pos));
    if (previous !== pos) {
      steps.forEach((button, i) => {
        button.style.setProperty("--fill", String(clamp((pos - i + .5) * 2)));
      });
      frame.style.setProperty("--angle", (pos * 114 - 25) + "deg");
      previous = pos;
    }

    // Keep the destination inside the intact part of each model. Only the
    // particles settle after a wheel tick, never the reader's scroll position.
    const target = current + (pos - current) * .3;
    const elapsed = Math.min(45, Math.max(1, time - updated));
    updated = time;
    painted += (target - painted) * (1 - Math.exp(-elapsed / 144));
    if (Math.abs(target - painted) < .003) painted = target;
    draw?.(painted, intro);
    if (intro || painted !== target) schedule();
  }

  function schedule() {
    if (playing && !pending) pending = requestAnimationFrame(render);
  }

  function layout() {
    if (!details.open) return;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const compact = width <= 760;
    const panel = Math.min(780, height);
    offset = Math.round((height - panel) / 2);
    stride = Math.round(panel * .86);
    track.style.setProperty("--frame", panel + "px");
    track.style.setProperty("--offset", offset + "px");
    track.style.setProperty("--distance", (last + .3) * stride + "px");
    track.style.setProperty("--orbit", (panel - 192) * .83 + "px");
    playing = !reduced.matches && height >= (compact ? 560 : 480) && width >= 300;
    details.classList.toggle("is-playing", playing);
    // Large text, zoom and short landscape displays get a normal flowing list.
    if (playing && (frame.scrollHeight > panel + 2 || canvas.clientHeight < 110)) {
      details.classList.remove("is-playing");
      playing = false;
    }
    if (playing) {
      if (!draw) draw = createArtwork(canvas, compact || (navigator.hardwareConcurrency || 8) <= 4);
      const resolution = Math.min(960, Math.ceil(Math.min(canvas.clientWidth, canvas.clientHeight) * Math.min(2, devicePixelRatio)));
      if (canvas.width !== resolution) canvas.width = canvas.height = resolution;
      previous = -1;
      schedule();
    }
  }

  function go(index: number) {
    if (!playing) return;
    if (index > last) {
      document.getElementById("stack")!.scrollIntoView();
      return;
    }
    const top = window.scrollY + track.getBoundingClientRect().top - offset;
    window.scrollTo({ top: top + clamp(index, last) * stride, behavior: "smooth" });
  }

  function onKey(event: KeyboardEvent) {
    if (!details.open || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") {
      const rect = frame.getBoundingClientRect();
      if (rect.top < innerHeight && rect.bottom > 0) details.open = false;
    } else if (playing && frame.contains(event.target as Node)) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        go(current + (event.key === "ArrowRight" ? 1 : -1));
      }
    }
  }

  function toggle() {
    cancelAnimationFrame(pending);
    pending = 0;
    playing = false;
    details.classList.remove("is-playing");
    if (!details.open) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", layout);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener?.("change", layout);
      draw = undefined;
      canvas.width = canvas.height = 1;
      cover.focus({ preventScroll: true });
      details.scrollIntoView({ block: "center", behavior: "instant" });
      return;
    }
    entered = performance.now();
    updated = entered;
    painted = 0;
    current = -1;
    select(0);
    layout();
    frame.focus({ preventScroll: true });
    if (playing) {
      const top = window.scrollY + track.getBoundingClientRect().top - offset;
      window.scrollTo({ top, behavior: "instant" });
    } else details.scrollIntoView({ block: "start", behavior: "instant" });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", layout);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener?.("change", layout);
  }

  steps.forEach((button, i) => button.addEventListener("click", () => go(i)));
  next.addEventListener("click", () => go(current + 1));
  close.addEventListener("click", () => { details.open = false; });
  details.classList.add("is-ready");
  details.addEventListener("toggle", toggle);
  if (details.open) toggle();
}
