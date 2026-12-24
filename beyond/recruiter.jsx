import { useState, useMemo } from "react";
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Download,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import { badges, experience, projects, techGroups } from "../concepts/data.json";
import { useAssistant } from "./assistant";

const resume = "src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf";

const SKILL_LEXICON = [
  {
    label: "Apex",
    terms: ["apex", "trigger", "batch", "queueable", "soql", "sosl"],
    source: "Core Platform · K Square Group & Prodapt",
  },
  {
    label: "Lightning Web Components (LWC)",
    terms: ["lwc", "lightning web component", "aura", "javascript"],
    source: "Core Platform · JavaScript Developer I cert",
  },
  {
    label: "Salesforce Flows",
    terms: ["flow", "flows", "automation", "declarative", "record-triggered"],
    source: "Core Platform · Admin & Low-Code",
  },
  {
    label: "OmniStudio / Vlocity",
    terms: ["omnistudio", "omniscript", "flexcard", "vlocity", "dataraptor", "integration procedure"],
    source: "Certified OmniStudio Developer (2024)",
  },
  {
    label: "Financial Services Cloud (FSC)",
    terms: ["fsc", "financial services cloud", "banking", "lending", "loan", "mortgage"],
    source: "FSC Credential (2024) · Banking & Loan projects",
  },
  {
    label: "Agentforce & AI",
    terms: ["agentforce", "ai", "copilot", "prompt builder", "einstein", "llm", "agent"],
    source: "Agentforce Specialist (2025) & AI Associate (2024)",
  },
  {
    label: "Data Cloud",
    terms: ["data cloud", "cdp", "customer 360", "identity resolution"],
    source: "Data Cloud Consultant (2025) · Retail Store app",
  },
  {
    label: "Service & Sales Cloud",
    terms: ["service cloud", "sales cloud", "case management", "omni-channel"],
    source: "Service Cloud Consultant (2023)",
  },
  {
    label: "Experience Cloud",
    terms: ["experience cloud", "community", "portal", "communities"],
    source: "Banking Public Portal project",
  },
  {
    label: "Communications Cloud",
    terms: ["communications cloud", "telecom", "order management", "sim"],
    source: "Retail Store Application project",
  },
  {
    label: "MuleSoft & REST/SOAP APIs",
    terms: ["mulesoft", "rest", "soap", "api", "integration", "oauth", "webhook"],
    source: "Integrations & APIs · 3 enterprise projects",
  },
  {
    label: "Platform Events & CDC",
    terms: ["platform event", "cdc", "change data capture", "event-driven", "pub/sub"],
    source: "Integrations & APIs",
  },
  {
    label: "DevOps / CI/CD",
    terms: ["devops", "copado", "gearset", "ci/cd", "github actions", "sfdx", "deployment"],
    source: "Lifecycle & Deployment Architect (2025)",
  },
  {
    label: "Architecture & Tech Lead",
    terms: ["architect", "architecture", "technical lead", "tech lead", "sme", "code review", "agile", "scrum"],
    source: "Technical SME at K Square Group · Author of Salesforce Beyond Code",
  },
  {
    label: "Visualforce",
    terms: ["visualforce", "vf"],
    source: "Prodapt Solutions experience",
  },
];

const GAP_WATCHLIST = [
  { label: "CPQ / Revenue Cloud", terms: ["cpq", "revenue cloud", "steelbrick"] },
  { label: "Marketing Cloud / Pardot", terms: ["marketing cloud", "sfmc", "pardot", "account engagement"] },
  { label: "Commerce Cloud", terms: ["commerce cloud", "b2b commerce", "b2c commerce"] },
  { label: "Net Zero Cloud", terms: ["net zero cloud"] },
  { label: "Health Cloud", terms: ["health cloud"] },
  { label: "Field Service (FSL)", terms: ["field service", "fsl"] },
];

