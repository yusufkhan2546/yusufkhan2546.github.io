import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Landmark,
  Files,
  Store,
  Sparkles,
  CalendarDays,
  Cpu,
  Shield,
  Users,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { projects } from "../concepts/data.json";
import { useAssistant } from "./assistant";
import { tiltHandlers, resetTilt } from "./cosmos";

const illustrations = [Landmark, Files, Store];

const ARCHITECTURES = {
  "banking-portal": {
    summary:
      "Public applicant traffic flows through Experience Cloud into guided OmniStudio workflows, orchestrated synchronously via MuleSoft for real-time KYC and credit checks.",
    nodes: [
      {
        id: "ui",
        title: "Experience Cloud + LWC",
        layer: "Presentation",
        tech: "OmniScript · Custom LWCs",
        desc: "Responsive public loan portal guiding applicants through multi-step onboarding with live inline validation.",
      },
      {
        id: "api",
        title: "MuleSoft API Layer",
        layer: "Integration",
        tech: "OAuth 2.0 · REST APIs",
        desc: "Secures real-time calls to third-party credit bureaus and background verification providers.",
      },
      {
        id: "core",
        title: "FSC Verification Engine",
        layer: "Core Cloud",
        tech: "Financial Services Cloud",
        desc: "Aggregates a 360-degree applicant view and automates decisioning rules to cut manual backlog by 60%.",
      },
      {
        id: "data",
        title: "Legacy & Bureau Systems",
        layer: "External",
        tech: "Credit Bureaus · Core DB",
        desc: "Provides authoritative history, identity checks, and risk scores in real time.",
      },
    ],
    highlights: [
      "Guided public onboarding replaced disconnected manual pathways",
      "Real-time background verification with OAuth 2.0 security boundaries",
      "Average application-to-decision compressed to 14 minutes",
    ],
  },
  "loan-origination": {
    summary:
      "Enterprise FSC origination pipeline backed by a modular Apex validation engine, automated risk scoring, multi-tier approval routing, and DocuSign execution.",
    nodes: [
      {
        id: "intake",
        title: "OmniStudio Intake",
        layer: "Presentation",
        tech: "OmniStudio · FSC",
        desc: "Captures structured commercial and retail loan applications with dynamic conditional sections.",
      },
      {
        id: "apex",
        title: "Apex Validation Engine",
        layer: "Business Logic",
        tech: "Bulkified Trigger Framework",
        desc: "Runs deep data validation, automated risk profiling, and multi-tier approval routing under strict governor limits.",
      },
      {
        id: "int",
        title: "MuleSoft + DocuSign",
        layer: "Integration",
        tech: "MuleSoft · DocuSign",
        desc: "Orchestrates document generation, e-signature tracking, and secure handoffs to downstream funding.",
      },
      {
        id: "audit",
        title: "Risk & Audit Governance",
        layer: "Compliance",
        tech: "FSC · Approval Rules",
        desc: "Enforces auditability and helps minimize default loan risk down to 0.05%.",
      },
    ],
    highlights: [
      "Replaced fragmented validation scripts with one unified Apex framework",
      "Multi-tier risk routing accelerated time-to-decision by 78%",
      "Safely processed $4.2B+ in total loan volume",
    ],
  },
  "retail-store": {
    summary:
      "Tablet-native Communications Cloud retail experience uniting Data Cloud customer profiles, Order Management orchestration, and MuleSoft carrier network provisioning.",
    nodes: [
      {
        id: "tablet",
        title: "Retail Tablet App",
        layer: "Presentation",
        tech: "Communications Cloud · Service Cloud",
        desc: "Equips store associates with a single-screen 360 customer workspace during live consultations.",
      },
      {
        id: "data",
        title: "Data Cloud 360",
        layer: "Data Layer",
        tech: "Data Cloud Profiles",
        desc: "Unifies historical orders, service tickets, and active contracts across 2M+ migrated legacy records.",
      },
      {
        id: "om",
        title: "OM Order Management",
        layer: "Orchestration",
        tech: "OM Fulfillment Flows",
        desc: "Coordinates instant SIM activation, line ordering, and contract modification steps.",
      },
      {
        id: "carrier",
        title: "MuleSoft Carrier Sync",
        layer: "External",
        tech: "MuleSoft APIs",
        desc: "Updates legacy carrier network systems in 3.2 seconds end-to-end.",
      },
    ],
    highlights: [
      "Unified 360 view raised first-contact resolution to 94%",
      "Instant SIM and network provisioning in 3.2 seconds",
      "Migrated 2M+ legacy telecom records cleanly to production",
    ],
  },
};

