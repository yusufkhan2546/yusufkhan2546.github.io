import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Play,
  Pause,
  Zap,
  Sparkles,
  X,
} from "lucide-react";
import { playChime, playPortalSweep } from "./sound";

const NODES = [
  {
    id: "core",
    label: "Customer 360",
    kind: "Core Sun",
    color: "#fff2da",
    glow: "#57f7dd",
    radius: 0,
    speed: 0,
    angle: 0,
    tilt: 0,
    size: 28,
    meta: "12 Certifications · 294K Trailhead pts · 14 Superbadges",
    desc: "Yusuf Khan’s unified Salesforce architecture core connecting financial clouds, AI agents, APIs, and enterprise delivery.",
    href: "#credentials",
    cta: "View credentials",
  },
  {
    id: "fsc",
    label: "FSC",
    name: "Financial Services Cloud",
    kind: "Cloud Planet",
    color: "#57f7dd",
    glow: "#00d9fc",
    radius: 170,
    speed: 0.24,
    angle: 0.4,
    tilt: 0.18,
    size: 15,
    meta: "Certified 2024 · Banking & Lending",
    desc: "High-security banking portals, automated loan risk engines, and 360° applicant verification.",
    href: "#projects/loan-origination",
    cta: "Open Loan Case Study",
  },
  {
    id: "agentforce",
    label: "Agentforce",
    name: "Agentforce & Einstein AI",
    kind: "Cloud Planet",
    color: "#ea5bfb",
    glow: "#f46dbc",
    radius: 210,
    speed: 0.2,
    angle: 1.9,
    tilt: -0.22,
    size: 15,
    meta: "Agentforce Specialist (2025)",
    desc: "Autonomous copilot topics, Prompt Builder actions, Invocable Apex, and Trust Layer guardrails.",
    href: "#lab/agentforce",
    cta: "Launch AI Simulator",
  },
  {
    id: "data",
    label: "Data Cloud",
    name: "Data Cloud",
    kind: "Cloud Planet",
    color: "#3a81ff",
    glow: "#62b5ff",
    radius: 245,
    speed: 0.17,
    angle: 3.3,
    tilt: 0.14,
    size: 14,
    meta: "Data Cloud Consultant (2025)",
    desc: "Unified customer profiles, identity resolution pipelines, and 2M+ migrated legacy telecom records.",
    href: "#projects/retail-store",
    cta: "Open Retail Case Study",
  },
  {
    id: "omni",
    label: "OmniStudio",
    name: "OmniStudio / Vlocity",
    kind: "Cloud Planet",
    color: "#ffd866",
    glow: "#ff9f2e",
    radius: 280,
    speed: 0.14,
    angle: 4.5,
    tilt: -0.16,
    size: 13,
    meta: "OmniStudio Developer (2024)",
    desc: "Guided OmniScripts, FlexCards, DataRaptors, and resilient Integration Procedures.",
    href: "#projects/banking-portal",
    cta: "Open Banking Portal",
  },
  {
    id: "mulesoft",
    label: "MuleSoft",
    name: "MuleSoft & Integrations",
    kind: "Gateway Node",
    color: "#3ef0b4",
    glow: "#2bf59a",
    radius: 315,
    speed: 0.12,
    angle: 5.4,
    tilt: 0.26,
    size: 12,
    meta: "REST/SOAP · OAuth 2.0 · Platform Events",
    desc: "Real-time credit bureau orchestration, circuit-breaker retries, and 3.2-second carrier provisioning.",
    href: "#lab/integration",
    cta: "Open Integration Lab",
  },
  {
    id: "banking",
    label: "Banking Portal",
    name: "Banking Public Portal",
    kind: "Case Study Beacon",
    color: "#7ef9ff",
    glow: "#3a81ff",
    radius: 365,
    speed: 0.09,
    angle: 0.9,
    tilt: -0.28,
    size: 16,
    meta: "99.98% accuracy · 14 min decision",
    desc: "Tier-1 global financial institution Experience Cloud + OmniStudio + MuleSoft portal.",
    href: "#projects/banking-portal",
    cta: "Explore Case Study",
  },
  {
    id: "loan",
    label: "Loan System",
    name: "Loan Origination Systems",
    kind: "Case Study Beacon",
    color: "#ff85c8",
    glow: "#ca43ef",
    radius: 390,
    speed: 0.08,
    angle: 2.8,
    tilt: 0.24,
    size: 16,
    meta: "78% faster · $4.2B+ processed",
    desc: "Enterprise FSC lending engine with bulkified Apex validations and DocuSign integration.",
    href: "#projects/loan-origination",
    cta: "Explore Case Study",
  },
  {
    id: "retail",
    label: "Retail 360",
    name: "Retail Store Application",
    kind: "Case Study Beacon",
    color: "#ffbc65",
    glow: "#ff6630",
    radius: 415,
    speed: 0.07,
    angle: 4.9,
    tilt: -0.1,
    size: 15,
    meta: "3.2s provisioning · 94% FCR",
    desc: "Tablet-native Communications Cloud + Data Cloud retail app for global telecom.",
    href: "#projects/retail-store",
    cta: "Explore Case Study",
  },
  {
    id: "lab",
    label: "Apex Lab",
    name: "Interactive Salesforce Lab",
    kind: "Sandbox Station",
    color: "#57f7dd",
    glow: "#22d488",
    radius: 135,
    speed: 0.31,
    angle: 2.6,
    tilt: -0.35,
    size: 11,
    meta: "6 Live Simulators",
    desc: "Hands-on Apex governor limits, SOQL runner, Flow Builder, Agentforce, Integrations, and LWC gallery.",
    href: "#lab",
    cta: "Enter Playground",
  },
];

