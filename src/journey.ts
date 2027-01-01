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
let travel: { from: number; index: number; start: number; duration: number } | undefined;
let finger: { x: number; y: number; origin: number; chapter: number } | undefined;
let dragY: number | undefined;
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
  if (dragY !== undefined) {
    window.scrollTo(0,dragY);
    dragY = undefined;
  } else if (travel) {
    const t = clamp((now - travel.start) / travel.duration);
    const dest = starts[travel.index];
    window.scrollTo(0, travel.from + (dest - travel.from)*ease(t));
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

function go(index: number) {
  if (index < 0 || index > last) return;
  if (travel?.index === index) return;
  const from = window.scrollY;
  const distance = Math.abs(starts[index]-from);
  travel = undefined;
  dragY = undefined;
  if (distance < 2 || !paged || motion.matches || distance > height*1.6) {
    // Jump directly across multiple chapters without cycling through the others.
    window.scrollTo(0,starts[index]);
    render(starts[index]);
    if (paged && !motion.matches && distance > height*1.6) {
      content[index].animate([{opacity: .3, transform: "translateY(16px)"}, {opacity: 1, transform: "none"}], {duration: 300, easing:"ease-out"});
    }
    return;
  }
  travel = { from, index, start: performance.now(), duration: 575*Math.sqrt(distance/height) };
  schedule();
}

// Reverse to the departing chapter from the exact pixel currently on screen.
// A new input never has to wait for the previous animation to finish.
function step(direction: number) {
  if (travel) {
    const heading = Math.sign(starts[travel.index]-travel.from);
    if (heading !== direction) {
      go(travel.index + direction);
      return;
    }
  }
  go(current + direction);
}

let wheelAt = -Infinity, advancedAt = -Infinity, wheelDirection = 0, accumulated = 0;
window.addEventListener("wheel", event => {
  if (!paged || event.ctrlKey || event.metaKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  if (event.cancelable) event.preventDefault();
  const now = performance.now();
  const direction = Math.sign(event.deltaY);
  const delta = Math.abs(event.deltaY) * (event.deltaMode ? 16 : 1);
  // A reversal starts immediately. Keep long, deliberate rolls moving without
  // counting the small decaying trackpad events as another chapter.
  if (now-wheelAt > 145 || direction !== wheelDirection ||
      (!travel && now-advancedAt >= 575 && delta >= 32)) {
    accumulated = 0;
    advancedAt = -Infinity;
  }
  wheelAt = now;
  wheelDirection = direction;
  accumulated += delta;
  if (advancedAt === -Infinity && accumulated >= 6) {
    step(direction);
    advancedAt = now;
  }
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
  if (event.key === "Home") go(0);
  else if (event.key === "End") go(last);
  else step(keys[event.key]);
});

function canDrag() {
  return paged && (window.visualViewport?.scale ?? 1) <= 1;
}

window.addEventListener("touchstart", event => {
  if (!canDrag() || event.touches.length !== 1) {
    finger = undefined;
    dragY = undefined;
    return;
  }
  const touch = event.touches[0];
  finger = { x: touch.clientX, y: touch.clientY, origin: window.scrollY, chapter: current };
}, { passive: true });

window.addEventListener("touchmove", event => {
  if (!finger || event.touches.length !== 1 || !canDrag() || motion.matches) return;
  const touch = event.touches[0];
  const dy = finger.y-touch.clientY;
  if (Math.abs(dy) < Math.abs(finger.x-touch.clientX)) return;
  if (travel) {
    // Pick up a moving scene at its current position, even on a quick reversal.
    finger.origin = window.scrollY;
    finger.chapter = current;
    travel = undefined;
  }
  const min = starts[Math.max(0,finger.chapter-1)], max = starts[Math.min(last,finger.chapter+1)];
  dragY = Math.max(min, Math.min(max, finger.origin+dy));
  schedule();
}, { passive: true });

window.addEventListener("touchend", event => {
  const start = finger;
  finger = undefined;
  if (!start || !canDrag() || event.touches.length) return;
  const dx = start.x-event.changedTouches[0].clientX;
  const dy = start.y-event.changedTouches[0].clientY;
  const delta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
  if (Math.abs(delta) < 6 && travel) return;
  const jump = Math.abs(delta) >= Math.min(75,.12*height) ? Math.sign(delta) : 0;
  const offset = start.origin - starts[start.chapter];
  const returning = jump * offset < -1;
  go(returning ? start.chapter : Math.max(0,Math.min(last,start.chapter + jump)));
}, { passive: true });
window.addEventListener("touchcancel", () => {
  if (finger) go(current);
  finger = undefined;
}, { passive: true });

steps.forEach((button,index) => button.addEventListener("click",() => go(index)));
prev.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
hint.addEventListener("click", () => current === last ? go(0) : step(1));
window.addEventListener("scroll",schedule,{passive:true});
window.addEventListener("resize",measure);
window.addEventListener("pageshow",measure);
window.addEventListener("pagehide", () => {
  travel = finger = dragY = undefined;
  cancelAnimationFrame(request);
  request = 0;
  if (paged) window.scrollTo(0,starts[current]);
});
motion.addEventListener("change", () => { travel = undefined; measure(); });
root.classList.add("journey");
measure();
document.fonts.ready.then(measure);
