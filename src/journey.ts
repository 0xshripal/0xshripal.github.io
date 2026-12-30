import { createArtwork } from "./journeyArt";

const frame = document.querySelector<HTMLElement>(".journey-frame")!;
const art = frame.querySelector<HTMLElement>(".art")!;
const canvas = frame.querySelector("canvas")!;
const scenes = Array.from(frame.querySelectorAll<HTMLElement>(".scene"));
const steps = Array.from(frame.querySelectorAll<HTMLButtonElement>(".steps button"));
const prev = frame.querySelector<HTMLButtonElement>(".prev")!;
const next = frame.querySelector<HTMLButtonElement>(".next")!;
const hint = frame.querySelector<HTMLButtonElement>(".next-hint")!;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const last = scenes.length - 1;
const compact = innerWidth <= 760 || (navigator.hardwareConcurrency || 8) <= 4;
const draw = createArtwork(canvas, compact);
let current = -1;
let animation = 0;
let transitionStarted = 0;
let from = 0;

function sizeCanvas() {
  const pixels = Math.round(Math.min(art.clientWidth, art.clientHeight) * Math.min(2, devicePixelRatio));
  const size = Math.min(compact ? 680 : 1120, Math.max(1, pixels));
  if (canvas.width !== size) canvas.width = canvas.height = size;
  if (current >= 0 && !animation) draw?.(current, current, 1);
}

function animate(time: number) {
  const duration = from === current ? 900 : 730;
  const t = Math.min(1, Math.max(0, (time - transitionStarted) / duration));
  const blend = t * t * (3 - 2 * t);
  draw?.(from, current, blend, current === from ? Math.pow(1 - t, 3) : 0);
  animation = t < 1 ? requestAnimationFrame(animate) : 0;
}

// A chapter is always an integer. Only its illustration interpolates, on a
// fixed clock independent of gesture distance, momentum or frame rate.
function go(index: number) {
  if (index === current || index < 0 || index > last) return;
  from = Math.max(0, current);
  current = index;
  cancelAnimationFrame(animation);
  animation = 0;
  scenes.forEach((scene, i) => {
    scene.hidden = i !== current;
    if (!scene.hidden) scene.scrollTop = 0;
    if (i === current) steps[i].setAttribute("aria-current", "step");
    else steps[i].removeAttribute("aria-current");
    steps[i].classList.toggle("seen", i < current);
  });
  prev.disabled = current === 0;
  next.disabled = current === last;
  hint.querySelector("span + span")!.textContent = current === last ? "Play again" : "Scroll to explore";
  frame.style.setProperty("--angle", (current * 78 - 25) + "deg");
  if (!draw || motion.matches || document.hidden) draw?.(current, current, 1);
  else {
    transitionStarted = performance.now();
    animation = requestAnimationFrame(animate);
  }
}

function needsTextScroll(direction: number) {
  const scene = scenes[current];
  return direction > 0 ? scene.scrollTop + scene.clientHeight < scene.scrollHeight - 2 : scene.scrollTop > 1;
}

// One wheel notch or one continuous trackpad gesture advances one chapter.
// Group momentum events without requiring a minimum travel distance.
let wheelTime = -Infinity, lastDirection = 0;
window.addEventListener("wheel", event => {
  if (event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const direction = Math.sign(event.deltaY);
  if (needsTextScroll(direction) && scenes[current].contains(event.target as Node)) return;
  event.preventDefault();
  const now = performance.now();
  const newGesture = now - wheelTime > 180 || (direction !== lastDirection && now - wheelTime > 45);
  wheelTime = now;
  lastDirection = direction;
  if (newGesture) go(current + direction);
}, { passive: false });

let start: { x: number; y: number; time: number; text: boolean } | undefined;
frame.addEventListener("touchstart", event => {
  const touch = event.touches[0];
  start = event.touches.length === 1 ? {
    x: touch.clientX, y: touch.clientY, time: performance.now(),
    text: scenes[current].contains(event.target as Node) && scenes[current].scrollHeight > scenes[current].clientHeight + 2,
  } : undefined;
}, { passive: true });
frame.addEventListener("touchcancel", () => { start = undefined; });
frame.addEventListener("touchend", event => {
  if (!start || event.touches.length) return;
  const touch = event.changedTouches[0];
  const dx = start.x - touch.clientX, dy = start.y - touch.clientY;
  const vertical = Math.abs(dy) >= Math.abs(dx);
  const delta = vertical ? dy : dx;
  const wasScroll = vertical && start.text;
  const elapsed = performance.now() - start.time;
  start = undefined;
  if (wasScroll || Math.abs(delta) < (elapsed < 250 ? 10 : 18)) return;
  if (event.cancelable) event.preventDefault();
  go(current + Math.sign(delta));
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
  if (["ArrowDown", "ArrowUp"].includes(event.key) && needsTextScroll(jump[event.key] - current)) return;
  event.preventDefault();
  if (!event.repeat) go(jump[event.key]);
});

steps.forEach((step, index) => step.addEventListener("click", () => go(index)));
prev.addEventListener("click", () => go(current - 1));
next.addEventListener("click", () => go(current + 1));
hint.addEventListener("click", () => go(current === last ? 0 : current + 1));
window.addEventListener("resize", sizeCanvas);
motion.addEventListener?.("change", () => {
  cancelAnimationFrame(animation);
  animation = 0;
  draw?.(current, current, 1);
});
frame.classList.add("active");
sizeCanvas();
go(0);
