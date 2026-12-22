// Color and geometry for gradient.mjs. The editor runs these same pure functions offline.
export const forms = ["fold", "sky", "glass", "fan", "pleat", "tide", "veil", "prism"];

// Use the sRGB transfer curve and Oklab as defined in CSS Color 4.
// Interpolate along the path through the supplied colors, never via a third hue preset.
export function swatches(colors) {
  function lab(s) {
    const [r, g, b] = s.match(/../g).map((h) => {
      const n = parseInt(h, 16) / 255;
      return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    });
    const l = Math.cbrt(0.41222147 * r + 0.53633254 * g + 0.05144599 * b);
    const m = Math.cbrt(0.2119035 * r + 0.68069955 * g + 0.10739696 * b);
    const t = Math.cbrt(0.08830246 * r + 0.28171884 * g + 0.6299787 * b);
    return [
      0.21045426 * l + 0.79361779 * m - 0.00407205 * t,
      1.9779985 * l - 2.4285922 * m + 0.4505937 * t,
      0.02590404 * l + 0.78277177 * m - 0.80867577 * t,
    ];
  }
  const ramp = colors.map(lab);
  const bytes = new Uint8ClampedArray(3 * 2049);
  const rgb = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  for (let i = 0; i <= 2048; i++) {
    const x = (i / 2048) * (ramp.length - 1),
      j = Math.min(ramp.length - 2, Math.floor(x));
    const [L, a, b] = ramp[j].map((v, c) => v + (x - j) * (ramp[j + 1][c] - v));
    const l = (L + 0.39633778 * a + 0.21580376 * b) ** 3;
    const m = (L - 0.10556135 * a - 0.06385417 * b) ** 3;
    const t = (L - 0.08948418 * a - 1.29148555 * b) ** 3;
    bytes[3 * i] = rgb(4.07674166 * l - 3.30771159 * m + 0.23096993 * t);
    bytes[3 * i + 1] = rgb(-1.268438 * l + 2.6097574 * m - 0.3413194 * t);
    bytes[3 * i + 2] = rgb(-0.00419609 * l - 0.70341861 * m + 1.7076147 * t);
  }
  return bytes;
}