function AnimatedMetric({ value }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (document.documentElement.classList.contains("still")) {
      setDisplay(value);
      return;
    }
    const match = value.match(/^([^0-9]*)([\d.,]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr.replace(/,/g, ""));
    if (!Number.isFinite(target)) {
      setDisplay(value);
      return;
    }
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    let raf, start;
    const dur = 680;
    const tick = (now) => {
      start ??= now;
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - (1 - p) ** 3;
      const cur = (target * ease).toFixed(decimals);
      setDisplay(`${prefix}${cur}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <strong>{display}</strong>;
}

export function Projects({ subroute }) {
  const assistant = useAssistant();
  const initialIndex = projects.findIndex((x) => x.id === subroute);
  const [selected, setSelected] = useState(initialIndex);
  const [tab, setTab] = useState("overview");
  const [nodeIdx, setNodeIdx] = useState(0);

  useEffect(() => {
    setSelected(projects.findIndex((x) => x.id === subroute));
    setTab("overview");
    setNodeIdx(0);
  }, [subroute]);

  function openCase(idx) {
    setSelected(idx);
    location.hash = "projects/" + projects[idx].id;
  }

  function backToAll() {
    setSelected(-1);
    location.hash = "projects";
  }

  const p = projects[selected];
  if (p) {
    const arch = ARCHITECTURES[p.id];
    const activeNode = arch.nodes[nodeIdx] || arch.nodes[0];
    return (
      <div className="detail case-study rise">
        <button className="back" onClick={backToAll}>
          <ArrowLeft /> All projects
        </button>

        <div className="case-hero">
          <small className="case-client">{p.client}</small>
          <h2>{p.title}</h2>
          <div className="case-meta">
            <span>
              <Shield /> {p.role}
            </span>
            <span>
              <Clock /> {p.duration}
            </span>
            <span>
              <Users /> Team of {p.team}
            </span>
          </div>
        </div>

        <div className="results metric-cards">
          {p.impact.map((x) => (
            <div className="metric-card" key={x.label}>
              <AnimatedMetric value={x.metric} />
              <span>{x.label}</span>
            </div>
          ))}
        </div>

        <div className="tab-bar" role="tablist" aria-label="Case study sections">
          {[
            ["overview", "Challenge & Solution"],
            ["architecture", "Interactive Architecture"],
            ["stack", "Implementation Stack"],
          ].map(([id, label]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? "tab active" : "tab"}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="case-panel rise">
            <div className="two-col">
              <div className="info-card">
                <small>Business Challenge</small>
                <p>{p.challenge}</p>
              </div>
              <div className="info-card">
                <small>Solution Delivered</small>
                <p>{p.solution}</p>
              </div>
            </div>
            <div className="info-card">
              <small>Key Outcomes</small>
              <ul className="check-list">
                {arch.highlights.map((h) => (
                  <li key={h}>
                    <CheckCircle2 /> {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === "architecture" && (
          <div className="case-panel rise">
            <p className="muted">{arch.summary}</p>
            <div className="arch-diagram" role="list">
              {arch.nodes.map((n, i) => (
                <div className="arch-step" key={n.id} role="listitem">
                  <button
                    className={nodeIdx === i ? "arch-node active" : "arch-node"}
                    onClick={() => setNodeIdx(i)}
                  >
                    <small>{n.layer}</small>
                    <strong>{n.title}</strong>
                    <span>{n.tech}</span>
                  </button>
                  {i < arch.nodes.length - 1 && (
                    <div className="int-arrow" aria-hidden="true">
                      <span className="packet" />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="info-card arch-inspector" aria-live="polite">
              <small>
                <Cpu /> {activeNode.layer} · {activeNode.tech}
              </small>
              <h3>{activeNode.title}</h3>
              <p>{activeNode.desc}</p>
            </div>
          </div>
        )}

        {tab === "stack" && (
          <div className="case-panel rise">
            <div className="tags big-tags">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <p className="muted">
              Role: <strong>{p.role}</strong> working across a {p.team}-person
              delivery team over {p.duration}.
            </p>
          </div>
        )}

        <div className="cta-row">
          <button
            className="btn-primary"
            onClick={() => assistant?.start("schedule")}
          >
            <CalendarDays /> Discuss a similar build
          </button>
          <button
            className="chip"
            onClick={() =>
              assistant?.askPrompt(
                `Tell me more about Yusuf's ${p.title} project.`,
              )
            }
          >
            <Sparkles /> Ask AI about this project
          </button>
          <a href="#lab" className="chip">
            Try the live Lab <ArrowUpRight />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="addon-section">
      <p className="section-intro">
        Enterprise Salesforce case studies with interactive architecture
        diagrams, verified outcomes, and deep-dive technical breakdowns.
      </p>
      <div className="cases">
        {projects.map((p, i) => {
          const Icon = illustrations[i];
          return (
            <button
              key={p.id}
              className="case tilt-card"
              onClick={() => openCase(i)}
              onPointerMove={tiltHandlers}
              onPointerLeave={resetTilt}
            >
              <div className="cover">
                <div className="planet" />
                <Icon />
                <small>0{i + 1}</small>
              </div>
              <div className="summary">
                <small className="case-role-tag">{p.duration} · {p.impact[0].metric}</small>
                <h2>{p.title}</h2>
                <p>{p.stack.slice(0, 3).join(" · ")}</p>
                <b>
                  Explore case study <ArrowUpRight />
                </b>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
