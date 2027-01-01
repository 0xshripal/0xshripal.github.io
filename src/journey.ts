import { drawEmblem } from "./journeyArt";

const root = document.documentElement;
const frame = document.querySelector<HTMLElement>(".journey-frame")!;
const scenes = Array.from(frame.querySelectorAll<HTMLElement>(".scene"));
const content = scenes.map(scene => scene.querySelector<HTMLElement>(".content")!);
const symbols = scenes.map(scene => scene.querySelector<HTMLCanvasElement>(".symbol canvas")!);
const skies = Array.from(frame.querySelectorAll<HTMLElement>(".sky picture"));
const steps = Array.from(frame.querySelectorAll<HTMLButtonElement>(".steps button"));
const prev = frame.querySelector<HTMLButtonElement>(".prev")!;
const next = frame.querySelector<HTMLButtonElement>(".next")!;
const hint = frame.querySelector<HTMLButtonElement>(".next-hint")!;
const status = frame.querySelector<HTMLElement>(".announcement")!;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const last = scenes.length - 1;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t*t*(3-2*t);
const colors = scenes.map((scene,i) => {
  const color = drawEmblem(symbols[i],scene.dataset.art!,i);
  scene.style.setProperty("--ink",color);
  return color;
});

let starts: number[] = [], overflow: number[] = [];
let height = 0, current = -1, request = 0;
let paged = false;
let travel: { from: number; index: number; start: number; duration: number; slope: number } | undefined;
let velocity = 0;
let wheel: { at: number; direction: number; base: number; unit: number; distance: number } | undefined;
let finger: { x: number; y: number; base?: number; vertical?: boolean } | undefined;
let lastPaint = -1;

function select(index: number) {
  if (index === current) return;
  current = index;
  frame.style.setProperty("--ink", colors[index]);
  steps.forEach((step, i) => {
    if (i === index) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
    scenes[i].inert = paged && i !== index;
  });
  prev.disabled = index === 0;
  next.disabled = index === last;
  hint.querySelector("span + span")!.textContent = index === last ? "Play again" : "Scroll to explore";
  status.textContent = (index + 1) + " of " + scenes.length + ", " + steps[index].title;
}

// The same position always produces the same frame in either direction.
// Text moves with the document. The scenery travels more slowly behind it.
function render(y: number) {
  if (lastPaint === y) return;
  lastPaint = y;
  let i = 0;
  while (i < last && y >= starts[i+1]) i++;
  const top = starts[i] + overflow[i];
  const t = i === last ? 0 : clamp((y-top)/(starts[i+1]-top));
  const position = i + t;
  select(Math.round(position));

  for (let n = 0; n <= last; n++) {
    const d = position - n;
    const distance = Math.abs(d);
    const layer = skies[n];
    const active = n === i || (n === i+1 && t > 0);
    const still = motion.matches || !paged;
    // Fade the upper layer over a fully opaque lower one, so no dark seam
    // or exposure jump occurs at halfway, even during an interrupted swipe.
    layer.style.opacity = !active ? "0" : n === i ? "1" : String(ease(t));
    layer.style.transform = !active || still ? "none" :
      "translate3d(0," + (-d*8) + "%,0) scale(" + (1+distance*.18) + ")";
    steps[n].style.setProperty("--filled", String(clamp(d+1)));
    if (still) {
      content[n].style.opacity = "1";
      content[n].style.transform = symbols[n].style.transform = "none";
    } else if (distance >= 1) {
      content[n].style.opacity = "0";
      content[n].style.transform = symbols[n].style.transform = "none";
    } else {
      content[n].style.opacity = String(1-ease(clamp((distance-.14)/.64)));
      content[n].style.transform = "translate3d(0," + (d*height*.09) + "px,0) scale(" + (1-distance*.09) + ")";
      symbols[n].style.transform = "rotate(" + (-22*d) + "deg) scale(" + (1-distance*.36) + ")";
    }
  }
}

function schedule() {
  if (!request) request = requestAnimationFrame(update);
}

function update(now: number) {
  request = 0;
  if (travel) {
    // A cubic with the incoming velocity at the start and zero velocity at the end.
    // Extending the target mid-gesture keeps the scenery moving through each chapter.
    const { from, index, start, duration, slope } = travel;
    const t = clamp((now - start) / duration);
    const remaining = 1 - t;
    const span = starts[index] - from;
    const y = from + span*ease(t) + slope*t*remaining*remaining;
    velocity = (6*span*t*remaining + slope*remaining*(1-3*t)) / duration;
    window.scrollTo(0, y);
    if (t < 1) schedule();
    else travel = undefined;
  }
  render(Math.max(0,window.scrollY));
}

function measure() {
  const previous = current;
  const oldHeight = height;
  height = root.clientHeight;
  starts = scenes.map(scene => scene.offsetTop);
  overflow = scenes.map(scene => Math.max(0,scene.offsetHeight-height));
  paged = overflow.every(value => value <= 1);
  root.classList.toggle("paged",paged);
  if (paged && oldHeight && oldHeight !== height && !travel && !finger && previous >= 0) {
    window.scrollTo(0,starts[previous]);
  }
  current = lastPaint = -1;
  render(Math.max(0,window.scrollY));
}