const SAMPLE_JDS = [
  {
    label: "FSC Tech Lead",
    text: "Seeking a Salesforce Technical Lead / Architect with deep Financial Services Cloud (FSC), Apex, LWC, OmniStudio, MuleSoft REST APIs, and Experience Cloud expertise. Must lead Agile teams, review code, handle loan origination workflows, and manage CI/CD deployments with Copado or GitHub Actions.",
  },
  {
    label: "Agentforce & Data Cloud",
    text: "Hiring an Agentforce & Data Cloud Consultant to design Copilot topics, Prompt Builder actions, Einstein AI workflows, Data Cloud identity resolution, Service Cloud automation, and Salesforce Flows. Certifications in Agentforce Specialist and Data Cloud Consultant strongly preferred.",
  },
  {
    label: "Senior SF Developer",
    text: "Senior Salesforce Developer needed with strong Apex triggers, bulkified integrations, Platform Events, CDC, Lightning Web Components, JavaScript, REST/SOAP APIs, and Lifecycle & Deployment practices. Experience in telecom or CPQ is a plus.",
  },
];

function analyzeJD(raw) {
  const text = raw.toLowerCase();
  const matched = SKILL_LEXICON.filter((s) =>
    s.terms.some((t) => text.includes(t)),
  );
  const gaps = GAP_WATCHLIST.filter((g) =>
    g.terms.some((t) => text.includes(t)),
  );
  const matchedCerts = badges.filter(([, name]) => {
    const n = name.toLowerCase();
    return (
      (text.includes("admin") && n.includes("administrator")) ||
      (text.includes("apex") && n.includes("platform developer")) ||
      (text.includes("lwc") && n.includes("javascript")) ||
      (text.includes("javascript") && n.includes("javascript")) ||
      (text.includes("service cloud") && n.includes("service cloud")) ||
      (text.includes("omnistudio") && n.includes("omnistudio")) ||
      ((text.includes("fsc") || text.includes("financial")) &&
        n.includes("financial")) ||
      (text.includes("agentforce") && n.includes("agentforce")) ||
      (text.includes("data cloud") && n.includes("data cloud")) ||
      ((text.includes("ai") || text.includes("einstein")) &&
        n.includes("ai associate")) ||
      ((text.includes("ci/cd") ||
        text.includes("devops") ||
        text.includes("deployment") ||
        text.includes("architect")) &&
        n.includes("lifecycle"))
    );
  });
  const matchedProjects = projects.filter((p) =>
    p.stack.some((st) =>
      text.includes(st.toLowerCase().split(" ")[0]),
    ),
  );
  const totalChecks = Math.max(1, matched.length + gaps.length);
  const score = Math.min(
    98,
    matched.length ? Math.round((matched.length / totalChecks) * 100) : 0,
  );
  const summary = matched.length
    ? `Yusuf Khan is a strong fit for this role (${score}% verified overlap across ${matched.length} requirement${matched.length > 1 ? "s" : ""}). He brings 12 Salesforce certifications, 294K Trailhead points, and 14 superbadges, currently serving as Salesforce Developer & Technical SME at K Square Group in Hyderabad. His verified strengths align directly with ${matched
        .slice(0, 5)
        .map((m) => m.label)
        .join(", ")}${
        matchedProjects.length
          ? `, backed by production builds including ${matchedProjects.map((p) => p.title).join(" and ")}`
          : ""
      }.${
        gaps.length
          ? ` Confirm scope for ${gaps.map((g) => g.label).join(", ")} during the interview since they are not listed in his published portfolio.`
          : ""
      }`
    : "Paste or upload a Salesforce job description to compare requirements against Yusuf’s verified skills, certifications, and project delivery history.";

  return {
    matched,
    gaps,
    matchedCerts: matchedCerts.length ? matchedCerts : badges.slice(0, 4),
    matchedProjects: matchedProjects.length ? matchedProjects : projects,
    score,
    summary,
  };
}

