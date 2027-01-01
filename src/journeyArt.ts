// Project a small point cloud once per emblem. The compositor handles its motion.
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

const subjects: Record<string, { model: Model; yaw: number; rgb: Point }> = {
  signature: { model: signature, yaw: -.17, rgb: [108, 199, 255] },
  terminal:  { model: terminal,  yaw: -.37, rgb: [100, 240, 211] },
  book:      { model: book,      yaw: -.32, rgb: [204, 155, 255] },
  gamepad:   { model: gamepad,   yaw: -.22, rgb: [255, 135, 112] },
  cube:      { model: cube,      yaw: -.57, rgb: [139, 150, 255] },
  summit:    { model: summit,    yaw: .32,  rgb: [114, 224, 255] },
  trophy:    { model: trophy,    yaw: -.24, rgb: [255, 206, 123] },
};

type Context = CanvasRenderingContext2D;

function glow(ctx: Context, x: number, y: number, w: number, h: number, tint: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w, h);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  gradient.addColorStop(0, 'rgba(' + tint + ',' + alpha + ')');
  gradient.addColorStop(.43, 'rgba(' + tint + ',' + alpha * .35 + ')');
  gradient.addColorStop(1, 'rgba(' + tint + ',0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

function orbit(ctx: Context, x: number, y: number, r: number, p: number, tint: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(p * 1.65 - .36);
  ctx.strokeStyle = 'rgb(' + tint + ')';
  ctx.lineWidth = .85;
  for (let layer = 0; layer < 3; layer++) {
    ctx.globalAlpha = [.32, .42, .14][layer];
    ctx.setLineDash(layer === 1 ? [1, 5] : []);
    ctx.beginPath();
    ctx.arc(0, 0, r * [1,1.07,1.15][layer], 0, tau);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.fillStyle = '#fff';
  ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4;
    const dx = r * cos(a), dy = r * sin(a);
    glow(ctx, dx, dy, 14, 14, tint, .65);
    ctx.beginPath();
    ctx.arc(dx, dy, i % 2 === 0 ? 2.4 : 1.45, 0, tau);
    ctx.fill();
  }
  ctx.restore();
}

export function drawEmblem(canvas: HTMLCanvasElement, key: string, index: number) {
  const {model, yaw, rgb} = subjects[key];
  const tint = rgb.join(",");
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const size = canvas.width;
    const mid = size / 2;
    glow(ctx, mid, mid, mid, mid, tint, .19);
    orbit(ctx, mid, mid, size * .39, index, tint);
    const c = cos(yaw), s = sin(yaw);
    const radius = size * (model === summit ? .31 : .35);
    let seed = 43;
    const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
    ctx.globalCompositeOperation = "lighter";
    for (let band = 0; band < 4; band++) {
      ctx.fillStyle = band === 3 ? "#fbfcff" : "rgb(" + tint + ")";
      const dot = size * .0058 * (1 - band * .115);
      for (let k = 0; k < 735; k++) {
        const [x,y,z] = model(random(), random(), random());
        const depth = z * c - x * s;
        const scale = 3.6 / (3.6 - depth);
        const px = (x*c + z*s) * scale * radius + mid;
        const py = (y + depth*.075) * scale * radius + mid;
        ctx.globalAlpha = (.57 + .32 * depth) * (1 - band * .12);
        ctx.fillRect(px, py, dot * scale, dot * scale);
      }
    }
  }
  return "rgb(" + tint + ")";
}
