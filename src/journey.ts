import { createArtwork } from "./journeyArt";

const frame = document.querySelector<HTMLElement>(".journey-frame")!;
const canvas = frame.querySelector("canvas")!;
const scenes = Array.from(frame.querySelectorAll<HTMLElement>(".scene"));
const captions = scenes.map(scene => scene.querySelector<HTMLElement>(".content")!);
const symbols = scenes.map(scene => scene.querySelector<HTMLElement>(".symbol")!);
const steps = Array.from(frame.querySelectorAll<HTMLButtonElement>(".steps button"));
const prev = frame.querySelector<HTMLButtonElement>(".prev")!;
const next = frame.querySelector<HTMLButtonElement>(".next")!;
const hint = frame.querySelector<HTMLButtonElement>(".next-hint")!;
const status = frame.querySelector<HTMLElement>(".announcement")!;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const last = scenes.length - 1;
const draw = createArtwork(canvas, scenes.map(scene => scene.dataset.art!));
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const root = document.documentElement;
let travel: { from: number; index: number; start: number } | undefined;
let current = -1;
let scheduled = 0;
let width = 0, height = 0, symbolHeight = 0;
let starts: number[] = [], centers: number[] = [], overflows: number[] = [];
let intro = motion.matches || window.scrollY > 0 ? 0 : performance.now();

function select(index: number) {
  if (index === current) return;
  current = index;
  steps.forEach((step, i) => {
    if (i === current) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
    scenes[i].inert = !motion.matches && i !== current;
  });
  prev.disabled = index === 0;
  next.disabled = index === last;
  hint.querySelector("span + span")!.textContent = index === last ? "Play again" : "Scroll to explore";
  status.textContent = (index + 1) + " of " + scenes.length + ", " + steps[index].title;
}

// The page scrolls normally. Derive every moving layer from that same distance,
// including the return trip, so touch inertia and trackpad reversals stay in sync.
function paint(time: number) {
  scheduled = 0;
  if (travel) {
    const u = clamp((time - travel.start) / 840);
    const ease = .5 - .5 * Math.cos(u * Math.PI);
    const top = travel.from + (starts[travel.index] - travel.from) * ease;
    window.scrollTo({ top, behavior: "instant" });
    if (u === 1) cancelTravel();
    else schedule();
  }
  const y = Math.max(0, window.scrollY);
  let i = 0;
  while (i < last && y >= starts[i + 1]) i++;
  const j = Math.min(last, i + 1);
  const overflow = overflows[i];
  const offset = starts[i] + overflow;
  const t = i === last ? 0 : clamp((y - offset) / (starts[j] - offset));
  const position = i + t;
  const active = Math.round(position);
  select(active);
  const reduced = motion.matches;
  const entry = intro && !reduced ? (1 - clamp((time - intro) / 1000)) ** 3 : 0;
  if (!entry) intro = 0;
  else schedule();

  const progress = reduced ? active : position;
  // Keep moving frames inexpensive, then resolve the artwork at display density.
  const moving = entry > .004 || Math.abs(progress - active) > .003;
  const limit = moving ? 520000 : 2500000;
  const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(limit / (width * height)));
  if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr);
  if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr);
  const center = centers[i] + (centers[j] - centers[i]) * (progress - i) - Math.min(overflow, y - starts[i]);
  const tint = draw?.(progress, center, symbolHeight, width, height, entry);
  if (tint) frame.style.setProperty("--ink", "rgb(" + tint + ")");
  captions.forEach((caption, n) => {
    const delta = position - n;
    const distance = Math.abs(delta);
    steps[n].style.setProperty("--filled", String(clamp(progress - n + 1)));
    if (reduced) {
      caption.style.removeProperty("opacity");
      caption.style.removeProperty("transform");
      return;
    }
    const fade = clamp((distance - .045) / .34);
    const opacity = (1 - fade * fade * (3 - 2 * fade)) * (1 - entry);
    caption.style.opacity = String(opacity);
    if (distance > .55) return;
    const zoom = 1 + delta * .68 - entry * .16;
    const shift = height * (.42 * delta + entry * .12);
    caption.style.transform = "translate3d(0," + shift + "px,0) scale(" + zoom + ")";
  });
}

function schedule() {
  if (!scheduled) scheduled = requestAnimationFrame(paint);
}

