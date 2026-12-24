const duration = 920;
// Reveal the actual destination along the inner edge of a rotating particle ring.
const tau = Math.PI * 2;
const clamp = (t) => Math.max(0, Math.min(1, t));
const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const defaultTheme = {
  sparks: [
    "#ff9828",
    "#ff5612",
    "#fff5b0",
    "#ffb23f",
    "#ff5831",
    "#ffe6bb",
    "#ff8a26",
    "#ffbc65",
  ],
  glowInner: "rgba(255,92,12,.55)",
  glowOuter: "rgba(255,60,0,.19)",
  ringCore: "#fff8b2",
  ringOdd: "#ff7219",
  ringEven: "#ff3914",
};

export const portalThemes = {
  home: defaultTheme,
  projects: {
    sparks: ["#57f7dd", "#3a81ff", "#e8ffff", "#7ef9ff", "#6e62ff", "#bffcff", "#29d4ff", "#9bb4ff"],
    glowInner: "rgba(62,216,255,.52)",
    glowOuter: "rgba(77,92,255,.2)",
    ringCore: "#e8ffff",
    ringOdd: "#57f7dd",
    ringEven: "#3a81ff",
  },
  experience: {
    sparks: ["#7c8dff", "#4e5bff", "#e8ecff", "#a4b0ff", "#5c42ff", "#d4dcff", "#6286ff", "#b89eff"],
    glowInner: "rgba(92,112,255,.52)",
    glowOuter: "rgba(116,58,255,.2)",
    ringCore: "#edf0ff",
    ringOdd: "#7d92ff",
    ringEven: "#6b47ff",
  },
  testimonials: {
    sparks: ["#ff8fd1", "#c77dff", "#fff0fb", "#ed86fb", "#7d92ff", "#ffd6f2", "#ab7dff", "#f9a6d7"],
    glowInner: "rgba(237,134,251,.52)",
    glowOuter: "rgba(125,146,255,.2)",
    ringCore: "#fff0fb",
    ringOdd: "#ff8fd1",
    ringEven: "#7d92ff",
  },
  social: {
    sparks: ["#ff8fd1", "#f46dbc", "#fff0fb", "#ffd866", "#b452ff", "#ffd1ec", "#e854c2", "#c77dff"],
    glowInner: "rgba(244,105,188,.5)",
    glowOuter: "rgba(155,69,255,.2)",
    ringCore: "#ffeaf6",
    ringOdd: "#f46dbc",
    ringEven: "#a94eff",
  },
  skills: {
    sparks: ["#3ef0b4", "#00d4ff", "#e6fff7", "#67f7d3", "#1aa6e8", "#c8fff0", "#45e6a4", "#7ee3ff"],
    glowInner: "rgba(52,235,180,.5)",
    glowOuter: "rgba(0,180,255,.18)",
    ringCore: "#e7fff6",
    ringOdd: "#3ef0b4",
    ringEven: "#00c8ff",
  },
  credentials: {
    sparks: ["#ffd866", "#ff9f2e", "#fff9d6", "#ffe38a", "#ff841a", "#fff1be", "#ffc947", "#ffae54"],
    glowInner: "rgba(255,196,52,.52)",
    glowOuter: "rgba(255,120,24,.18)",
    ringCore: "#fffbe0",
    ringOdd: "#ffcf4d",
    ringEven: "#ff8c1a",
  },
  services: {
    sparks: ["#f46dbc", "#b452ff", "#ffe3f4", "#ff8fd1", "#9945ff", "#ffd1ec", "#e854c2", "#c77dff"],
    glowInner: "rgba(244,105,188,.5)",
    glowOuter: "rgba(155,69,255,.2)",
    ringCore: "#ffeaf6",
    ringOdd: "#f46dbc",
    ringEven: "#a94eff",
  },
  lab: {
    sparks: ["#57f7dd", "#2bf59a", "#e4fff8", "#00e1d9", "#42ff9e", "#c9ffee", "#27f0be", "#7bffda"],
    glowInner: "rgba(48,245,185,.54)",
    glowOuter: "rgba(0,196,170,.2)",
    ringCore: "#e8fff9",
    ringOdd: "#57f7dd",
    ringEven: "#22d488",
  },
  recruiter: {
    sparks: ["#ea5bfb", "#57f7dd", "#ffeaff", "#ff82d6", "#64b8ff", "#f6d4ff", "#d46bff", "#79f4ff"],
    glowInner: "rgba(234,91,251,.5)",
    glowOuter: "rgba(87,247,221,.18)",
    ringCore: "#fff0ff",
    ringOdd: "#ea5bfb",
    ringEven: "#57f7dd",
  },
  book: defaultTheme,
  universe: {
    sparks: ["#57f7dd", "#ea5bfb", "#fff2da", "#3a81ff", "#f46dbc", "#e8ffff", "#ffd866", "#9b7eff"],
    glowInner: "rgba(87,247,221,.6)",
    glowOuter: "rgba(234,91,251,.26)",
    ringCore: "#ffffff",
    ringOdd: "#57f7dd",
    ringEven: "#ea5bfb",
  },
  contact: {
    sparks: ["#57f7dd", "#00c8ff", "#fff2da", "#7ef9df", "#3fa3ff", "#e8fffa", "#46e8cc", "#8ad6ff"],
    glowInner: "rgba(87,247,221,.5)",
    glowOuter: "rgba(255,178,102,.16)",
    ringCore: "#fff6e5",
    ringOdd: "#57f7dd",
    ringEven: "#4ca6ff",
  },
};

