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

const signature: Model = (u, v, w) => {
  // Two continuous Bezier arcs form a three-dimensional ribbon monogram.
  const t = Math.min(1, u * 2) - Math.max(0, 2 * u - 1);
  const sign = u < .5 ? 1 : -1;
  const s = 1 - t;
  const x = .52 * s*s*s - .62 * 3*s*s*t - .73 * 3*s*t*t;
  const y = -.49 * s*s*s - 1.17 * 3*s*s*t - .21 * 3*s*t*t;
  const d = w < .3 ? Math.sign(v - .5) : 2 * v - 1;
  const twist = u * tau * 1.55;
  return [sign * x + .145 * d * cos(twist), sign * y + .115 * d * sin(twist), .2 * d + .16 * sin(twist)];
};

const gamepad: Model = (u, v, w) => {
  const side = v < .5 ? -1 : 1;
  const a = tau * u;
  if (w < .32) {
    if (side < 0) {
      const t = (w < .16 ? w : w - .16) / .16 - .5;
      return [-.49 + (t < 0 ? .095 * (v * 2 - .5) : .31 * (u - .5)), -.13 + (t < 0 ? .31 * (u - .5) : .095 * (v * 2 - .5)), .156];
    }
    const theta = Math.floor(w * 12.5) * tau / 4;
    return [.49 + .126 * cos(theta) + .045 * cos(a), -.13 + .126 * sin(theta) + .045 * sin(a), .165];
  }
  if (w < .47) {
    const r = w < .41 ? .098 : .065;
    return [side * .235 + r * cos(a), .09 + r * sin(a), .175];
  }
  if (w < .58) return [side * (.48 + .155 * cos(a)), -.12 + .155 * sin(a), .10];
  const points = [[0,-.36],[.34,-.36],[.49,-.43],[.64,-.4],[.74,-.3],[.85,.08],[.89,.4],[.84,.55],[.71,.57],[.62,.52],[.39,.23],[0,.23]];
  const edge = Math.floor(u * (points.length - 1));
  const p = points[edge], q = points[edge+1], t = u*(points.length-1) - edge;
  const z = w < .73 ? -.14 : w > .8 ? .14 : (w - .765) * 4;
  return [side * (p[0] + (q[0]-p[0])*t), p[1] + (q[1]-p[1])*t, z];
};

const cube: Model = (u, v, w) => {
  const a = u * 2 - 1, b = Math.sign(v - .5);
  const scale = w < .36 ? .26 : .61;
  const axis = Math.floor(w * 36) % 3;
  const c = w > .83 ? (Math.round(v * 16) / 4 % 2 - 1) : Math.sign(v % .5 - .25);
  const coords = [a * scale, b * scale, c * scale];
  const x = coords[axis], y = coords[(axis+1)%3], z = coords[(axis+2)%3];
  return [x * .96 + z * .28, y * .87 - z * .48, y * .48 + z * .87];
};

const trophy: Model = (u, v, w) => {
  const a = u * tau;
  if (w < .22) return [Math.sign(w - .11) * (.42 + .29 * sin(v * Math.PI)), -.59 + v * .63, .025 * cos(a)];
  let y = -.72 + v * .96;
  let r = .515 * sqrt(1 - v * v);
  if (w < .32) { y = -.72 + .035 * v; r = .535; }
  else if (w < .44) { y = .22 + .355 * v; r = .07 + .056 * cos(v * tau); }
  else if (w < .6) { y = .555 + .17 * v; r = .31 + .042 * v; }
  else if (w < .68) { y = .72; r = .35; }
  return [r * cos(a), y, r * sin(a)];
};

const tones = [[110, 201, 255], [93, 179, 255], [179, 142, 255], [50, 230, 209],
  [255, 143, 112], [192, 170, 255], [255, 170, 93], [255, 212, 113]];


export function createArtwork(canvas: HTMLCanvasElement, compact: boolean) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const count = compact ? 2600 : 5400;
  const models = [signature, terminal, book, flask, gamepad, cube, summit, trophy];
  const shapes = models.map(() => new Float32Array(count * 3));
  let seed = 17;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  for (let n = 0; n < count; n++) {
    const u = random(), v = random(), w = random();
    for (let j = 0; j < models.length; j++) shapes[j].set(models[j](u, v, w), 3 * n);
  }

  const yawByModel = [-.17, -.4, -.4, -.4, -.23, -.42, .4, -.3];
  return (i: number, j: number, mix: number, intro = 0) => {
    const burst = 4 * mix * (1 - mix) + intro;
    const yaw = yawByModel[i] * (1-mix) + yawByModel[j] * mix + burst * 1.25;
    const pitch = -.10 * (1 - burst);
    const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
    const from = shapes[i], to = shapes[j];
    const size = canvas.width;
    const unit = size * .398;
    const rgb = tones[i].map((c, k) => Math.round(c + (tones[j][k] - c) * mix));
    const tint = rgb.join(", ");
    canvas.closest?.<HTMLElement>(".journey-frame")?.style.setProperty("--tint", tint);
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
