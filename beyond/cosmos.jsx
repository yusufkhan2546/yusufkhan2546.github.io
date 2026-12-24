import { useEffect, useRef, useState, useMemo } from "react";
import {
  Search,
  Sparkles,
  ArrowUpRight,
  CalendarDays,
  Phone,
  Download,
  Pause,
  Play,
  Command,
  X,
} from "lucide-react";
import { projects } from "../concepts/data.json";
import { useAssistant } from "./assistant";

/* ---------------- 1. Interactive Starfield Constellation ---------------- */
export function ConstellationCanvas({ stop }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || stop) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let w = 0,
      h = 0;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const pointer = { x: -9999, y: -9999, active: false };
    const isSmall = window.innerWidth < 650;
    const count = isSmall ? 34 : 68;
    const linkDist = isSmall ? 95 : 132;
    const pointerDist = isSmall ? 120 : 185;

    const palette = ["#9ffcf0", "#b8d0ff", "#ffd9b5", "#f8b8f8"];
    const stars = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      r: 0.8 + (i % 3) * 0.55,
      color: palette[i % palette.length],
    }));

    function resize() {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.active = true;
    }
    function onLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    const host = canvas.parentElement;
    host?.addEventListener("pointermove", onMove, { passive: true });
    host?.addEventListener("pointerleave", onLeave);

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0 || s.x > 1) s.vx *= -1;
        if (s.y < 0 || s.y > 1) s.vy *= -1;
      }

      // Faint star-to-star constellation links near pointer or very close stars
      for (let i = 0; i < stars.length; i++) {
        const ax = stars[i].x * w;
        const ay = stars[i].y * h;
        const dpA = pointer.active
          ? Math.hypot(ax - pointer.x, ay - pointer.y)
          : Infinity;

        if (dpA < pointerDist) {
          const alpha = (1 - dpA / pointerDist) * 0.34;
          ctx.strokeStyle = `rgba(87, 247, 221, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < stars.length; j++) {
          const bx = stars[j].x * w;
          const by = stars[j].y * h;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < linkDist) {
            const nearCursor =
              pointer.active &&
              (dpA < pointerDist ||
                Math.hypot(bx - pointer.x, by - pointer.y) < pointerDist);
            const alpha =
              (1 - dist / linkDist) * (nearCursor ? 0.32 : 0.08);
            ctx.strokeStyle = nearCursor
              ? `rgba(116, 225, 255, ${alpha})`
              : `rgba(186, 204, 255, ${alpha})`;
            ctx.lineWidth = nearCursor ? 0.85 : 0.55;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      for (const s of stars) {
        ctx.fillStyle = s.color;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      host?.removeEventListener("pointermove", onMove);
      host?.removeEventListener("pointerleave", onLeave);
    };
  }, [stop]);

  if (stop) return null;
  return (
    <canvas
      ref={ref}
      className="constellation-canvas"
      aria-hidden="true"
    />
  );
}

/* ---------------- 2. Orbital Salesforce Cloud Map ---------------- */
const ORBIT_CLOUDS = [
  {
    id: "fsc",
    short: "FSC",
    name: "Financial Services Cloud",
    ring: 1,
    angle: 20,
    color: "#57f7dd",
    cert: "Financial Services Cloud (2024)",
    project: { title: "Loan Origination Systems", href: "#projects/loan-origination" },
    desc: "Enterprise lending workflows, automated risk profiling, and 360° banking verification engines.",
  },
  {
    id: "agentforce",
    short: "AI",
    name: "Agentforce & Einstein AI",
    ring: 1,
    angle: 140,
    color: "#ea5bfb",
    cert: "Agentforce Specialist (2025)",
    project: { title: "Agentforce Simulator", href: "#lab/agentforce" },
    desc: "Custom Copilot topics, Prompt Builder templates, invocable actions, and Trust Layer guardrails.",
  },
  {
    id: "data",
    short: "DC",
    name: "Data Cloud",
    ring: 1,
    angle: 260,
    color: "#3a81ff",
    cert: "Data Cloud Consultant (2025)",
    project: { title: "Retail Store Application", href: "#projects/retail-store" },
    desc: "Unified customer identity resolution, pipelines, and 2M+ migrated legacy records.",
  },
  {
    id: "omni",
    short: "OS",
    name: "OmniStudio",
    ring: 2,
    angle: 55,
    color: "#ffd866",
    cert: "OmniStudio Developer (2024)",
    project: { title: "Banking Public Portal", href: "#projects/banking-portal" },
    desc: "Guided OmniScripts, FlexCards, DataRaptors, and high-throughput Integration Procedures.",
  },
  {
    id: "exp",
    short: "EC",
    name: "Experience Cloud",
    ring: 2,
    angle: 150,
    color: "#3ef0b4",
    cert: "Platform Developer II (2023)",
    project: { title: "Banking Public Portal", href: "#projects/banking-portal" },
    desc: "High-security public portals pairing custom LWCs with OAuth 2.0 external verification APIs.",
  },
  {
    id: "service",
    short: "SC",
    name: "Service & Sales Cloud",
    ring: 2,
    angle: 235,
    color: "#ff9854",
    cert: "Service Cloud Consultant (2023)",
    project: { title: "Retail Store Application", href: "#projects/retail-store" },
    desc: "Case orchestration, SLAs, Omni-Channel routing, and 94% first-contact resolution setups.",
  },
  {
    id: "comm",
    short: "CC",
    name: "Communications Cloud",
    ring: 2,
    angle: 325,
    color: "#7ca2ff",
    cert: "Lifecycle & Deployment Architect (2025)",
    project: { title: "Retail Store Application", href: "#projects/retail-store" },
    desc: "Tablet-native telecom retail apps with 3.2-second Order Management & MuleSoft carrier sync.",
  },
];

export function OrbitalMap() {
  const [selected, setSelected] = useState(ORBIT_CLOUDS[0]);
  const [paused, setPaused] = useState(false);

  return (
    <div className="orbital-section">
      <div className="orbital-head">
        <div>
          <small>Interactive Ecosystem Map</small>
          <h3>Salesforce Cloud Constellation</h3>
          <p>
            Select any orbiting cloud to inspect its verified certification,
            architecture role, and live case study.
          </p>
        </div>
        <button
          className="chip"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? <Play /> : <Pause />}
          {paused ? "Resume orbit" : "Pause orbit"}
        </button>
      </div>

      <div className="orbital-grid">
        <div
          className={"orbital-stage" + (paused ? " paused" : "")}
          role="group"
          aria-label="Salesforce clouds orbiting Customer 360"
        >
          <div className="orbit-ring r1" />
          <div className="orbit-ring r2" />
          <div className="orbit-core">
            <Sparkles />
            <strong>Customer 360</strong>
            <small>Core Hub</small>
          </div>

          {ORBIT_CLOUDS.map((cloud) => {
            const active = selected.id === cloud.id;
            return (
              <div
                key={cloud.id}
                className={`orbit-arm r${cloud.ring}`}
                style={{
                  "--start": `${cloud.angle}deg`,
                  "--accent": cloud.color,
                }}
              >
                <button
                  className={"orbit-planet" + (active ? " active" : "")}
                  onClick={() => setSelected(cloud)}
                  onMouseEnter={() => setSelected(cloud)}
                  aria-label={cloud.name}
                  style={{ "--accent": cloud.color }}
                >
                  <span>{cloud.short}</span>
                </button>
              </div>
            );
          })}
        </div>

        <aside
          className="orbital-detail"
          style={{ "--accent": selected.color }}
          aria-live="polite"
        >
          <span className="orbit-pill">
            <i /> {selected.short} · Orbit Ring {selected.ring}
          </span>
          <h4>{selected.name}</h4>
          <p>{selected.desc}</p>
          <dl>
            <dt>Verified Credential</dt>
            <dd>{selected.cert}</dd>
          </dl>
          <div className="cta-row">
            <a className="btn-primary" href={selected.project.href}>
              {selected.project.title} <ArrowUpRight />
            </a>
          </div>
          <div className="orbit-chip-fallback">
            {ORBIT_CLOUDS.map((c) => (
              <button
                key={c.id}
                className={c.id === selected.id ? "chip active" : "chip"}
                onClick={() => setSelected(c)}
              >
                {c.short}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- 3. Portal Command Palette (⌘K / Ctrl+K) ---------------- */
const PALETTE_ITEMS = [
  { group: "Experience", title: "Beyond Code 3D Galaxy", sub: "Interactive 3D universe with hyperspace warp", hash: "universe" },
  { group: "Navigate", title: "Home", sub: "Beyond Code hero portal", hash: "home" },
  { group: "Navigate", title: "Projects", sub: "Interactive case studies", hash: "projects" },
  { group: "Navigate", title: "Experience", sub: "K Square Group & Prodapt timeline", hash: "experience" },
  { group: "Navigate", title: "Skills & Orbital Map", sub: "Cloud constellation + proficiency bars", hash: "skills" },
  { group: "Navigate", title: "Credentials", sub: "12 certifications · 294K Trailhead pts", hash: "credentials" },
  { group: "Navigate", title: "Services & Estimator", sub: "Daily rates & scope calculator", hash: "services" },
  { group: "Navigate", title: "Recruiter Mode", sub: "Match a job description privately", hash: "recruiter" },
  { group: "Navigate", title: "Book", sub: "Salesforce Beyond Code reader", hash: "book" },
  { group: "Navigate", title: "Connect & QR Card", sub: "vCard, live IST time & QR codes", hash: "contact" },
  ...projects.map((p) => ({
    group: "Case Studies",
    title: p.title,
    sub: `${p.duration} · ${p.impact[0].metric} ${p.impact[0].label}`,
    hash: `projects/${p.id}`,
  })),
  { group: "Salesforce Lab", title: "Governor Limits Simulator", sub: "Bulk vs loop antipatterns", hash: "lab/governor" },
  { group: "Salesforce Lab", title: "SOQL Query Playground", sub: "Live demo database runner", hash: "lab/soql" },
  { group: "Salesforce Lab", title: "Flow Builder Demo", sub: "Animated loan decision flow", hash: "lab/flow" },
  { group: "Salesforce Lab", title: "Agentforce Simulator", sub: "Topic, Action & Trust trace", hash: "lab/agentforce" },
  { group: "Salesforce Lab", title: "Integration Visualizer", sub: "REST, Events & Bulk patterns", hash: "lab/integration" },
  { group: "Salesforce Lab", title: "LWC Component Gallery", sub: "Interactive mock LWCs & code", hash: "lab/lwc" },
];

export function CommandPalette() {
  const assistant = useAssistant();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);
    addEventListener("keydown", onKey);
    addEventListener("yk:palette", onOpenEvent);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("yk:palette", onOpenEvent);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PALETTE_ITEMS;
    return PALETTE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.sub.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query]);

  function jump(hash) {
    setOpen(false);
    location.hash = hash;
  }

  if (!open) return null;
  return (
    <div
      className="palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Portal command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="palette-box">
        <div className="palette-input">
          <Search />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a portal, case study, lab, or action…"
            aria-label="Search commands"
          />
          <button
            className="palette-close"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
          >
            <X />
          </button>
        </div>

        <div className="palette-actions">
          <button
            onClick={() => {
              setOpen(false);
              assistant?.start("schedule");
            }}
          >
            <CalendarDays /> Book a meeting
          </button>
          <button
            onClick={() => {
              setOpen(false);
              assistant?.start("callback");
            }}
          >
            <Phone /> Request callback
          </button>
          <a
            href="src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf"
            download
            onClick={() => setOpen(false)}
          >
            <Download /> Résumé PDF
          </a>
        </div>

        <div className="palette-list">
          {filtered.map((item) => (
            <button
              key={item.hash}
              className="palette-item"
              onClick={() => jump(item.hash)}
            >
              <div>
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
              </div>
              <span className="palette-tag">{item.group}</span>
            </button>
          ))}
          {!filtered.length && (
            <p className="palette-empty">
              No matching portal for “{query}”. Try “SOQL”, “FSC”, or “QR”.
            </p>
          )}
        </div>

        <div className="palette-foot">
          <span>
            <Command />K to toggle · Esc to close
          </span>
          <span>Triggers section portal</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4. 3D Pointer Tilt Helper ---------------- */
export function tiltHandlers(event) {
  if (document.documentElement.classList.contains("still")) return;
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (event.clientX - r.left) / r.width;
  const py = (event.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  el.style.setProperty("--rx", `${((0.5 - py) * 7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((px - 0.5) * 9).toFixed(2)}deg`);
}

export function resetTilt(event) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}
