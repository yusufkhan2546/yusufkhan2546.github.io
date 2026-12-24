import { useState, useEffect, useMemo } from "react";
import {
  Gauge,
  Database,
  GitBranch,
  Bot,
  Network,
  Layers,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Send,
  ShieldCheck,
  ArrowUpDown,
  Clock,
} from "lucide-react";

const TABS = [
  { id: "governor", label: "Governor Limits", Icon: Gauge },
  { id: "soql", label: "SOQL Playground", Icon: Database },
  { id: "flow", label: "Flow Builder", Icon: GitBranch },
  { id: "agentforce", label: "Agentforce", Icon: Bot },
  { id: "integration", label: "Integrations", Icon: Network },
  { id: "lwc", label: "LWC Gallery", Icon: Layers },
];

/* ---------------- 1. Apex Governor Limit Simulator ---------------- */
function GovernorTab() {
  const [records, setRecords] = useState(120);
  const [mode, setMode] = useState("compare");
  const naive = {
    soql: records,
    dml: records,
    cpu: Math.min(18000, Math.round(records * 52 + 120)),
    heap: Math.min(9.6, Number((0.4 + records * 0.032).toFixed(2))),
  };
  const bulk = {
    soql: 2,
    dml: 1,
    cpu: Math.round(140 + records * 2.4),
    heap: Number((0.38 + records * 0.008).toFixed(2)),
  };
  const limits = [
    { key: "soql", label: "SOQL Queries", max: 100, unit: "" },
    { key: "dml", label: "DML Statements", max: 150, unit: "" },
    { key: "cpu", label: "CPU Time", max: 10000, unit: " ms" },
    { key: "heap", label: "Heap Size", max: 6, unit: " MB" },
  ];
  const breached =
    naive.soql > 100 || naive.dml > 150 || naive.cpu > 10000 || naive.heap > 6;

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>Apex Governor Limit Simulator</h3>
          <p>
            Adjust batch size to compare a query/DML-in-loop trigger against a
            bulkified Map + Set handler across synchronous Salesforce limits.
          </p>
        </div>
        <div className="pill-switch" role="group" aria-label="View mode">
          <button
            className={mode === "compare" ? "active" : ""}
            onClick={() => setMode("compare")}
          >
            Compare
          </button>
          <button
            className={mode === "code" ? "active" : ""}
            onClick={() => setMode("code")}
          >
            Apex Diff
          </button>
        </div>
      </div>

      <div className="lab-control-card">
        <div className="lab-control-row">
          <label htmlFor="gov-records">
            Trigger batch size · <strong>{records}</strong> records
          </label>
          <div className="chip-row">
            {[20, 100, 160, 200].map((v) => (
              <button
                key={v}
                className={records === v ? "chip active" : "chip"}
                onClick={() => setRecords(v)}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
        <input
          id="gov-records"
          type="range"
          min="1"
          max="200"
          value={records}
          onChange={(e) => setRecords(Number(e.target.value))}
        />
        <div
          className={breached ? "status-banner warn" : "status-banner ok"}
          role="status"
          aria-live="polite"
        >
          {breached ? <AlertTriangle /> : <CheckCircle2 />}
          {breached
            ? `Naive loop hits System.LimitException at ${records} records — bulkified handler stays safely inside all limits.`
            : `Both patterns pass at ${records} records, but bulkification scales safely up to 200+ records per trigger chunk.`}
        </div>
      </div>

      {mode === "compare" ? (
        <div className="gov-grid">
          {limits.map(({ key, label, max, unit }) => {
            const nPct = Math.min(100, (naive[key] / max) * 100);
            const bPct = Math.min(100, (bulk[key] / max) * 100);
            const over = naive[key] > max;
            return (
              <div className="gov-card" key={key}>
                <div className="gov-title">
                  <span>{label}</span>
                  <small>
                    Limit: {max}
                    {unit}
                  </small>
                </div>
                <div className="meter-block">
                  <div>
                    <span>Loop antipattern</span>
                    <b className={over ? "bad" : ""}>
                      {naive[key]}
                      {unit} {over ? "· FAIL" : ""}
                    </b>
                  </div>
                  <div className="meter">
                    <i
                      className={over ? "fill bad" : "fill warn"}
                      style={{ width: nPct + "%" }}
                    />
                  </div>
                </div>
                <div className="meter-block">
                  <div>
                    <span>Bulkified handler</span>
                    <b className="good">
                      {bulk[key]}
                      {unit} · SAFE
                    </b>
                  </div>
                  <div className="meter">
                    <i
                      className="fill good"
                      style={{ width: Math.max(3, bPct) + "%" }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="code-diff">
          <div className="code-box bad">
            <div className="code-head">
              <AlertTriangle /> Non-bulkified (fails &gt; 100 records)
            </div>
            <pre>{`for (Loan__c loan : Trigger.new) {
  Account a = [
    SELECT Id, Tier__c FROM Account
    WHERE Id = :loan.Account__c
  ]; // SOQL inside loop!
  loan.Risk_Tier__c = a.Tier__c;
  update a; // DML inside loop!
}`}</pre>
          </div>
          <div className="code-box good">
            <div className="code-head">
              <CheckCircle2 /> Bulkified Map/Set Pattern (2 SOQL · 1 DML)
            </div>
            <pre>{`Set<Id> acctIds = new Set<Id>();
for (Loan__c l : Trigger.new) acctIds.add(l.Account__c);

Map<Id, Account> accts = new Map<Id, Account>([
  SELECT Id, Tier__c FROM Account WHERE Id IN :acctIds
]);
for (Loan__c l : Trigger.new) {
  if (accts.containsKey(l.Account__c)) {
    l.Risk_Tier__c = accts.get(l.Account__c).Tier__c;
  }
}`}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- 2. SOQL Query Playground ---------------- */
const SAMPLE_DB = {
  Account: [
    {
      Id: "001AK000001",
      Name: "Meridian Bank",
      Industry: "Banking",
      Tier__c: "Platinum",
      AnnualRevenue: 480000000,
    },
    {
      Id: "001AK000002",
      Name: "Crestline Credit Union",
      Industry: "Banking",
      Tier__c: "Gold",
      AnnualRevenue: 92000000,
    },
    {
      Id: "001AK000003",
      Name: "Nordic Telecom",
      Industry: "Telecom",
      Tier__c: "Platinum",
      AnnualRevenue: 640000000,
    },
    {
      Id: "001AK000004",
      Name: "Vanguard Lending",
      Industry: "Financial Services",
      Tier__c: "Platinum",
      AnnualRevenue: 310000000,
    },
    {
      Id: "001AK000005",
      Name: "Harbor Retail Group",
      Industry: "Retail",
      Tier__c: "Silver",
      AnnualRevenue: 54000000,
    },
  ],
  Loan_Application__c: [
    {
      Id: "a0L00001",
      Applicant__c: "Rohan Mehta",
      Amount__c: 450000,
      Credit_Score__c: 780,
      Status__c: "Approved",
    },
    {
      Id: "a0L00002",
      Applicant__c: "Elena Cruz",
      Amount__c: 280000,
      Credit_Score__c: 715,
      Status__c: "Underwriting",
    },
    {
      Id: "a0L00003",
      Applicant__c: "David Park",
      Amount__c: 820000,
      Credit_Score__c: 640,
      Status__c: "Review",
    },
    {
      Id: "a0L00004",
      Applicant__c: "Ananya Rao",
      Amount__c: 190000,
      Credit_Score__c: 805,
      Status__c: "Approved",
    },
    {
      Id: "a0L00005",
      Applicant__c: "Samir Patel",
      Amount__c: 540000,
      Credit_Score__c: 695,
      Status__c: "Underwriting",
    },
  ],
  Case: [
    {
      Id: "5000001",
      CaseNumber: "0001042",
      Subject: "SIM Activation Delay",
      Priority: "High",
      Status: "Escalated",
    },
    {
      Id: "5000002",
      CaseNumber: "0001043",
      Subject: "KYC Verification Hold",
      Priority: "High",
      Status: "Open",
    },
    {
      Id: "5000003",
      CaseNumber: "0001044",
      Subject: "Card Limit Increase",
      Priority: "Medium",
      Status: "Closed",
    },
    {
      Id: "5000004",
      CaseNumber: "0001045",
      Subject: "MuleSoft Sync Retry",
      Priority: "Low",
      Status: "Closed",
    },
  ],
};

const SOQL_PRESETS = [
  {
    label: "Platinum Accounts",
    q: "SELECT Name, Industry, Tier__c, AnnualRevenue FROM Account WHERE Tier__c = 'Platinum' ORDER BY AnnualRevenue DESC",
  },
  {
    label: "Approved Loans",
    q: "SELECT Applicant__c, Amount__c, Credit_Score__c, Status__c FROM Loan_Application__c WHERE Status__c = 'Approved' ORDER BY Credit_Score__c DESC",
  },
  {
    label: "High-Score Loans",
    q: "SELECT Applicant__c, Amount__c, Credit_Score__c FROM Loan_Application__c WHERE Credit_Score__c >= 700 LIMIT 3",
  },
  {
    label: "High Priority Cases",
    q: "SELECT CaseNumber, Subject, Priority, Status FROM Case WHERE Priority = 'High'",
  },
];

function runSoql(raw) {
  const clean = raw.trim().replace(/;$/, "").replace(/\s+/g, " ");
  const m = clean.match(
    /^SELECT\s+(.+?)\s+FROM\s+([A-Za-z0-9_]+)(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+([A-Za-z0-9_]+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i,
  );
  if (!m) {
    return {
      error:
        "Use syntax: SELECT Field1, Field2 FROM Object [WHERE Field = 'Value'] [ORDER BY Field ASC|DESC] [LIMIT N]",
    };
  }
  const [, fieldsRaw, objRaw, whereRaw, orderFieldRaw, orderDirRaw, limitRaw] =
    m;
  const objName = Object.keys(SAMPLE_DB).find(
    (k) => k.toLowerCase() === objRaw.toLowerCase(),
  );
  if (!objName) {
    return {
      error: `Unknown sample sObject '${objRaw}'. Available: ${Object.keys(SAMPLE_DB).join(", ")}.`,
    };
  }
  const sampleRow = SAMPLE_DB[objName][0];
  const allCols = Object.keys(sampleRow);
  const fields =
    fieldsRaw.trim() === "*"
      ? allCols
      : fieldsRaw
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
  const resolvedCols = [];
  for (const f of fields) {
    const match = allCols.find((k) => k.toLowerCase() === f.toLowerCase());
    if (!match) {
      return {
        error: `Field '${f}' not found on ${objName}. Try: ${allCols.join(", ")}.`,
      };
    }
    resolvedCols.push(match);
  }
  let rows = [...SAMPLE_DB[objName]];
  if (whereRaw) {
    const wm = whereRaw.match(
      /^([A-Za-z0-9_]+)\s*(=|!=|>=|<=|>|<)\s*('([^']*)'|[\d.]+)$/,
    );
    if (!wm) {
      return {
        error:
          "Supported WHERE filter: Field = 'Text' or Field >= 700 (operators: =, !=, >, >=, <, <=).",
      };
    }
    const [, wf, op, literal, quoted] = wm;
    const col = allCols.find((k) => k.toLowerCase() === wf.toLowerCase());
    if (!col) return { error: `Unknown WHERE field '${wf}' on ${objName}.` };
    const cmp = quoted !== undefined ? quoted : Number(literal);
    rows = rows.filter((r) => {
      const val = r[col];
      if (typeof val === "number" && typeof cmp === "number") {
        if (op === "=") return val === cmp;
        if (op === "!=") return val !== cmp;
        if (op === ">") return val > cmp;
        if (op === ">=") return val >= cmp;
        if (op === "<") return val < cmp;
        if (op === "<=") return val <= cmp;
      }
      const a = String(val).toLowerCase(),
        b = String(cmp).toLowerCase();
      return op === "=" ? a === b : op === "!=" ? a !== b : false;
    });
  }
  if (orderFieldRaw) {
    const col = allCols.find(
      (k) => k.toLowerCase() === orderFieldRaw.toLowerCase(),
    );
    if (!col)
      return { error: `Unknown ORDER BY field '${orderFieldRaw}'.` };
    const dir = orderDirRaw?.toUpperCase() === "DESC" ? -1 : 1;
    rows.sort((a, b) =>
      typeof a[col] === "number"
        ? (a[col] - b[col]) * dir
        : String(a[col]).localeCompare(String(b[col])) * dir,
    );
  }
  if (limitRaw) rows = rows.slice(0, Number(limitRaw));
  return { cols: resolvedCols, rows, object: objName, ms: 4 + rows.length * 2 };
}

function SoqlTab() {
  const [query, setQuery] = useState(SOQL_PRESETS[0].q);
  const [result, setResult] = useState(() => runSoql(SOQL_PRESETS[0].q));

  function execute(nextQ = query) {
    setQuery(nextQ);
    setResult(runSoql(nextQ));
  }

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>SOQL Query Playground</h3>
          <p>
            Run live queries against sample demo data (<code>Account</code>,{" "}
            <code>Loan_Application__c</code>, <code>Case</code>). No real client
            records are used.
          </p>
        </div>
        <span className="meta-badge">Sample Demo Org</span>
      </div>

      <div className="chip-row">
        {SOQL_PRESETS.map((p) => (
          <button
            key={p.label}
            className={query === p.q ? "chip active" : "chip"}
            onClick={() => execute(p.q)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="soql-editor">
        <textarea
          aria-label="SOQL query editor"
          rows={3}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          spellCheck={false}
        />
        <button className="btn-primary" onClick={() => execute()}>
          <Play /> Run Query
        </button>
      </div>

      {result.error ? (
        <div className="status-banner warn" role="alert">
          <AlertTriangle /> {result.error}
        </div>
      ) : (
        <div className="soql-results">
          <div className="soql-meta">
            <span>
              <strong>{result.rows.length}</strong> rows from{" "}
              <code>{result.object}</code>
            </span>
            <span>Simulated latency: {result.ms} ms</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {result.cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.length ? (
                  result.rows.map((r, i) => (
                    <tr key={r.Id || i}>
                      {result.cols.map((c) => (
                        <td key={c}>
                          {c === "AnnualRevenue" || c === "Amount__c"
                            ? "$" + Number(r[c]).toLocaleString()
                            : String(r[c])}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={result.cols.length}>
                      No records matched your WHERE filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- 3. Interactive Flow Builder Demo ---------------- */
function FlowTab() {
  const [score, setScore] = useState(745);
  const [amount, setAmount] = useState(320000);
  const [dti, setDti] = useState(31);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);

  const outcome = useMemo(() => {
    if (score >= 720 && dti <= 36 && amount <= 600000) return "auto_approve";
    if (score >= 650 && dti <= 43) return "manual_review";
    return "escalate";
  }, [score, amount, dti]);

  const nodes = [
    {
      id: "trigger",
      title: "Record-Triggered",
      sub: "Loan_Application__c Created",
      detail: `Captured Amount $${amount.toLocaleString()} · Score ${score}`,
    },
    {
      id: "callout",
      title: "MuleSoft Credit Check",
      sub: "External Service Action",
      detail: `Bureau score verified (${score}) · DTI ${dti}%`,
    },
    {
      id: "decision",
      title: "Risk Decision Split",
      sub: "Score ≥ 720 & DTI ≤ 36%",
      detail:
        outcome === "auto_approve"
          ? "Matched: Fast-Track Approval"
          : outcome === "manual_review"
            ? "Matched: Underwriter Queue"
            : "Matched: High-Risk Decline/Hold",
    },
    {
      id: "action",
      title:
        outcome === "auto_approve"
          ? "Approve & Generate DocuSign"
          : outcome === "manual_review"
            ? "Assign Underwriting Task"
            : "Publish Risk Platform Event",
      sub:
        outcome === "auto_approve"
          ? "Status → Approved"
          : outcome === "manual_review"
            ? "SLA: 4 hours"
            : "Alert: Compliance Review",
      detail:
        outcome === "auto_approve"
          ? "Envelope queued via DocuSign integration."
          : outcome === "manual_review"
            ? "Task created for Senior Credit Analyst."
            : "Event emitted to Fraud & Risk channel.",
    },
  ];

  useEffect(() => {
    if (!running) return;
    if (step >= nodes.length - 1) {
      setRunning(false);
      return;
    }
    const id = setTimeout(() => setStep((s) => s + 1), 620);
    return () => clearTimeout(id);
  }, [running, step, nodes.length]);

  function startRun() {
    setStep(0);
    setRunning(true);
  }

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>Interactive Flow Builder Demo</h3>
          <p>
            Configure loan parameters and simulate execution across a
            record-triggered Financial Services Cloud approval flow.
          </p>
        </div>
        <button className="btn-primary" onClick={startRun} disabled={running}>
          <Play /> {running ? "Executing…" : "Run Flow"}
        </button>
      </div>

      <div className="flow-sliders">
        <label>
          Credit Score · <strong>{score}</strong>
          <input
            type="range"
            min="560"
            max="840"
            value={score}
            onChange={(e) => {
              setScore(Number(e.target.value));
              setStep(-1);
            }}
          />
        </label>
        <label>
          Loan Amount · <strong>${amount.toLocaleString()}</strong>
          <input
            type="range"
            min="50000"
            max="900000"
            step="10000"
            value={amount}
            onChange={(e) => {
              setAmount(Number(e.target.value));
              setStep(-1);
            }}
          />
        </label>
        <label>
          Debt-to-Income · <strong>{dti}%</strong>
          <input
            type="range"
            min="10"
            max="55"
            value={dti}
            onChange={(e) => {
              setDti(Number(e.target.value));
              setStep(-1);
            }}
          />
        </label>
      </div>

      <div className="flow-track" aria-live="polite">
        {nodes.map((n, i) => {
          const active = i === step;
          const done = step > i;
          return (
            <div className="flow-step-wrap" key={n.id}>
              <div
                className={
                  "flow-node" +
                  (active ? " active" : "") +
                  (done ? " done" : "") +
                  (i === 3 && step >= 3
                    ? outcome === "auto_approve"
                      ? " path-ok"
                      : outcome === "manual_review"
                        ? " path-mid"
                        : " path-warn"
                    : "")
                }
              >
                <small>0{i + 1}</small>
                <strong>{n.title}</strong>
                <span>{n.sub}</span>
              </div>
              {i < nodes.length - 1 && (
                <div className={"flow-wire" + (done ? " lit" : "")} />
              )}
            </div>
          );
        })}
      </div>

      <div className="flow-debug">
        <div className="flow-debug-head">
          <span>Execution Debug Log</span>
          {step >= 0 && (
            <button onClick={() => setStep(-1)}>
              <RotateCcw /> Reset
            </button>
          )}
        </div>
        {step < 0 ? (
          <p className="muted">
            Click <strong>Run Flow</strong> to trace each element and decision
            branch.
          </p>
        ) : (
          <ol>
            {nodes.slice(0, step + 1).map((n, i) => (
              <li key={n.id}>
                <code>[STEP {i + 1}]</code> <b>{n.title}:</b> {n.detail}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

/* ---------------- 4. Agentforce Conversation Simulator ---------------- */
const AGENT_SCENARIOS = [
  {
    prompt: "Check status of loan #LA-8841",
    topic: "Loan_Servicing_Topic",
    action: "Invocable Apex: GetLoanStatusAction",
    guardrail: "PII masked · Verified session token",
    reply:
      "Loan #LA-8841 is in Final Underwriting. Automated credit & KYC checks passed on Dec 23. Estimated decision window: within 14 minutes of document sign-off.",
  },
  {
    prompt: "Can I pre-qualify for a $350K mortgage?",
    topic: "Origination_Advisory_Topic",
    action: "Flow Action: PreQualify_Borrower_Flow",
    guardrail: "No binding credit pull · Compliance disclaimer added",
    reply:
      "Based on sample criteria, a borrower with 720+ credit score and DTI ≤ 36% qualifies for fast-track review. Would you like to launch the OmniStudio application guide?",
  },
  {
    prompt: "Dispute a duplicate card charge",
    topic: "Card_Disputes_Topic",
    action: "Data Cloud Lookup + Create Case API",
    guardrail: "Zero-trust amount validation · Escalation rule checked",
    reply:
      "I’ve prepared a Case draft for the duplicate merchant charge and attached the transaction timeline. Confirm to submit and receive provisional credit status.",
  },
  {
    prompt: "Speak to a specialist right now",
    topic: "Escalation_Handoff_Topic",
    action: "Omni-Channel Route → FSC_Senior_Queue",
    guardrail: "Full transcript context passed",
    reply:
      "Routing your verified session to a Financial Services specialist. Current queue wait time is under 2 minutes with full conversation summary attached.",
  },
];

function AgentforceTab() {
  const [selected, setSelected] = useState(AGENT_SCENARIOS[0]);
  const [history, setHistory] = useState([AGENT_SCENARIOS[0]]);

  function ask(sc) {
    setSelected(sc);
    setHistory((h) => (h.some((x) => x.prompt === sc.prompt) ? h : [...h, sc]));
  }

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>Agentforce Conversation Simulator</h3>
          <p>
            Simulated copilot trace showing how topics, Apex/Flow actions, and
            Einstein Trust Layer guardrails ground every reply.
          </p>
        </div>
        <span className="meta-badge">Interactive Simulation</span>
      </div>

      <div className="agent-grid">
        <div className="agent-chat">
          <div className="agent-log">
            {history.map((m) => (
              <div key={m.prompt} className="agent-turn">
                <div className="bubble user">{m.prompt}</div>
                <div className="bubble bot">{m.reply}</div>
              </div>
            ))}
          </div>
          <div className="chip-row">
            {AGENT_SCENARIOS.map((sc) => (
              <button
                key={sc.prompt}
                className={selected.prompt === sc.prompt ? "chip active" : "chip"}
                onClick={() => ask(sc)}
              >
                <Send /> {sc.prompt}
              </button>
            ))}
          </div>
        </div>

        <aside className="agent-trace">
          <h4>
            <ShieldCheck /> Reasoning & Trust Trace
          </h4>
          <dl>
            <dt>Matched Topic</dt>
            <dd>
              <code>{selected.topic}</code>
            </dd>
            <dt>Executed Action</dt>
            <dd>{selected.action}</dd>
            <dt>Trust Layer Guardrail</dt>
            <dd>{selected.guardrail}</dd>
            <dt>Grounding Source</dt>
            <dd>Sample FSC Knowledge + Verified Record Context</dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- 5. Integration Architecture Visualizer ---------------- */
const INT_PATTERNS = {
  sync: {
    title: "Request-Reply (MuleSoft REST)",
    nodes: ["Experience Cloud", "MuleSoft API", "Credit Bureau"],
    latency: "~280–600 ms",
    retry: "Circuit breaker + exponential backoff",
    auth: "OAuth 2.0 JWT Bearer + Named Credentials",
    useCase: "Real-time KYC & instant loan decision checks.",
  },
  event: {
    title: "Event-Driven (Platform Events / CDC)",
    nodes: ["Salesforce Trigger", "Event Bus", "Carrier / ERP"],
    latency: "Async (< 2 sec)",
    retry: "Replay ID checkpointing (72h window)",
    auth: "Mutual TLS + Pub/Sub gRPC API",
    useCase: "SIM provisioning & multi-system order sync.",
  },
  bulk: {
    title: "Bulk API 2.0 (High-Volume ETL)",
    nodes: ["Legacy DB Export", "Bulk API 2.0", "Data Cloud"],
    latency: "Minutes (millions of rows)",
    retry: "Batch-level error CSV & idempotent upsert",
    auth: "Connected App + External ID keys",
    useCase: "Migrating 2M+ legacy telecom customer records.",
  },
};

function IntegrationTab() {
  const [pattern, setPattern] = useState("sync");
  const p = INT_PATTERNS[pattern];

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>Integration Architecture Visualizer</h3>
          <p>
            Compare enterprise Salesforce integration patterns used across
            banking, lending, and telecom builds.
          </p>
        </div>
        <div className="pill-switch">
          {Object.entries(INT_PATTERNS).map(([k, v]) => (
            <button
              key={k}
              className={pattern === k ? "active" : ""}
              onClick={() => setPattern(k)}
            >
              {k === "sync" ? "REST Sync" : k === "event" ? "Events" : "Bulk"}
            </button>
          ))}
        </div>
      </div>

      <div className="int-stage">
        <h4>{p.title}</h4>
        <div className="int-nodes">
          {p.nodes.map((label, i) => (
            <div className="int-wrap" key={label}>
              <div className="int-box">{label}</div>
              {i < p.nodes.length - 1 && (
                <div className="int-arrow" aria-hidden="true">
                  <span className="packet" />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="int-specs">
          <div>
            <small>Latency Profile</small>
            <strong>{p.latency}</strong>
          </div>
          <div>
            <small>Security</small>
            <strong>{p.auth}</strong>
          </div>
          <div>
            <small>Resilience</small>
            <strong>{p.retry}</strong>
          </div>
          <div>
            <small>Best Fit</small>
            <strong>{p.useCase}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 6. Live LWC Mini-Gallery ---------------- */
function LwcTab() {
  const [risk, setRisk] = useState("Low");
  const [sortAsc, setSortAsc] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [slaMin, setSlaMin] = useState(14);

  const items = [
    { name: "Meridian Bank", amount: 450, tier: "Platinum" },
    { name: "Nordic Telecom", amount: 310, tier: "Gold" },
    { name: "Vanguard Lending", amount: 680, tier: "Platinum" },
  ].sort((a, b) => (sortAsc ? a.amount - b.amount : b.amount - a.amount));

  return (
    <div className="lab-panel">
      <div className="lab-head">
        <div>
          <h3>Live LWC Component Gallery</h3>
          <p>
            Interactive UI patterns inspired by custom Lightning Web Components
            built with SLDS accessibility and reactive wire state.
          </p>
        </div>
        <button
          className="chip"
          onClick={() => setShowCode((s) => !s)}
        >
          <Code2 /> {showCode ? "Show Preview" : "View LWC Code"}
        </button>
      </div>

      {showCode ? (
        <div className="code-box good">
          <div className="code-head">
            <Code2 /> riskBadgeCard.js (simplified LWC example)
          </div>
          <pre>{`import { LightningElement, api } from 'lwc';
export default class RiskBadgeCard extends LightningElement {
  @api riskLevel = 'Low';
  get badgeClass() {
    return \`risk-pill risk-\${this.riskLevel.toLowerCase()}\`;
  }
  handleSelect(event) {
    this.dispatchEvent(new CustomEvent('riskchange', {
      detail: event.target.dataset.level
    }));
  }
}`}</pre>
        </div>
      ) : (
        <div className="lwc-grid">
          <div className="lwc-card">
            <small>c-risk-tier-switcher</small>
            <h4>Loan Risk Profile</h4>
            <div className="chip-row">
              {["Low", "Medium", "High"].map((lvl) => (
                <button
                  key={lvl}
                  className={
                    "chip " + (risk === lvl ? `active risk-${lvl.toLowerCase()}` : "")
                  }
                  onClick={() => setRisk(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <p className="lwc-note">
              Active rule:{" "}
              <strong>
                {risk === "Low"
                  ? "Auto-approve eligible"
                  : risk === "Medium"
                    ? "Secondary credit review"
                    : "Escalate to Risk Officer"}
              </strong>
            </p>
          </div>

          <div className="lwc-card">
            <small>c-sla-timer-tile</small>
            <h4>
              <Clock /> Avg Decision SLA
            </h4>
            <div className="lwc-kpi">{slaMin} min</div>
            <input
              type="range"
              min="5"
              max="60"
              value={slaMin}
              onChange={(e) => setSlaMin(Number(e.target.value))}
            />
            <span className={slaMin <= 20 ? "lwc-pill ok" : "lwc-pill warn"}>
              {slaMin <= 20 ? "Meeting Target SLA" : "Needs Escalation"}
            </span>
          </div>

          <div className="lwc-card lwc-wide">
            <div className="lwc-table-head">
              <div>
                <small>c-portfolio-datatable</small>
                <h4>Priority Queue</h4>
              </div>
              <button className="chip" onClick={() => setSortAsc((s) => !s)}>
                <ArrowUpDown /> Sort Amount ({sortAsc ? "Asc" : "Desc"})
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Account</th>
                    <th>Tier</th>
                    <th>Exposure ($K)</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((r) => (
                    <tr key={r.name}>
                      <td>{r.name}</td>
                      <td>{r.tier}</td>
                      <td>${r.amount}K</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Lab({ subroute }) {
  const validTab = (k) => (TABS.some((t) => t.id === k) ? k : "governor");
  const [tab, setTab] = useState(() => validTab(subroute));
  useEffect(() => {
    if (subroute) setTab(validTab(subroute));
  }, [subroute]);
  function pickTab(id) {
    setTab(id);
    if (location.hash.startsWith("#lab")) location.hash = "lab/" + id;
  }
  return (
    <section className="addon-section">
      <p className="section-intro">
        Hands-on interactive demos of Salesforce engineering concepts Yusuf
        architects every day — running 100% locally in your browser with sample
        data.
      </p>
      <div className="tab-bar" role="tablist" aria-label="Salesforce Playground">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "tab active" : "tab"}
            onClick={() => pickTab(id)}
          >
            <Icon /> {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="rise" key={tab}>
        {tab === "governor" && <GovernorTab />}
        {tab === "soql" && <SoqlTab />}
        {tab === "flow" && <FlowTab />}
        {tab === "agentforce" && <AgentforceTab />}
        {tab === "integration" && <IntegrationTab />}
        {tab === "lwc" && <LwcTab />}
      </div>
    </section>
  );
}
