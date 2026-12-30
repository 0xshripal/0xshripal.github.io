// Project a small cloud of 3D points. All four models share point indices,
// so scrolling backwards retraces the same paths without a physics loop.
const tau = Math.PI * 2;
const { cos, sin, abs, exp, sqrt } = Math;
type Point = [number, number, number];
type Model = (u: number, v: number, w: number) => Point;

const terminal: Model = (u, v, w) => {
  if (w < .33) {
    // Angle brackets and a slash on the front of the display.
    const side = w < .13 ? -1 : w < .26 ? 1 : 0;
    const x = side ? side * (.53 - .23 * abs(2 * u - 1)) : .21 * u - .105;
    return [x + .048 * (v - .5), (.5 - u) * (side ? .4 : .61) + .07, .095];
  }
  let x = (u - .5) * 1.64, y = (v - .5) * 1.15, z = .075;
  if (w < .68) {
    if (w < .54) y = v > .5 ? .575 : -.575;
    else x = u > .5 ? .82 : -.82;
    z = w < .4 || w > .6 ? -.095 : .075;
  } else if (w < .75) y = -.36;
  else if (w < .81) {
    x = -.70 + Math.floor((w - .75) * 50) * .103 + .029 * cos(u * tau);
    y = -.465 + .029 * sin(u * tau);
  } else {
    x = (Math.round(u * 62) / 62 - .5) * 1.64;
    y = (Math.round(v * 44) / 44 - .5) * 1.15;
    z = -.095;
  }
  return [x, y, z];
};

const book: Model = (u, v, w) => {
  // Two curved stacks of leaves sharing a central spine.
  const side = u < .5 ? -1 : 1;
  let x = abs(2 * u - 1), z = v - .5;
  const page = Math.floor(w * 10) / 10;
  if (w < .36) z = .5 * Math.sign(z);
  else if (w < .54) x = .99;
  else if (w < .78) z = Math.round(z * 18) / 18;
  else x = Math.round(x * 32) / 32;
  const arch = .29 * sin(x * 2.58);
  return [side * x * .9, .23 - arch - (w < .54 ? page * .57 : .32) * sqrt(x) + z * .53, z - x * .06];
};

const flask: Model = (u, v, w) => {
  const a = u * tau;
  let y = v * 1.46 - .76;
  let r = .152 + Math.max(0, y + .22) * .557;
  if (w < .12) { y = -.76 + .052 * v; r = .194; }
  else if (w < .21) { y = .7; r = .665 - .034 * v; }
  else if (w < .49) {
    y = .24 + .065 * sin(6 * v * cos(a));
    r = sqrt(v) * (.152 + (y + .22) * .557);
  } else if (w < .66) {
    y = .24 + v * .46;
    r = sqrt((w - .49) / .17) * (.152 + (y + .22) * .557);
  } else if (w < .74) {
    const bubble = Math.floor(v * 8);
    r = .026 + bubble * .005;
    return [.136 * cos(bubble * 12.7) + r * cos(a), .14 - bubble * .142 + r * sin(a), .02];
  } else if (w < .84) {
    return [Math.sign(u - .5) * r, y, 0];
  }
  return [r * cos(a), y + .17 * r * sin(a), r * sin(a)];
};

const summit: Model = (u, v, w) => {
  if (w < .19) {
    // A small moon over the contour lines.
    const y = 2 * v - 1;
    const r = sqrt(1 - y * y);
    return [.54 + .14 * r * cos(u * tau), -.68 + .14 * y, -.45 + .15 * r * sin(u * tau)];
  }
  const x = u * 1.78 - .89, z = Math.round(v * 29) / 29 * 1.42 - .71;
  const ridge = (dx: number, dz: number, h: number) =>
    h * exp(-2.8 * sqrt(dx * dx + dz * dz));
  const height = ridge(x + .08, z + .13, 1.04) + ridge(x - .52, z - .05, .54) + ridge(x + .64, z, .46);
  const rock = .064 * sin(x * 17 + z * 10) + .043 * sin(x * 34 - z * 14) + .035 * cos(x * 60 + z * 26);
  return [x, .42 + z * .42 - height * (1 + rock), z];
};

const tones = [[93, 179, 255], [179, 142, 255], [50, 230, 209], [255, 170, 93]];

export function createArtwork(canvas: HTMLCanvasElement, compact: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const count = compact ? 2600 : 5400;
  const models = [terminal, book, flask, summit];
  const shapes = models.map(() => new Float32Array(count * 3));
  let seed = 17;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  for (let n = 0; n < count; n++) {
    const u = random(), v = random(), w = random();
    for (let j = 0; j < models.length; j++) shapes[j].set(models[j](u, v, w), 3 * n);
  }

  return (position: number, intro = 0) => {
    const i = Math.min(Math.floor(position), shapes.length - 2);
    const turn = position - i;
    const t = Math.max(0, Math.min(1, (turn - .2) / .6));
    const mix = t * t * (3 - 2 * t);
    const burst = 4 * mix * (1 - mix) + intro;
    const yaw = -.4 + .8 * Math.max(0, position - 2) + .22 * sin(tau * position) + burst * 1.3;
    const pitch = -.10 * (1 - burst);
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
    const from = shapes[i], to = shapes[i + 1];
    const size = canvas.width;
    const unit = size * .398;
    const rgb = tones[i].map((c, j) => Math.round(c + (tones[i + 1][j] - c) * mix));
    const tint = rgb.join(", ");
    canvas.parentElement?.style.setProperty("--tint", tint);
    ctx.clearRect(0, 0, size, size);
    ctx.globalCompositeOperation = "lighter";
    // Draw in bands to minimize state changes even on low-end mobile GPUs.
    const colors = ["rgb(" + tint + ")", "rgb(" + tint + ")", "#daf3ff", "#ffffff"];
    for (let band = 0; band < colors.length; band++) {
      ctx.fillStyle = colors[band];
      const dot = size * (compact ? .0048 : .00355) * (1 - band * .14);
      for (let k = band * 3; k < from.length; k += 12) {
        let x = from[k] + mix * (to[k] - from[k]);
        let y = from[k + 1] + mix * (to[k + 1] - from[k + 1]);
        let z = from[k + 2] + mix * (to[k + 2] - from[k + 2]);
        if (burst) {
          x += burst * (.42 * sin(k) - .48 * y);
          y += burst * (.32 * cos(7 * k) + .42 * x);
          z += burst * .65 * sin(3 * k);
        }
        const depth = z * cy - x * sy;
        const scale = 3.6 / (3.6 - depth * cp - y * sp);
        const px = (x * cy + z * sy) * scale * unit + size * .5;
        const py = (y * cp - depth * sp) * scale * unit + size * .5;
        ctx.globalAlpha = (.56 + .33 * depth) * (1 - intro) * (1 - band * .11);
        ctx.fillRect(px, py, dot * scale, dot * scale);
      }
    }
  };
}