export function openPortal(layer, canvas, origin, finish, theme) {
  const palette = theme?.sparks || defaultTheme.sparks;
  const active = theme || defaultTheme;
  const c = canvas.getContext("2d");
  const w = innerWidth,
    h = innerHeight,
    dpr = Math.min(1.5, devicePixelRatio);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  c.scale(dpr, dpr);
  const startY = origin?.y ?? h * 0.5;
  const endRadius = Math.hypot(w, h) * 0.53;

  const base = Math.min(w * 0.32, h * 0.28, 320);
  let start;
  const destination = layer.firstElementChild;
  const skip = () => finish();
  const key = (e) => {
    if (e.key === "Escape") skip();
  };
  addEventListener("keydown", key);
  addEventListener("resize", skip);

  let raf;
  const sparks = Array.from({ length: w < 650 ? 180 : 320 }, () => ({
    a: Math.random() * tau,
    v: 0.24 + Math.random() * 0.9,
    age: Math.random(),
    span: 200 + Math.random() * 640,
    length: Math.random() ** 2,
    scatter: Math.random(),
    size: 0.3 + Math.random() * 1.5,
    color: palette[Math.floor(Math.random() * 8)],
  }));
  function render(now) {
    start ??= now;
    const ms = now - start,
      t = ms / duration;
    if (t >= 1) {
      finish();
      return;
    }
    const x = w * 0.5,
      y = startY + (h * 0.5 - startY) * smooth(t);
    // Settle the destination at its native scale before removing the mask.
    const progress = smooth(t);
    const r =
      base * 0.56 * (1 - (1 - t) ** 4) +
      (endRadius - base * 0.56) * smooth((t - 0.24) / 0.76);
    layer.style.clipPath = "circle(" + r + "px at " + x + "px " + y + "px)";
    destination.style.transform = "scale(" + (0.94 + 0.06 * progress) + ")";
    canvas.style.opacity =
      0.84 * smooth(t / 0.14) * (1 - smooth((t - 0.63) / 0.33));
    c.clearRect(0, 0, w, h);
    const phase = t * 3.3;
    const sweep = tau * smooth(t / 0.24);
    c.save();
    c.translate(x, y);
    c.globalCompositeOperation = "lighter";
    const glow = c.createRadialGradient(
      0,
      0,
      Math.max(0, r - 65),
      0,
      0,
      r + 105,
    );
    const center = Math.min(65, r) / (Math.min(65, r) + 105);
    glow.addColorStop(0, "transparent");
    glow.addColorStop(center, active.glowInner);
    glow.addColorStop(center + 0.075, active.glowOuter);
    glow.addColorStop(1, "transparent");
    c.fillStyle = glow;
    c.globalAlpha = smooth(t / 0.18);
    c.fillRect(-r - 106, -r - 106, 2 * r + 212, 2 * r + 212);
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      for (let j = 0; j <= 200; j++) {
        const a = (j / 200) * sweep + phase,
          rad =
            r +
            Math.sin(a * 9 + i + phase) * 3 +
            Math.sin(a * 17 - i * 3) * 1.2 +
            i * 0.6;
        c.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      c.lineWidth = i === 0 ? 3 : 0.8;
      c.strokeStyle =
        i === 0 ? active.ringCore : i % 2 ? active.ringOdd : active.ringEven;
      c.globalAlpha = i === 0 ? 1 : 0.43;
      c.stroke();
    }
    for (const s of sparks) {
      if (s.a > sweep) continue;
      const u = (s.age + ms / s.span) % 1;
      const a = s.a + phase - u * s.v * 0.46;
      const radius =
        r +
        u * (0.12 + s.length * 0.87) * base +
        Math.sin(phase * 4 + s.a * 13) * 6 +
        s.scatter * 8;
      const cos = Math.cos(a),
        sin = Math.sin(a);
      const px = radius * cos,
        py = radius * sin + u * u * base * 0.31;
      const tail = (1 - u) * s.v * base * 0.115;
      c.strokeStyle = s.color;
      c.lineWidth = s.size * (1 - u * 0.68);
      c.globalAlpha = (1 - u) ** 1.2;
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(
        px - tail * (cos * s.length + sin),
        py - tail * (sin * s.length - cos) - u * tail,
      );
      c.stroke();
    }
    c.restore();

    raf = requestAnimationFrame(render);
  }
  raf = requestAnimationFrame(render);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("keydown", key);
    removeEventListener("resize", skip);
  };
}