function go(target: number) {
  const index = Math.max(0,Math.min(last,target));
  if (travel?.index === index) return;
  const from = window.scrollY;
  const span = starts[index] - from;
  const distance = Math.abs(span);
  if (distance < 2 || !paged || motion.matches) {
    travel = undefined;
    velocity = 0;
    window.scrollTo(0,starts[index]);
    render(starts[index]);
    return;
  }

  // About 340 ms for one chapter and 740 ms for all six, in a single pass.
  const pages = distance / height;
  const duration = (260 + 80*pages) * Math.min(1,Math.sqrt(pages));
  // Bound the tangent to avoid overshooting a nearby target. Reverse from rest.
  const slope = span * Math.min(3,Math.max(0,velocity*duration/span));
  travel = { from, index, start: performance.now(), duration, slope };
  schedule();
}

// Repeated input extends the pending destination. When reversing, start from the
// visible chapter boundary, even if the old destination was several screens away.
function originFor(direction: number) {
  if (travel) {
    if (Math.sign(starts[travel.index] - travel.from) === direction) return travel.index;
    if (Math.abs(window.scrollY-travel.from) < 2 && Math.abs(starts[current]-window.scrollY) < 2)
      return current - direction;
  }
  return (starts[current]-window.scrollY)*direction > 1 ? current-direction : current;
}

function step(direction: number) {
  go(originFor(direction) + direction);
}

function chapterCount(distance: number, unit: number) {
  return Math.min(last, Math.max(1,Math.round(distance/unit)));
}

function wheelUnit(event: WheelEvent) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return 1;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return 3;
  const delta = Math.abs(event.deltaY);
  // Use fine movements for a quarter-screen swipe. A mouse tick can also
  // have fractional pixels when the browser zoom or display scale changes.
  if (delta < 32) return height / (4*last);
  // A traditional wheel typically reports 100 or 120 pixels per detent.
  const pixels = Math.round(delta);
  return pixels % 120 === 0 && pixels % 100 !== 0 ? 120 : 100;
}

window.addEventListener("wheel", event => {
  if (!paged || event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  if (event.cancelable) event.preventDefault();
  const now = performance.now();
  const direction = Math.sign(event.deltaY);
  if (!wheel || now-wheel.at > 170 || direction !== wheel.direction) {
    wheel = { at: now, direction, base: originFor(direction), unit: wheelUnit(event), distance: 0 };
  }
  wheel.at = now;
  wheel.distance += Math.abs(event.deltaY);
  if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && wheel.distance < 6) return;
  go(wheel.base + direction * chapterCount(wheel.distance, wheel.unit));
}, { passive: false });

document.addEventListener("keydown", event => {
  if (event.metaKey || event.altKey || event.ctrlKey || event.defaultPrevented) return;
  if (event.key === "Escape") { frame.querySelector<HTMLAnchorElement>(".exit")!.click(); return; }
  if (event.key === " " && (event.target as HTMLElement).closest("button, a")) return;
  if (!paged && ["ArrowDown","ArrowUp","PageDown","PageUp"," "].includes(event.key)) return;
  const keys: Record<string,number> = {
    ArrowRight: 1, ArrowDown: 1, PageDown: 1, " ": event.shiftKey ? -1 : 1,
    ArrowLeft: -1, ArrowUp: -1, PageUp: -1,
  };
  if (event.key !== "Home" && event.key !== "End" && !Object.prototype.hasOwnProperty.call(keys,event.key)) return;
  event.preventDefault();
  if (event.repeat) return;
  wheel = undefined;
  if (event.key === "Home") go(0);
  else if (event.key === "End") go(last);
  else step(keys[event.key]);
});

function canDrag() {
  return paged && (window.visualViewport?.scale ?? 1) <= 1;
}

window.addEventListener("touchstart", event => {
  wheel = undefined;
  finger = undefined;
  if (!canDrag() || event.touches.length !== 1) return;
  const touch = event.touches[0];
  finger = { x: touch.clientX, y: touch.clientY };
}, { passive: true });

function swipe(touch: Touch) {
  if (!finger || !canDrag()) return;
  const dx = finger.x-touch.clientX;
  const dy = finger.y-touch.clientY;
  // Lock the dominant axis once the gesture clears tap jitter.
  if (finger.vertical === undefined) {
    if (Math.max(Math.abs(dx),Math.abs(dy)) < 10) return;
    finger.vertical = Math.abs(dy) >= Math.abs(dx);
  }
  const delta = finger.vertical ? dy : dx;
  const direction = Math.sign(delta);
  finger.base ??= originFor(direction);
  const unit = (finger.vertical ? height : root.clientWidth) / (4*last);
  const count = Math.abs(delta) < 10 ? 0 : chapterCount(Math.abs(delta),unit);
  go(finger.base + direction * count);
}

window.addEventListener("touchmove", event => {
  if (event.touches.length === 1 && !motion.matches) swipe(event.touches[0]);
}, { passive: true });
window.addEventListener("touchend", event => {
  if (!event.touches.length) swipe(event.changedTouches[0]);
  finger = undefined;
}, { passive: true });
window.addEventListener("touchcancel", () => {
  finger = undefined;
}, { passive: true });

frame.addEventListener("click", () => { wheel = undefined; });
steps.forEach((button,index) => button.addEventListener("click",() => go(index)));
prev.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
hint.addEventListener("click", () => current === last ? go(0) : step(1));
window.addEventListener("scroll",schedule,{passive:true});
window.addEventListener("resize",measure);
window.addEventListener("pageshow",measure);
window.addEventListener("pagehide", () => {
  travel = finger = wheel = undefined;
  velocity = 0;
  cancelAnimationFrame(request);
  request = 0;
  if (paged) window.scrollTo(0,starts[current]);
});
motion.addEventListener("change", () => {
  if (travel && motion.matches) {
    const target = travel.index;
    travel = undefined;
    go(target);
  }
  measure();
});
root.classList.add("journey");
measure();
document.fonts.ready.then(measure);