// Keep one patch of exactly uniform color for real lettering. Measure ink
// against the final 8-bit values. The rest of the picture is unrestricted.
export function reserve(options, narrow) {
  if (options.at === "none") return null;
  const [v, h] = options.at.split("-");
  const box = [
    ...(narrow ? [6, 94] : { left: [5, 43], center: [26, 74], right: [57, 95] }[h]),
    ...(narrow
      ? { high: [6, 31], mid: [37, 63], low: [69, 94] }
      : { high: [7, 39], mid: [34, 66], low: [61, 93] }
    )[v],
  ];
  const [left, right, top, bottom] = box;
  const rgb = options.colors[0].match(/../g).map((h) => parseInt(h, 16));
  const luma = (bytes) =>
    bytes.reduce((total, byte, c) => {
      const x = byte / 255;
      return (
        total +
        [0.2126, 0.7152, 0.0722][c] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  const light =
    options.ink === "light" || (options.ink === "auto" && luma(rgb) < Math.sqrt(0.0525) - 0.05);
  const ratio = (c) => (light ? 1.05 / (luma(c) + 0.05) : (luma(c) + 0.05) / 0.05);
  let matte = rgb,
    n = 0;
  while (ratio(matte) < 4.55 && n < 255) {
    n++;
    matte = rgb.map((k) => Math.round(k + (n / 255) * ((light ? 0 : 255) - k)));
  }
  return {
    rect: [left, top, right, bottom],
    ink: light ? "#ffffff" : "#000000",
    matte,
    contrast: Math.floor(ratio(matte) * 100) / 100,
  };
}

// x and y measure distance from the chosen focal point. Pair a wide field with
// a separately rendered phone view, so circular edges stay circular.
export function shading({ shape, seed }) {
  const { abs, sin, cos, sqrt, exp, atan2, floor, PI } = Math;
  const turn = 2 * PI;
  let state = seed;
  const random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  random();
  random();
  const a = random(),
    b = random(),
    c = random(),
    d = random();
  const sharp = (u, k) => 1 / (1 + k * u * u);
  const wave = (u) => 0.5 - 0.5 * cos(turn * u);
  const bend = 0.22 + 0.41 * a;
  switch (shape) {
    case "fold": {
      const tilt = 0.16 + 0.34 * b;
      return (x, y) => {
        const u = x + bend * y * y + tilt * sin(4 * y) * y;
        const v = 0.13 + 0.09 * c + 0.26 * y * y;
        if (u < 0) return 0.14 + 0.25 * wave(y * 0.65 - b / 3) + 0.58 * exp(u * 5.7);
        if (u < v) return 0.17 + 0.53 * sqrt(u / v) + 0.16 * y;
        return 0.14 + 0.73 * exp(-5 * (u - v)) + 0.29 * wave(x + y * 0.36);
      };
    }
    case "sky": {
      const sun = (a - 0.5) * 0.51;
      return (x, y) => {
        const t = y - 0.018 * (b + 0.15) * x * x;
        const edge = exp(-abs(t) * (t < 0 ? 5.4 : 10));
        const reflection = sharp(x - sun, 8 + 38 * c);
        return (
          (t < 0 ? 0.08 : 0.23) +
          edge * (0.38 + 0.14 * b + 0.43 * reflection) +
          (t < 0 ? 0.11 * wave(x * 0.65) : 0.08 * wave(x * 0.35 + 0.3)) +
          (t > 0 ? reflection * 0.065 * sin(145 * Math.log1p(5 * t)) * edge : 0)
        );
      };
    }
    case "glass": {
      const radius = 0.29 + 0.15 * a,
        edge = 0.9 + 0.07 * b;
      return (x, y) => {
        const dist = sqrt(x * x + y * y) / radius;
        const back = 0.52 + 0.31 * sin(3.2 * y - 2 * x + c * 5) + 0.11 * cos(5.5 * x);
        if (dist > 1) return back - 0.14 * sharp(dist - 1, 72);
        const z = sqrt(1 - dist * dist);
        const glint = sharp(dist - edge, 4100);
        return (
          0.42 +
          0.33 * sin(8 * (y + 0.17 * x) - z * (1.9 + d) + c * 5) +
          0.13 * z +
          0.62 * glint * (0.55 - x) +
          0.32 * (1 - z)
        );
      };
    }
    case "fan": {
      const k = 3 + floor(4 * b);
      return (x, y) => {
        const r = sqrt(x * x + y * y),
          phase = atan2(y, x) / turn + r * bend * 0.25;
        const w = phase * k + d;
        const u = w - floor(w);
        return (
          0.05 +
          (0.25 + 0.75 * sqrt(u)) * (0.2 + 0.65 * wave(phase + c) + 0.26 * wave(phase * 2 - a)) +
          0.18 * sharp(r, 210)
        );
      };
    }
    case "pleat": {
      const count = 8 + floor(11 * a);
      return (x, y) => {
        const u = (x * 0.74 + 0.19 * x * y + 0.04 * sin(x * 6)) * count;
        const rib = u - floor(u);
        const light = sharp(x + 0.37 * sin(2.9 * y + c * 2) - 0.23, 15);
        const axis = 0.5 + 0.39 * cos(4.3 * y + 3.1 * x + b);
        return (
          axis * (0.16 + 0.58 * light + 0.28 * sqrt(rib)) +
          0.33 * light * sharp(rib - 0.86, 165) +
          0.08 * rib
        );
      };
    }
    case "tide": {
      const k = 4 + 3 * a;
      return (x, y) => {
        const u =
          y +
          0.14 * sin(4.2 * x + b) +
          0.1 * sin(7 * x + 5.3 * y + d) +
          0.05 * cos(9.3 * x - 5 * y + c);
        const v = u * k;
        const depth = sharp(u, 9);
        return (
          0.1 +
          depth * (0.15 + 0.34 * wave(x * 0.7 + a) + 0.38 * (v - floor(v)) + 0.17 * wave(2 * v))
        );
      };
    }
    case "veil":
      return (x, y) => {
        const ridge = x + 0.21 * sin(4 * y + c * 2) + 0.18 * sin(2.1 * y + 4 * x - b);
        return (
          0.12 +
          0.25 * wave(0.71 * y + 0.24 * x + d) +
          0.57 * sharp(ridge, 13 + 44 * a) +
          0.17 * sharp(ridge + 0.41, 60)
        );
      };
    case "prism": {
      const cut = 0.9 + b * 0.6;
      return (x, y) => {
        const u = x + 0.12 * y,
          v = y + 0.19 * x;
        const along = u - cut * v,
          across = u + v / cut;
        const beam = sharp(across, 55 + 100 * a);
        if (along < 0) return 0.05 + 0.74 * beam + 0.12 * sharp(along, 36);
        const light = across - along * 0.16;
        const lens = light / (0.04 + along * 0.88);
        const f = lens - floor(lens);
        return 0.11 + 0.16 * wave(v + c) + sharp(lens, 1.8) * (0.62 + 0.32 * f) + 0.13 * beam;
      };
    }
    default:
      throw Error("Unknown gradient shape.");
  }
}

export function focusPoint({ focus, at }, narrow) {
  if (focus) return focus;
  if (at === "none") return [50, 50];
  const [v, h] = at.split("-");
  return [
    narrow ? 50 : { left: 69, right: 31, center: 50 }[h],
    v === "mid" ? (narrow ? 82 : 50) : v === "high" ? 66 : 34,
  ];
}

export function paint(o, width, height) {
  const narrow = height > width;
  const shade = shading(o),
    ramp = swatches(o.colors),
    safe = reserve(o, narrow);
  const [fx, fy] = focusPoint(o, narrow);
  const angle = (o.angle * Math.PI) / 180;
  const long = Math.max(width, height),
    delta = 1 / Math.sqrt(width * height);
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  const bytes = new Uint8ClampedArray(width * height * 4);
  const [r, g, b] = safe?.matte || [0, 0, 0];
  const [l, t, right, bottom] = safe?.rect.map((x) => x * 0.01) || [0, 0, 0, 0];
  // Radiate from just outside the requested edge. The quiet part ends on
  // a gentle arc through the farthest corner, without a blurred rectangle.
  const cx = right < 0.5 ? -0.12 : l > 0.5 ? 1.12 : 0.5;
  const cy = bottom < 0.5 ? -0.12 : t > 0.5 ? 1.12 : 0.5;
  const ax = width * (cx === 0.5 ? (narrow ? 0.29 : 0.52) : 1),
    ay = height * (cy === 0.5 ? (narrow ? 1 : 0.66) : 1);
  const reach =
    4 +
    Math.hypot(
      ax * Math.max(Math.abs(l - cx), Math.abs(right - cx)),
      ay * Math.max(Math.abs(t - cy), Math.abs(bottom - cy)),
    );
  const feather = (narrow ? (cy === 0.5 ? 0.13 : 0.21) : 0.28) * long;
  let next = 0,
    state = o.seed | 0;
  for (let j = 0; j < height; j++) {
    const y = j + 0.5,
      v = (y - (height * fy) / 100) * delta;
    const dy = (y / height - cy) * ay;
    for (let i = 0; i < width; i++) {
      const x = i + 0.5,
        u = (x - (width * fx) / 100) * delta;
      let blend = 1;
      if (safe) {
        const dx = (x / width - cx) * ax;
        const d = Math.min(1, Math.max(0, (Math.sqrt(dx * dx + dy * dy) - reach) / feather));
        blend = d * d * (3 - 2 * d);
      }
      const s = shade(u * cos + v * sin, v * cos - u * sin);
      const ix = 3 * Math.round(Math.max(0, Math.min(1, s)) * 2048);
      let noise = 0;
      if (o.grain) {
        state = (Math.imul(state, 1664525) + 1013904223) | 0;
        noise = (state / 2147483648) * o.grain;
      }
      bytes[next++] = r + (ramp[ix] - r + noise) * blend;
      bytes[next++] = g + (ramp[ix + 1] - g + noise) * blend;
      bytes[next++] = b + (ramp[ix + 2] - b + noise) * blend;
      bytes[next++] = 255;
    }
  }
  return { bytes, width, height, focus: [fx, fy], safe };
}

// Select by viewport shape. Ink values apply only inside the measured edges.
export function surfaceCSS(o) {
  const safe = reserve(o, false);
  const fill = safe ? safe.matte.map((v) => v.toString(16).padStart(2, "0")).join("") : o.colors[0];
  const bounds = (narrow) => {
    const area = reserve(o, narrow);
    if (!area) return "";
    const [l, t, r, b] = area.rect;
    return `\n  --ink-left: ${l}%;\n  --ink-top: ${t}%;\n  --ink-width: ${r - l}%;\n  --ink-height: ${b - t}%;`;
  };
  return `/* Give the section its own height.${safe ? " Keep type inside the bounds below." : ""} */
.taste-surface {
  background: #${fill} url("./wide.png") center / 100% 100% no-repeat;${safe ? "\n  --ink-color: " + safe.ink + ";" + bounds(false) : ""}
}
@media (orientation: portrait) {
  .taste-surface {
    background-image: url("./phone.png");${bounds(true).replaceAll("\n  ", "\n    ")}
  }
}
`;
}
