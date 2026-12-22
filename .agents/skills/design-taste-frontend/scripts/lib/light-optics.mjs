// Colour and space in camera units. Project every leaf independently and
// keep the camera fixed through the whole throw, including the return.
import "./help.mjs";

export function optics(config, ramp, aspect) {
  const { kind, seed, colors, finish = "satin" } = config;
  const { cos, sin, PI, abs, min, max, hypot } = Math;
  const TAU = 2 * PI;
  const u = ((seed >>> 5) % 97) / 97,
    v = ((seed >>> 12) % 73) / 73,
    t = ((seed >>> 18) % 83) / 83;
  const day =
    colors[0].match(/../g).reduce((a, c, i) => a + parseInt(c, 16) * [0.216, 0.712, 0.072][i], 0) >
    132;
  const paper = "#" + colors[0];
  const white = "rgb(255 255 255 / ",
    black = "rgb(0 0 0 / ";
  const tint = (a, alpha = 1) => {
    const i = 3 * Math.round(2048 * min(1, max(0, a)));
    return "rgba(" + ramp[i] + "," + ramp[i + 1] + "," + ramp[i + 2] + "," + alpha + ")";
  };
  const shade = (g, colors) => {
    for (let i = 0; i < colors.length; i += 2) g.addColorStop(colors[i], colors[i + 1]);
    return g;
  };
  const xpose = (x, y, z, rx, ry, rz) => {
    const y1 = y * cos(rx) - z * sin(rx),
      z1 = y * sin(rx) + z * cos(rx);
    const x2 = x * cos(ry) - z1 * sin(ry);
    return [x2 * cos(rz) - y1 * sin(rz), x2 * sin(rz) + y1 * cos(rz), z1 * cos(ry) + x * sin(ry)];
  };
  const count = 21 + Math.floor(u * 12);
  const spread = min(2.4, max(0.86, (config.view || aspect) * 0.97));
  function project(p) {
    const tiles = [];
    function tile(x, y, z, a, b, rx, ry, rz, r, step) {
      const U = xpose(a, 0, 0, rx, ry, rz),
        V = xpose(0, b, 0, rx, ry, rz);
      const s = 3.5 / (3.5 - z),
        t = kind === "iris" ? s * min(1, 1.18 / spread) : s;
      tiles.push({
        x: x * s,
        y: y * t,
        xx: U[0] * s,
        xy: U[1] * t,
        yx: V[0] * s,
        yy: V[1] * t,
        r,
        step,
      });
    }
    if (kind === "bridge") {
      const n = 19 + Math.floor(u * 9),
        offset = (v - 0.5) * 0.8;
      for (let i = 0; i < n; i++) {
        const step = i / (n - 1),
          angle = (step - 0.5) * PI;
        const x = cos(angle),
          y = sin(angle),
          slim = 0.42 + 0.14 * sin(PI * step);
        tile(
          y * spread * 0.83,
          -x * (0.96 - 0.42 * p) + y * offset,
          0.29 * x - 0.21 * y,
          slim,
          slim,
          angle * 0.75 - 0.06,
          0.82 + 0.28 * x,
          angle - 0.12,
          1,
          step,
        );
      }
    } else if (kind === "turn") {
      const n = 16 + Math.floor(10 * u);
      for (let i = 0; i < n; i++) {
        const step = i / (n - 1),
          q = step * 2 - 1;
        const angle = ((q - 0.5) * PI) / 2 - 0.45 * p;
        const r = 0.53 + 0.14 * cos(q * PI - 0.27);
        tile(
          q * spread * 0.68 + 0.24 * cos(angle),
          0.23 * cos(angle * 1.6) + 0.14 * sin(step * TAU),
          0.64 * q,
          r,
          r,
          0.21 + 0.14 * step,
          1.18 - 0.96 * step,
          0.22 + p * 0.71 + angle,
          0.12,
          step,
        );
      }
    } else if (kind === "stack") {
      const n = 16 + Math.floor(9 * u);
      for (let i = 0; i < n; i++) {
        const step = i / (n - 1),
          q = step * 2 - 1;
        const angle = ((q - 0.5) * PI) / 2 - 0.56 * p;
        tile(
          0.24 * cos(angle * 2.41) + q * (spread - 0.86),
          0.73 * q - 0.17 * sin(q * PI + p),
          q * 0.37,
          0.67,
          0.67,
          1.05 - 0.3 * step,
          0.4 * cos(q),
          angle + 0.18 * p,
          0.21,
          step,
        );
      }
    } else if (kind === "pulse") {
      const n = count + 6;
      for (let i = 0; i < n; i++) {
        const step = i / (n - 1),
          q = step * 2 - 1;
        const wave = 0.5 + 0.5 * cos((step + 0.17 * p) * TAU * (1.72 + t) + v * PI);
        const size = 0.094 + 0.64 * wave ** 1.5 * (0.84 + 0.33 * sin(step * TAU));
        tile(
          q * spread,
          0.09 * cos(q * PI + p),
          q * 0.26,
          0.087,
          size,
          0.26,
          0.55 + 0.23 * wave,
          0.23 * sin(q * PI + p * 0.62),
          0.82,
          step,
        );
      }
    } else if (kind === "fan") {
      const n = 11 + Math.floor(10 * u);
      const half = 0.97 + 0.41 * t - 0.58 * p;
      for (let i = 0; i < n; i++) {
        const step = i / (n - 1),
          angle = half * (2 * step - 1) + 0.09 * (u - 0.5);
        tile(
          0.72 * sin(angle),
          0.47 - 0.72 * cos(angle),
          0.13 * (step - 0.5),
          0.4,
          0.77,
          0.1,
          0.24,
          angle,
          0.097,
          step,
        );
      }
    } else if (kind === "iris") {
      const n = 16 + Math.floor(13 * u);
      for (let i = 0; i < n; i++) {
        const step = i / n,
          a = step * TAU - 0.59 + p * 0.13;
        const j = (0.69 + 0.14 * p) * cos(a),
          k = (0.69 + 0.14 * p) * sin(a);
        tile(j, k, 0.22 * k, 0.32, 0.5, 0.44, 0.55 + 0.32 * v, a + 0.31 + 0.7 * p, 0.126, step);
      }
    } else if (kind === "folios") {
      const n = 7 + Math.floor(7 * u);
      for (let i = 0; i < n; i++) {
        const q = i / (n - 1),
          v = q - 0.5;
        tile(
          v * spread * 1.24,
          v * -0.72,
          0.7 * v,
          0.78,
          0.62,
          0.34 + 0.32 * q,
          -0.66,
          v * 0.24 - p * q * q * 0.85 - 0.15,
          0.088,
          q,
        );
      }
    } else if (kind === "comb") {
      const n = count + 14;
      for (let i = 0; i < n; i++) {
        const q = i / (n - 1),
          t = q - 0.5;
        tile(
          t * spread * 1.86,
          0.23 * sin(q * TAU + 0.11 + p * 1.35),
          0.28 * t,
          0.57,
          0.6,
          (q + p * 0.17) * PI * 1.13,
          1.09 + 0.13 * cos(q * TAU),
          -0.28,
          0.12,
          q,
        );
      }
    }
    return tiles;
  }
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  for (let i = 0; i <= 12; i++)
    for (const f of project(i / 12)) {
      const extent = (a, b) => (1 - f.r) * (abs(a) + abs(b)) + f.r * hypot(a, b);
      const w = extent(f.xx, f.yx),
        h = extent(f.xy, f.yy);
      left = min(left, f.x - w);
      top = min(top, f.y - h);
      right = max(right, f.x + w);
      bottom = max(bottom, f.y + h);
    }
  const cx = (left + right) / 2,
    cy = (top + bottom) / 2;
  function surface(ctx, t, p) {
    const { x, y, xx, xy, yx, yy, r, step } = t;
    if (abs(xx * yy - xy * yx) < 0.00001) return;
    const phase =
      kind === "iris" ? 0.24 + 0.72 * (0.5 + 0.5 * cos(step * TAU)) : 0.16 + 0.78 * step;
    const glint = 0.5 + 0.5 * cos(step * TAU * (kind === "iris" ? 1 : 0.7 + u / 2) + p * 1.8);
    const hue = tint(phase);
    ctx.save();
    ctx.transform(xx, xy, yx, yy, x, y);
    ctx.beginPath();
    ctx.roundRect(-1, -1, 2, 2, r);
    if (finish === "ink") {
      ctx.fillStyle = hue;
      ctx.fill();
      ctx.strokeStyle = paper;
      ctx.lineWidth = 0.016;
      ctx.stroke();
    } else if (finish === "glass") {
      const g = ctx.createLinearGradient(-1, -1, 0.27, 1);
      const edge = day ? white : black;
      ctx.fillStyle = shade(g, [
        0,
        tint(phase, 0.9),
        0.139,
        tint(0.13 + 0.67 * glint, 0.33),
        0.583,
        tint(phase, 0.1),
        0.96,
        tint(0.82 - 0.29 * glint, 0.46),
        1,
        tint(0.31 + 0.35 * glint, 0.96),
      ]);
      ctx.fill();
      const f = ctx.createLinearGradient(1, 0.2, -1, -0.28);
      const at = 0.2 + 0.58 * glint;
      ctx.fillStyle = shade(f, [
        0,
        white + ".57)",
        0.11,
        black + ".06)",
        at - 0.093,
        black + ".11)",
        at,
        white + ".33)",
        at + 0.033,
        white + ".02)",
        0.93,
        tint(0.66, 0.13),
        1,
        edge + ".4)",
      ]);
      ctx.fill();
      ctx.strokeStyle = tint(phase, 0.9);
      ctx.lineWidth = 0.026;
      ctx.stroke();
      ctx.strokeStyle = white + ".87)";
      ctx.lineWidth = 0.009;
      ctx.stroke();
    } else {
      const k = 0.46 + 0.53 * cos(0.41 + phase);
      const a = ctx.createLinearGradient(-k, 1, k, -1);
      if (kind === "pulse")
        shade(a, [
          0,
          tint(0.28 + 0.7 * phase),
          0.28,
          tint(0.1 + 0.65 * phase),
          0.7,
          hue,
          1,
          tint(0.97),
        ]);
      else
        shade(a, [
          0,
          tint(0.8 - 0.14 * glint),
          0.19,
          tint(0.96 - 0.43 * phase),
          0.54,
          hue,
          0.88,
          tint(0.27 + 0.5 * glint),
          1,
          tint(0.99),
        ]);
      ctx.fillStyle = a;
      ctx.fill();
      const f = ctx.createLinearGradient(1, 1, -1, -1);
      const at = 0.19 + 0.62 * glint;
      ctx.fillStyle = shade(f, [
        0,
        white + ".32)",
        0.05,
        black + ".02)",
        at - 0.13,
        black + ".14)",
        at,
        white + (0.04 + 0.69 * glint * glint) + ")",
        at + 0.07,
        white + ".16)",
        0.97,
        black + ".25)",
        1,
        white + ".6)",
      ]);
      ctx.fill();
      const rim = ctx.createLinearGradient(-1, 0, 1, 0);
      ctx.fillStyle = shade(rim, [
        0,
        white + ".67)",
        0.033,
        white + ".16)",
        0.1,
        black + ".16)",
        0.56,
        black + "0)",
        0.925,
        black + ".051)",
        1,
        white + ".29)",
      ]);
      ctx.fill();
      ctx.strokeStyle = white + ".50)";
      ctx.lineWidth = 0.009;
      ctx.stroke();
    }
    ctx.restore();
  }
  return (ctx, p = 0, flight) => {
    if (flight)
      return flight(project(p), surface, cx, cy, right - left, bottom - top, kind === "iris");
    const { width: w, height: h } = ctx.canvas;
    const scale = config.strip
      ? (1.52 * w) / (right - left)
      : 0.96 * min(w / (right - left), h / (bottom - top));
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    const leaves = project(p);
    // Keep the detail view on a moving leaf. The main and close cameras
    // use exactly the same geometry at the same instant.
    const { x, y } = config.strip ? leaves[Math.floor(leaves.length * 0.56)] : { x: cx, y: cy };
    ctx.translate(w / 2 - (0.62 * x + 0.38 * cx) * scale, h / 2 - y * scale);
    ctx.scale(scale, scale);
    if (kind === "iris") {
      // A shutter has cyclic occlusion. Split at a device pixel boundary.
      // Begin each half on the far side. A clear leaf has to be drawn
      // exactly once at every point, even when it crosses the diameter.
      const m = ctx.getTransform(),
        cut = Math.round(m.e),
        n = leaves.length;
      for (let part = 0; part < 2; part++) {
        ctx.save();
        ctx.resetTransform();
        ctx.beginPath();
        ctx.rect(part ? cut : 0, 0, part ? w - cut : cut, h);
        ctx.clip();
        ctx.setTransform(m);
        const first = Math.round((part * 0.5 + 0.084) * n);
        for (let i = 0; i < n; i++) surface(ctx, leaves[(i + first) % n], p);
        ctx.restore();
      }
    } else for (const f of leaves) surface(ctx, f, p);
    ctx.restore();
  };
}
