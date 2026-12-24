import { walk } from "./walker";
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const duration = 3800;
export function journey(c, w, h, origin) {
  const f = Math.min(h * 0.95, w * 1.26);
  const first = origin?.size ?? Math.min(w, h) * 0.9;
  const feet = origin?.y ?? h * 0.76;
  const start = (f * 1.81) / (first * 0.073);
  const gateZ = 3.2;
  const far = Math.hypot(w, h) * 0.52;
  const star = Array.from({ length: 380 }, () => [
    Math.random() * 2 - 1,
    Math.random() * 2 - 1,
    Math.random(),
    Math.random(),
  ]);
  const sky = document.createElement("canvas");
  sky.width = sky.height = 1024;
  const ctx = sky.getContext("2d");
  ctx.fillStyle = "#221143";
  ctx.fillRect(0, 0, 1024, 1024);
  for (const [x, y, r, color] of [
    [0.28, 0.18, 0.64, "#4741ee"],
    [0.72, 0.07, 0.64, "#01c2ed"],
    [0.89, 0.63, 0.58, "#fa3846"],
    [0.55, 0.67, 0.43, "#ff995e"],
  ]) {
    const g = ctx.createRadialGradient(
      x * 1024,
      y * 1024,
      0,
      x * 1024,
      y * 1024,
      r * 1024,
    );
    g.addColorStop(0, color);
    g.addColorStop(1, color + "00");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);
  }
  const noise = ctx.getImageData(0, 0, 1024, 1024);
  for (let j = 0; j < noise.data.length; j += 4) {
    const n = (Math.random() - 0.5) * 13;
    for (let i = 0; i < 3; i++) noise.data[j + i] += n;
  }
  ctx.putImageData(noise, 0, 0);
  return function frame(t) {
    const chase = ease(t / 0.52);
    const step = Math.max(0, t - 0.035) * 7.3;
    const stride = step < 0.4 ? (step * step) / 0.8 : step - 0.2;
    const z = stride * 0.64;
    const push = ease((t - 0.734) / 0.266);
    const distance = (1.84 * f) / Math.min(h * 0.45, w * 0.72);
    const camZ =
      (z - start) * (1 - chase) +
      (z - distance) * chase +
      (gateZ - z + distance - (f * 1.65) / far) * push;
    const camX =
      (0.75 * Math.sin(Math.PI * chase) + 0.42 * chase) *
      (1 - push) *
      Math.min(1, w / h);
    const camY =
      1.31 +
      0.5 * push +
      0.024 * Math.sin(stride * 2 * Math.PI) * chase * (1 - push);
    const horizon =
      (feet - (1.31 * f) / start) * (1 - chase) +
      h * (0.515 - 0.015 * push) * chase;
    const project = (x, y, depth) => {
      const s = f / Math.max(0.1, depth - camZ);
      return { x: w / 2 + (x - camX) * s, y: horizon + (camY - y) * s, s };
    };
    const gate = project(0, 1.81, gateZ);
    const radius = gate.s * 1.81 * (1 - (1 - clamp((t - 0.078) / 0.32)) ** 3);
    const zoom = (start + gateZ) / (gateZ - camZ);
    c.fillStyle = "#06060d";
    c.fillRect(0, 0, w, h);
    const disc = first * 0.363 * zoom ** 0.66;
    const top =
      (feet - 0.427 * first) * (1 - chase) + (h * 0.49 - disc * 1.04) * chase;
    c.save();
    c.beginPath();
    c.arc(gate.x, top + disc, disc, 0, Math.PI * 2);
    c.clip();
    c.drawImage(sky, gate.x - disc, top, 2 * disc, 2 * disc);
    c.restore();
    for (const [x, y, d, a] of star) {
      const m = 1 + (zoom - 1) * d * 0.28;
      c.globalAlpha = 0.25 + a * 0.55;
      c.fillStyle = "#ffefda";
      c.fillRect(
        w / 2 + x * w * 0.56 * m,
        h * 0.5 + y * h * 0.6 * m,
        0.5 + d * m,
        0.5 + d * m,
      );
    }
    c.globalAlpha = 1;
    // A runway converging on the threshold, with floor seams tied to world space.
    const ground = project(0, 0, gateZ);
    if (ground.y < h) {
      const near = camZ + (camY * f) / (h - horizon);
      const point = (x, d) => {
        const p = project(x, 0, d);
        return [p.x, p.y];
      };
      const line = (a, b, color, width) => {
        c.beginPath();
        c.moveTo(...a);
        c.lineTo(...b);
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke();
      };
      const floor = c.createLinearGradient(0, ground.y, 0, h);
      floor.addColorStop(0, "#f39055");
      floor.addColorStop(0.09, "#822c39");
      floor.addColorStop(0.38, "#30152d");
      floor.addColorStop(1, "#050510");
      c.beginPath();
      c.moveTo(...point(-1.38, gateZ));
      c.lineTo(...point(1.38, gateZ));
      c.lineTo(...point(1.38, near));
      c.lineTo(...point(-1.38, near));
      c.closePath();
      c.fillStyle = floor;
      c.fill();
      for (let j = 0; j < 54; j++) {
        const d = gateZ - 0.54 * j;
        if (d < near) break;
        line(point(-1.38, d), point(1.38, d), "#fe945344", 1.2);
      }
      for (const x of [-1.36, -1.28, -0.69, 0, 0.69, 1.28, 1.36]) {
        const bright = Math.abs(x) > 1.3;
        if (bright) {
          c.shadowColor = "#ff772b";
          c.shadowBlur = 12;
        }
        line(
          point(x, gateZ),
          point(x, near),
          bright ? "#ffc18a" : "#e29aad44",
          bright ? 2 : 1,
        );
        c.shadowBlur = 0;
      }
      const shadow = project(0, 0, z);
      c.save();
      c.translate(shadow.x, shadow.y);
      c.scale(shadow.s, shadow.s);
      c.beginPath();
      c.ellipse(0, 0.17, 0.22, 0.23, 0, 0, Math.PI * 2);
      c.fillStyle = "#12051588";
      c.fill();
      c.restore();
    }
    const body = () => {
      const crossing = ease((z - gateZ + 0.05) / 0.47);
      const focus = project(0, 0.96, z);
      if (crossing < 1) {
        c.save();
        if (crossing > 0) {
          // Clip the figure from the feet up as it steps across the threshold.
          c.beginPath();
          c.moveTo(0, 0);
          const edge = focus.y + focus.s * (1.2 - crossing * 2.38);
          for (let dx = -0.6; dx <= 0.61; dx += 0.008) {
            const flicker =
              0.048 * Math.sin(dx * 251 + t * 53) +
              0.025 * Math.cos(dx * 62 - t * 72);
            c.lineTo(focus.x + dx * focus.s, edge + flicker * focus.s);
          }
          c.lineTo(w, 0);
          c.clip();
        }
        walk(c, project, z, stride, 1, 1);
        c.restore();
      }
      if (t > 0.718 && t < 0.89) {
        const energy = Math.sin((Math.PI * (t - 0.718)) / 0.172);
        const size = focus.s * 1.85;
        const glow = c.createRadialGradient(
          focus.x,
          focus.y,
          0,
          focus.x,
          focus.y,
          size,
        );
        glow.addColorStop(0, "#fff3c1");
        glow.addColorStop(0.22, "#ff9a42cc");
        glow.addColorStop(1, "#ff5b0000");
        c.save();
        c.globalCompositeOperation = "lighter";
        c.globalAlpha = energy * 0.72;
        c.fillStyle = glow;
        c.fillRect(0, 0, w, h);
        for (const [x, y, d, a] of star) {
          c.fillStyle = d > 0.55 ? "#ffe8a5" : "#ff8529";
          c.globalAlpha = energy * (1 - a);
          const scale = (t - 0.718) * 5;
          c.fillRect(
            focus.x + x * size * (0.07 + scale * d),
            focus.y + y * size * (0.48 + scale * d) - scale * size * 0.48,
            1 + 3 * a,
            1 + 4 * a,
          );
        }
        c.restore();
      }
    };
    return { x: gate.x, y: gate.y, r: radius, body, depth: push };
  };
}
