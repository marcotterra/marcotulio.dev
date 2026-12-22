// An original studio light field for rotating the reflections over the
// relief. Wool grows individual fibers directly from that same surface.
import "./help.mjs";

export function lightStudio() {
  const shut = (a) => (a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a));
  const box = (x, w, edge) => 1 - shut((Math.abs(x) - w) / edge);
  const rgb = (color) => [1, 3, 5].map((k) => parseInt(color.slice(k, k + 2), 16));
  function shine(a) {
    a = a < 0 ? 0 : a * a;
    a *= a;
    a *= a;
    a *= a;
    return a;
  }
  function paper(w, h) {
    const canvas = globalThis.document
      ? document.createElement("canvas")
      : new OffscreenCanvas(w, h);
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext("2d");
    const ink = g.createImageData(w, h);
    return {
      b: ink.data,
      finish() {
        g.putImageData(ink, 0, 0);
        return canvas;
      },
    };
  }

  // Precompute a reflection for each possible surface normal. Sampling
  // one small image is cheap enough for the interactive version too.
  function sphere({ material, color }, n = 896) {
    const { b, finish } = paper(n, n);
    const [red, green, blue] = rgb(color);
    for (let i = 0, k = 0; i < n * n; i++, k += 4) {
      const tx = (((i % n) + 0.5) / n - 0.5) * 1.8,
        ty = ((((i / n) | 0) + 0.5) / n - 0.5) * 1.8;
      const d = tx * tx + ty * ty;
      if (d > 0.81) continue;
      const c = 2 * Math.sqrt(1 - d),
        x = tx * c,
        y = ty * c,
        z = 1 - d * 2;
      const rx = 2 * x * z,
        ry = 2 * y * z,
        rz = 2 * z * z - 1;
      const L = -0.38 * x - 0.61 * y + 0.696 * z;
      const r = 1 - Math.max(0, z),
        edge = r * r,
        rim = edge * edge;
      const desk = ry + 0.135 * rx + 0.28 * rz;
      const roof =
        box(ry + 0.56 + 0.19 * rx, 0.135, 0.064) *
        box(rx - 0.12, 0.64, 0.19) *
        shut((rz + 0.36) * 4);
      const side =
        box(rx + 0.79 - 0.17 * ry, 0.036, 0.056) *
        shut((rz + 0.18) * 6) *
        box(ry + 0.045, 0.51, 0.09);
      const door =
        box(rx - 0.68 + 0.09 * ry, 0.25, 0.068) *
        box(ry + 0.44, 0.39, 0.064) *
        shut((rz + 0.1) * 8);
      const lip = box(ry - 0.91 + 0.26 * rx, 0.053, 0.08) * box(rx + 0.18, 0.4, 0.35);
      const lens = shine(0.63 * rx - 0.51 * ry + 0.582 * rz);
      const fall = shine(-0.66 * rx - 0.42 * ry + 0.62 * rz);
      let R, G, B;
      if (material === "chrome") {
        const sky = shut((0.065 - desk) / 0.118);
        const overhead = 0.13 + shut((desk + 0.81) / 0.82) * 0.88;
        const floor = 0.051 + 0.77 * shut((desk - 0.16) / 0.65);
        const strip =
          box(rx + 0.76 - 0.3 * ry, 0.045, 0.032) *
          box(ry - 0.27, 0.43, 0.09) *
          shut((rz + 0.05) * 8);
        const line = box(desk - 0.143, 0.018, 0.036) * shut((rz - 0.16) * 4);
        const front = sky * overhead + (1 - sky) * floor;
        const lights =
          0.65 * roof +
          0.57 * door +
          0.74 * side +
          strip * 0.75 +
          lip * 0.56 +
          line * 0.53 +
          fall * 0.44 +
          lens * 0.2;
        const s =
          front * (1 - 0.38 * box(rx - 0.31 + ry * 0.3, 0.13, 0.54)) +
          lights +
          box(desk - 0.39, 0.023, 0.24) * 0.27;
        const sun = 0.14 * door + 0.08 * (1 - sky);
        R = s * (26 + 0.88 * red) + sun * 104 + rim * 70 + lights * 10;
        G = s * (27 + 0.88 * green) + sun * 47 + rim * 70 + lights * 12;
        B = s * (33 + 0.88 * blue) + 23 * sky + 15 * side + rim * 80 + lights * 10;
      } else if (material === "glass") {
        const sky = shut((-0.19 - desk) / 0.65);
        const clear = 0.06 + 0.44 * r + 0.22 * edge + 0.08 * shut((y + 0.44) / 0.5);
        const diff = 0.42 + 0.31 * (1 - L) + 0.28 * sky + clear * 0.33;
        const glare =
          0.23 * rim +
          roof * 0.63 +
          side * 0.4 +
          door * 0.41 +
          lip * 0.38 +
          shine(fall) * 0.96 +
          lens * 0.3 +
          clear * 0.28;
        const caustic = shut((y + 0.25) / 0.86) * shut((0.92 - y) / 0.31);
        R = red * diff + 255 * (glare + caustic * 0.23);
        G = green * diff + 255 * (glare + caustic * 0.19);
        B = blue * diff + 255 * (glare + caustic * 0.21);
      } else {
        const amount = 0.3 + 0.78 * shut((L + 0.81) / 1.8) + 0.09 * r;
        const bounce = 0.048 * shut((y - 0.31) / 0.5);
        const spec =
          0.74 *
          (roof * 0.49 +
            side * 0.59 +
            door * 0.45 +
            lip * 0.28 +
            lens * 0.72 +
            fall * 0.48 +
            shine(fall) * 0.83 +
            rim * 0.27);
        const light = spec + 0.044 * shut((L - 0.3) * 2) + 0.14 * edge;
        R = red * amount + 252 * (light + bounce);
        G = green * amount + 252 * (light + bounce * 0.86);
        B = blue * amount + 252 * (light + bounce * 0.62);
      }
      b[k] = R;
      b[k + 1] = G;
      b[k + 2] = B;
      b[k + 3] = 255;
    }
    return finish();
  }

  // Each strand grows out from the local surface, with a second
  // direction field from a loosely combed pile.
  function pile(map, b) {
    const { w, h, nx, ny, nz, px, alpha } = map;
    const size = Math.max(2, Math.min((px / 1024) * 21, 28));
    let state = 7639;
    const rand = () => ((state = (Math.imul(state, 1664525) + 1013904223) | 0) >>> 0) / 4294967296;
    const px2 = Math.max(1, px * 0.025);
    const base = b.slice();
    function stamp(x, y, r, g, bl, o) {
      if (o <= 0 || x < 0 || y < 0 || x >= w || y >= h) return;
      const i = (y * w + x) * 4;
      const a = b[i + 3] / 255;
      const v = o + a * (1 - o);
      const f = o / v;
      b[i] += (r - b[i]) * f;
      b[i + 1] += (g - b[i + 1]) * f;
      b[i + 2] += (bl - b[i + 2]) * f;
      b[i + 3] = 255 * v;
    }
    function line(x, y, dx, dy, len, r, g, bl, p, s) {
      const samples = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) * len);
      for (let j = 0; j <= samples; j++) {
        const step = j / (1 + samples);
        const t = step * len,
          curl = t * step * s;
        const u = x + t * dx - curl * dy,
          v = y + t * dy + curl * dx;
        const X = Math.floor(u),
          Y = Math.floor(v),
          fx = u - X,
          fy = v - Y;
        const f = p * (1 - 0.5 * step * step),
          l = 0.77 + 0.37 * step;
        stamp(X, Y, r * l, g * l, bl * l, f * (1 - fx) * (1 - fy));
        stamp(X + 1, Y, r * l, g * l, bl * l, f * fx * (1 - fy));
        stamp(X, Y + 1, r * l, g * l, bl * l, f * (1 - fx) * fy);
        stamp(X + 1, Y + 1, r * l, g * l, bl * l, f * fx * fy);
      }
    }
    const count = Math.floor(alpha.length * 0.43);
    for (let n = 0; n < count; n++) {
      const i = Math.floor(rand() * alpha.length),
        k = i * 4;
      if (alpha[i] < 0.8) continue;
      const X = i % w,
        Y = (i / w) | 0;
      const dir =
        1.3 * Math.sin(X / px2 + (Y / px2) * 0.51) +
        1.4 * Math.sin((Y / px2) * 0.47 - (X / px2) * 0.78) +
        1.58;
      const theta = dir + 1.81 * (rand() - 0.5);
      const z = nz[i],
        stroke = (0.4 + rand() * 0.65) * size;
      const dx = nx[i] + (0.28 + 0.62 * z) * Math.cos(theta);
      const dy = ny[i] + (0.28 + 0.62 * z) * Math.sin(theta);
      const f = 0.69 + 0.62 * rand(),
        spark = rand() * rand() * (26 + 33 * z);
      const r = f * base[k] + spark,
        g = f * base[k + 1] + spark,
        bv = f * base[k + 2] + spark;
      line(X + rand(), Y + rand(), dx, dy, stroke, r, g, bv, 0.79, (rand() - 0.5) * 0.81);
    }
  }

  function wool(map, { color, light }) {
    const { w, h, nx, ny, nz, u, alpha, peak } = map;
    const { b, finish } = paper(w, h);
    const [red, green, blue] = rgb(color);
    const dir = light * 0.006 - 0.49,
      sx = 0.79 * Math.sin(dir),
      sy = -0.79 * Math.cos(dir);
    let state = 1257;
    for (let i = 0, k = 0; i < alpha.length; i++, k += 4) {
      if (!alpha[i]) continue;
      const x = nx[i],
        y = ny[i],
        z = nz[i];
      const L = sx * x + sy * y + 0.613 * z;
      const r = 1 - z;
      const amount = 0.14 + 0.9 * shut((L + 0.81) / 1.8) + 0.08 * (1 - u[i] / peak);
      const bounce = 0.048 * shut((y - 0.31) / 0.5);
      state = (Math.imul(state, 1664525) + 1013904223) | 0;
      const add = 252 * (0.078 * shut((L - 0.5) * 2) + 0.067 * r * r) + (state / 4294967296) * 41;
      b[k] = red * amount + add + 252 * bounce;
      b[k + 1] = green * amount + add + 217 * bounce;
      b[k + 2] = blue * amount + add + 156 * bounce;
      b[k + 3] = 255 * alpha[i];
    }
    pile(map, b);
    return finish();
  }

  function mask({ w, h, alpha }) {
    const { b, finish } = paper(w, h);
    for (let i = 0; i < alpha.length; i++) b[i * 4 + 3] = alpha[i] * 255;
    return finish();
  }
  return { sphere, wool, mask };
}