const EDGES = [
  ["core", "fsc"],
  ["core", "agentforce"],
  ["core", "data"],
  ["core", "omni"],
  ["core", "lab"],
  ["fsc", "loan"],
  ["fsc", "banking"],
  ["omni", "banking"],
  ["mulesoft", "banking"],
  ["mulesoft", "retail"],
  ["data", "retail"],
  ["agentforce", "fsc"],
];

const TOUR_ORDER = ["core", "fsc", "agentforce", "data", "banking", "loan", "retail"];

export function Universe({ stop }) {
  const canvasRef = useRef(null);
  const [selected, setSelected] = useState(NODES[0]);
  const [warp, setWarp] = useState(false);
  const [tour, setTour] = useState(false);
  const [tourIdx, setTourIdx] = useState(0);
  const stateRef = useRef({
    yaw: 0.35,
    pitch: 0.36,
    targetYaw: 0.35,
    targetPitch: 0.36,
    zoom: 1,
    targetZoom: 1,
    warpAmount: 0,
    warpActive: false,
    dragging: false,
    lastX: 0,
    lastY: 0,
    moved: false,
    selectedId: "core",
    projected: [],
  });

  useEffect(() => {
    stateRef.current.warpActive = warp;
  }, [warp]);

  useEffect(() => {
    stateRef.current.selectedId = selected?.id || "";
  }, [selected]);

  // Keyboard SPACE to engage warp
  useEffect(() => {
    const down = (e) => {
      if (e.code === "Space" && !e.target.closest("input,textarea,button,a")) {
        e.preventDefault();
        if (!stateRef.current.warpActive) playPortalSweep();
        setWarp(true);
      }
    };
    const up = (e) => {
      if (e.code === "Space") setWarp(false);
    };
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    return () => {
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
    };
  }, []);

  // Guided Tour auto-cycle
  useEffect(() => {
    if (!tour) return;
    const id = setInterval(() => {
      setTourIdx((i) => {
        const next = (i + 1) % TOUR_ORDER.length;
        const target = NODES.find((n) => n.id === TOUR_ORDER[next]);
        if (target) {
          setSelected(target);
          stateRef.current.targetYaw += 0.95;
          stateRef.current.targetPitch = 0.25 + (next % 3) * 0.14;
          playChime(390 + next * 55, 0.22);
        }
        return next;
      });
    }, 3400);
    return () => clearInterval(id);
  }, [tour]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let w = 0,
      h = 0;
    const dpr = Math.min(1.75, devicePixelRatio || 1);

    const starCount = innerWidth < 650 ? 220 : 420;
    const starColors = ["#d9f3ff", "#fff2da", "#b49eff", "#57f7dd", "#ff95d5"];
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * 1400 + 80,
      size: 0.6 + Math.random() * 1.6,
      color: starColors[i % starColors.length],
    }));

    function resize() {
      w = canvas.clientWidth || innerWidth;
      h = canvas.clientHeight || innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    addEventListener("resize", resize);

    function project(x, y, z, yaw, pitch, zoom) {
      const cy = Math.cos(yaw),
        sy = Math.sin(yaw);
      const cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y1 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp + 860;
      const fov = Math.min(w, h) * 0.92 * zoom;
      if (z2 < 40) return null;
      const scale = fov / z2;
      return { sx: w * 0.5 + x1 * scale, sy: h * 0.5 + y1 * scale, scale, depth: z2 };
    }

    let t = 0;
    let last = performance.now();

    function render(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = stateRef.current;

      if (!stop) t += dt * (1 + st.warpAmount * 3.8);
      st.warpAmount += ((st.warpActive ? 1 : 0) - st.warpAmount) * 0.08;
      if (!st.dragging && !stop) st.targetYaw += dt * 0.075;
      st.yaw += (st.targetYaw - st.yaw) * 0.08;
      st.pitch += (st.targetPitch - st.pitch) * 0.08;
      st.zoom += (st.targetZoom - st.zoom) * 0.08;

      // Deep space background with subtle warp vignette
      ctx.fillStyle = "#04050a";
      ctx.fillRect(0, 0, w, h);

      const nebula = ctx.createRadialGradient(
        w * 0.5,
        h * 0.5,
        20,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.62,
      );
      nebula.addColorStop(0, "rgba(87,247,221,0.11)");
      nebula.addColorStop(0.35, "rgba(92,70,255,0.09)");
      nebula.addColorStop(0.68, "rgba(244,105,188,0.05)");
      nebula.addColorStop(1, "transparent");
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, w, h);

      // Hyperspace Starfield
      const streak = st.warpAmount * 34;
      for (const s of stars) {
        if (!stop) {
          s.z -= dt * (45 + st.warpAmount * 1450);
          if (s.z < 50) {
            s.z = 1480;
            s.x = (Math.random() - 0.5) * 1800;
            s.y = (Math.random() - 0.5) * 1200;
          }
        }
        const k = 420 / s.z;
        const sx = w * 0.5 + s.x * k;
        const sy = h * 0.5 + s.y * k;
        if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) continue;
        const alpha = Math.min(1, (1 - s.z / 1500) * 1.15);
        ctx.globalAlpha = alpha;
        if (streak > 1.5) {
          const kPrev = 420 / (s.z + streak * 3.8);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(0.8, s.size * k * 1.2);
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + s.x * kPrev, h * 0.5 + s.y * kPrev);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.5, s.size * k * 1.1), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Subtle 3D orbital rings
      for (const ringR of [170, 245, 315, 390]) {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const p = project(
            Math.cos(a) * ringR,
            Math.sin(a) * ringR * 0.12,
            Math.sin(a) * ringR,
            st.yaw,
            st.pitch,
            st.zoom,
          );
          if (!p) continue;
          if (!started) {
            ctx.moveTo(p.sx, p.sy);
            started = true;
          } else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle =
          ringR === 170
            ? "rgba(87,247,221,0.16)"
            : "rgba(186,204,255,0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Compute 3D node positions
      const map = {};
      const items = NODES.map((n) => {
        const a = n.angle + t * n.speed;
        const x = Math.cos(a) * n.radius;
        const z = Math.sin(a) * n.radius;
        const y = Math.sin(a) * n.radius * n.tilt;
        const p = project(x, y, z, st.yaw, st.pitch, st.zoom);
        const item = { node: n, p };
        map[n.id] = item;
        return item;
      }).filter((x) => x.p);

      // Draw luminous integration beams between connected nodes
      for (const [fromId, toId] of EDGES) {
        const A = map[fromId],
          B = map[toId];
        if (!A?.p || !B?.p) continue;
        const hi = st.selectedId === fromId || st.selectedId === toId;
        const grad = ctx.createLinearGradient(A.p.sx, A.p.sy, B.p.sx, B.p.sy);
        grad.addColorStop(0, A.node.color);
        grad.addColorStop(1, B.node.color);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = hi ? 0.62 : 0.16;
        ctx.lineWidth = hi ? 1.8 : 0.9;
        ctx.beginPath();
        ctx.moveTo(A.p.sx, A.p.sy);
        ctx.lineTo(B.p.sx, B.p.sy);
        ctx.stroke();

        // Traveling pulse packet along highlighted edges
        if (hi && !stop) {
          const u = (t * 0.55) % 1;
          const px = A.p.sx + (B.p.sx - A.p.sx) * u;
          const py = A.p.sy + (B.p.sy - A.p.sy) * u;
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Sort back-to-front by depth and draw glowing planet spheres
      items.sort((a, b) => b.p.depth - a.p.depth);
      st.projected = items;

      for (const { node, p } of items) {
        const r = Math.max(6, node.size * p.scale);
        const isSel = node.id === st.selectedId;

        const halo = ctx.createRadialGradient(p.sx, p.sy, r * 0.2, p.sx, p.sy, r * (isSel ? 4.2 : 2.9));
        halo.addColorStop(0, node.glow);
        halo.addColorStop(0.35, "rgba(87,247,221,0.16)");
        halo.addColorStop(1, "transparent");
        ctx.globalAlpha = isSel ? 0.78 : 0.45;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * (isSel ? 4.2 : 2.9), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        const sphere = ctx.createRadialGradient(
          p.sx - r * 0.3,
          p.sy - r * 0.3,
          r * 0.1,
          p.sx,
          p.sy,
          r,
        );
        sphere.addColorStop(0, "#ffffff");
        sphere.addColorStop(0.35, node.color);
        sphere.addColorStop(1, "#0b0d17");
        ctx.fillStyle = sphere;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (isSel) {
          ctx.strokeStyle = "#fff2da";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r + 6, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Crisp label
        ctx.font = `${isSel ? "700" : "600"} ${Math.max(11, Math.min(15, 12.5 * p.scale))}px DM, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = isSel ? "#fff2da" : "rgba(232,236,250,0.86)";
        ctx.fillText(node.label, p.sx, p.sy + r + 16);
      }

      raf = requestAnimationFrame(render);
    }

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
    };
  }, [stop]);

  function onPointerDown(e) {
    const st = stateRef.current;
    st.dragging = true;
    st.moved = false;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    setTour(false);
  }
  function onPointerMove(e) {
    const st = stateRef.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    if (Math.hypot(dx, dy) > 4) st.moved = true;
    st.targetYaw += dx * 0.006;
    st.targetPitch = Math.max(-0.9, Math.min(1.05, st.targetPitch + dy * 0.005));
    st.lastX = e.clientX;
    st.lastY = e.clientY;
  }
  function onPointerUp(e) {
    const st = stateRef.current;
    const wasClick = !st.moved;
    st.dragging = false;
    if (!wasClick) return;
    const box = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    // Pick nearest projected node within hit radius
    let best = null,
      bestDist = Infinity;
    for (const item of st.projected) {
      const hit = Math.max(32, item.node.size * item.p.scale + 14);
      const d = Math.hypot(x - item.p.sx, y - item.p.sy);
      if (d < hit && d < bestDist) {
        best = item.node;
        bestDist = d;
      }
    }
    if (best) {
      setSelected(best);
      playChime(520, 0.2);
    }
  }
  function onWheel(e) {
    const st = stateRef.current;
    st.targetZoom = Math.max(0.68, Math.min(1.55, st.targetZoom - e.deltaY * 0.0007));
  }

  return (
    <div className="universe-shell">
      <canvas
        ref={canvasRef}
        className="universe-canvas"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          stateRef.current.dragging = false;
        }}
        onWheel={onWheel}
        aria-label="Interactive 3D Salesforce Galaxy. Drag to rotate, click any planet to inspect, or hold Space for hyperspace warp."
      />

      <div className="universe-hud-top">
        <a href="#home" className="chip hud-glass">
          <ArrowLeft /> Exit Galaxy
        </a>
        <div className="hud-title">
          <small>
            <Compass /> Interactive 3D Experience
          </small>
          <h1>Beyond Code Galaxy</h1>
        </div>
        <div className="hud-controls">
          <button
            className={"chip hud-glass" + (tour ? " active" : "")}
            onClick={() => {
              setTour((v) => !v);
              playChime(440, 0.18);
            }}
          >
            {tour ? <Pause /> : <Play />}
            {tour ? "Stop Tour" : "Guided Tour"}
          </button>
          <button
            className={"btn-primary warp-btn" + (warp ? " engaging" : "")}
            onPointerDown={() => {
              setWarp(true);
              playPortalSweep();
            }}
            onPointerUp={() => setWarp(false)}
            onPointerLeave={() => setWarp(false)}
            aria-pressed={warp}
          >
            <Zap /> {warp ? "Warping…" : "Hold to Warp"}
          </button>
        </div>
      </div>

      {selected && (
        <aside className="universe-card" aria-live="polite">
          <div className="u-card-head">
            <span style={{ color: selected.color }}>
              <Sparkles /> {selected.kind}
            </span>
            <button
              aria-label="Hide details"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>
          </div>
          <h2>{selected.name || selected.label}</h2>
          <small className="u-meta">{selected.meta}</small>
          <p>{selected.desc}</p>
          <div className="cta-row">
            <a
              href={selected.href}
              className="btn-primary"
              onClick={() => playPortalSweep()}
            >
              {selected.cta} <ArrowUpRight />
            </a>
          </div>
        </aside>
      )}

      <div className="universe-hint">
        Drag to orbit · Scroll to zoom · Click any planet · Hold <kbd>Space</kbd>{" "}
        for Hyperspace Warp
      </div>
    </div>
  );
}