export function Recruiter() {
  const assistant = useAssistant();
  const [jd, setJd] = useState(SAMPLE_JDS[0].text);
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);

  const report = useMemo(() => analyzeJD(jd), [jd]);

  function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 200000) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setJd(reader.result.slice(0, 8000));
    };
    reader.readAsText(file);
  }

  function copySummary() {
    navigator.clipboard?.writeText(report.summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  const ringStyle = {
    background: `conic-gradient(var(--aqua) ${report.score * 3.6}deg, #ffffff18 0deg)`,
  };

  return (
    <section className="addon-section">
      <p className="section-intro">
        Paste or upload a job description to compare requirements directly
        against Yusuf’s verified experience, certifications, and delivered
        Salesforce projects. Analysis runs privately in your browser — nothing is
        uploaded to a server.
      </p>

      <div className="recruiter-grid">
        <div className="jd-card">
          <div className="jd-head">
            <h3>
              <FileText /> Job Description Input
            </h3>
            <label className="chip upload-chip">
              <Upload /> Upload .txt / .md
              <input
                type="file"
                accept=".txt,.md,.csv,text/plain"
                onChange={onFile}
                hidden
              />
            </label>
          </div>

          <div className="chip-row">
            {SAMPLE_JDS.map((s) => (
              <button
                key={s.label}
                className={jd === s.text ? "chip active" : "chip"}
                onClick={() => {
                  setJd(s.text);
                  setFileName("");
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <textarea
            aria-label="Paste job description"
            rows={8}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste a Salesforce job description here…"
          />
          {fileName && <small className="muted">Loaded: {fileName}</small>}

          <div className="cta-row">
            <button
              className="btn-primary"
              onClick={() => assistant?.start("schedule")}
            >
              <CalendarDays /> Schedule an Interview
            </button>
            <a className="chip" href={resume} download>
              <Download /> Download Résumé
            </a>
          </div>
        </div>

        <div className="match-card">
          <div className="score-row">
            <div className="score-ring" style={ringStyle} aria-label={`${report.score}% match`}>
              <div>
                <strong>{report.score}%</strong>
                <small>Verified Fit</small>
              </div>
            </div>
            <div>
              <h3>Tailored Summary</h3>
              <p>{report.summary}</p>
              <button className="chip" onClick={copySummary}>
                {copied ? <Check /> : <Copy />}
                {copied ? "Copied summary" : "Copy summary"}
              </button>
            </div>
          </div>

          <div className="match-block">
            <h4>
              <CheckCircle2 /> Matched Verified Skills ({report.matched.length})
            </h4>
            <div className="match-list">
              {report.matched.map((m) => (
                <div className="match-item" key={m.label}>
                  <strong>{m.label}</strong>
                  <small>{m.source}</small>
                </div>
              ))}
              {!report.matched.length && (
                <p className="muted">
                  No matching Salesforce keywords detected yet.
                </p>
              )}
            </div>
          </div>

          {report.gaps.length > 0 && (
            <div className="match-block warn-block">
              <h4>
                <AlertCircle /> To Confirm in Interview ({report.gaps.length})
              </h4>
              <div className="tags">
                {report.gaps.map((g) => (
                  <span key={g.label}>{g.label}</span>
                ))}
              </div>
            </div>
          )}

          <div className="match-block">
            <h4>
              <Sparkles /> Relevant Certifications
            </h4>
            <div className="mini-certs">
              {report.matchedCerts.slice(0, 6).map(([img, name, year]) => (
                <div className="mini-cert" key={name}>
                  <img src={img} alt="" loading="lazy" />
                  <span>
                    {name}
                    <small>{year}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="match-block">
            <h4>Relevant Case Studies</h4>
            <div className="match-projects">
              {report.matchedProjects.map((p) => (
                <a key={p.id} href={"#projects/" + p.id} className="chip">
                  {p.title} <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="info-card recruiter-snapshot">
        <small>Verified Profile Snapshot</small>
        <p>
          <strong>{experience[0].role}</strong> at{" "}
          <strong>{experience[0].company}</strong> ({experience[0].period}) ·
          Previously {experience[1].role} at {experience[1].company} ·{" "}
          {techGroups.reduce((n, g) => n + g.items.length, 0)} core skill areas ·
          12 Salesforce certifications · Author of{" "}
          <em>Salesforce Beyond Code</em>.
        </p>
      </div>
    </section>
  );
}