function measure() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width || !height) return;
  starts = scenes.map(scene => scene.offsetTop);
  symbolHeight = symbols[0].offsetHeight;
  centers = captions.map(caption => caption.offsetTop + symbolHeight / 2);
  overflows = scenes.map(scene => Math.max(0, scene.offsetHeight - height));
  schedule();
}

function cancelTravel() {
  travel = undefined;
  root.classList.remove("travelling");
}

function go(index: number) {
  if (index < 0 || index > last) return;
  const from = window.scrollY;
  intro = 0;
  if (motion.matches || Math.abs(index - current) > 1 || Math.abs(starts[index] - from) < 2) {
    // A direct chapter selection should not flash every intervening chapter.
    cancelTravel();
    if (!motion.matches && index !== current) intro = performance.now();
    window.scrollTo({ top: starts[index], behavior: "instant" });
  } else {
    root.classList.add("travelling");
    travel = { from, index, start: performance.now() };
  }
  schedule();
}

// A single mouse notch is shorter than half a viewport. Give discrete wheel
// gestures a full travel distance. Touch and fine trackpad scrolling stay native.
let wheelAt = -Infinity, wheelDirection = 0, stepping = false;
window.addEventListener("wheel", event => {
  if (event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const now = performance.now();
  const direction = Math.sign(event.deltaY);
  const first = now - wheelAt > 180 || direction !== wheelDirection;
  wheelAt = now;
  wheelDirection = direction;
  if (first) {
    stepping = !overflows[current] && (event.deltaMode !== 0 || Math.abs(event.deltaY) >= 45);
  }
  if (!stepping || !event.cancelable) {
    if (travel) cancelTravel();
    return;
  }
  event.preventDefault();
  if (first) {
    const y = window.scrollY;
    if (direction > 0) go(starts.findIndex(top => top > y + 1));
    else go(starts.filter(top => top < y - 1).length - 1);
  }
}, { passive: false });

document.addEventListener("keydown", event => {
  if (event.metaKey || event.altKey || event.ctrlKey || event.defaultPrevented) return;
  if (event.key === "Escape") { frame.querySelector<HTMLAnchorElement>(".exit")!.click(); return; }
  if (event.key === " " && (event.target as HTMLElement).closest("button, a")) return;
  const jump: Record<string, number> = {
    ArrowRight: current + 1, ArrowDown: current + 1, PageDown: current + 1, " ": current + (event.shiftKey ? -1 : 1),
    ArrowLeft: current - 1, ArrowUp: current - 1, PageUp: current - 1, Home: 0, End: last,
  };
  if (!Object.prototype.hasOwnProperty.call(jump, event.key)) return;
  // At high zoom or in a short window, allow scrolling through long chapters.
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) {
    const scene = scenes[current].getBoundingClientRect();
    if (jump[event.key] > current ? scene.bottom > height + 1 : scene.top < -1) return;
  }
  event.preventDefault();
  if (!event.repeat) go(jump[event.key]);
});

let touch: { x: number; y: number; chapter: number } | undefined;
frame.addEventListener("touchstart", e => {
  if (travel) cancelTravel();
  const finger = e.touches[0];
  touch = e.touches.length === 1 ? { x: finger.clientX, y: finger.clientY, chapter: current } : undefined;
}, { passive: true });
frame.addEventListener("touchcancel", () => { touch = undefined; });
frame.addEventListener("touchend", e => {
  if (!touch || e.touches.length) return;
  const dx = touch.x - e.changedTouches[0].clientX;
  const dy = touch.y - e.changedTouches[0].clientY;
  const start = touch.chapter;
  touch = undefined;
  if (window.visualViewport && window.visualViewport.scale > 1) return;
  if (Math.abs(dx) > Math.max(56, 1.6 * Math.abs(dy))) go(start + Math.sign(dx));
  // Finish a deliberate short swipe even when it covered less than half a page.
  else if (!overflows[start] && !motion.matches && Math.abs(dy) > Math.max(60, .12 * height, Math.abs(dx))) {
    go(start + Math.sign(dy));
  }
}, { passive: true });

steps.forEach((step, i) => step.addEventListener("click", () => go(i)));
prev.addEventListener("click", () => go(current - 1));
next.addEventListener("click", () => go(current + 1));
hint.addEventListener("click", () => go(current === last ? 0 : current + 1));
window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", measure);
window.addEventListener("pageshow", measure);
motion.addEventListener?.("change", () => {
  if (travel) go(travel.index);
  current = -1;
  schedule();
});
root.classList.add("journey");
measure();
document.fonts.ready.then(measure);
