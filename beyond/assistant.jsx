import { useState, useRef, useEffect, createContext, useContext } from "react";
import {
  Sparkles,
  ArrowUp,
  CalendarDays,
  Phone,
  X,
  ArrowLeft,
  Check,
  RotateCcw,
  Download,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Briefcase,
  Calculator,
  FileText,
  Globe,
} from "lucide-react";
import { social, services } from "../concepts/data.json";
const Agent = createContext(null);
export function useAssistant() {
  return useContext(Agent);
}
const LANGUAGES = [
  { code: "en-US", label: "English" },
  { code: "hi-IN", label: "हिन्दी" },
  { code: "te-IN", label: "తెలుగు" },
  { code: "es-ES", label: "Español" },
  { code: "fr-FR", label: "Français" },
  { code: "ar-SA", label: "العربية" },
];
const RECOMMENDATIONS = [
  {
    goal: "Banking / Loan Portal",
    reply:
      "Recommended: Banking Public Portal (Experience Cloud, OmniStudio, MuleSoft, FSC — 99.98% verification accuracy, 14 min decision) and Loan Origination Systems ($4.2B+ processed).",
    link: "projects/banking-portal",
  },
  {
    goal: "Agentforce / AI Copilot",
    reply:
      "Recommended: Agentforce AI Development (From $170/day). Try the interactive Topic, Action & Guardrail simulator in the Lab first.",
    link: "lab/agentforce",
  },
  {
    goal: "APIs & Integrations",
    reply:
      "Recommended: Third-Party Integrations (From $150/day) backed by MuleSoft, OAuth 2.0, and Platform Events experience across all three enterprise builds.",
    link: "lab/integration",
  },
  {
    goal: "Telecom / Data Cloud",
    reply:
      "Recommended: Retail Store Application (Communications Cloud, Data Cloud, OM — 3.2 sec provisioning, 2M+ migrated records).",
    link: "projects/retail-store",
  },
];
const STARTERS = [
  { label: "Banking project", prompt: "Tell me about Yusuf's Banking Public Portal project." },
  { label: "Certifications", prompt: "What Salesforce certifications does Yusuf hold?" },
  { label: "Consulting rates", prompt: "What services and rates does Yusuf offer?" },
  { label: "Match a job description", hash: "recruiter" },
];
function getSpeechRec() {
  return (
    (typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition)) ||
    null
  );
}
const fmt = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
async function api(path, data) {
  const res = await fetch("/api/" + path, {
    ...(data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {}),
    signal: AbortSignal.timeout(55000),
  });
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw Error("The assistant server is unavailable. Contact Yusuf by email.");
  const result = await res.json();
  if (!res.ok) throw Error(result.error || "Please try again shortly.");
  return result;
}
function Actions() {
  const { start, busy } = useContext(Agent);
  return (
    <div className="chatActions">
      <button disabled={busy} onClick={() => start("schedule")}>
        <CalendarDays />
        Book a meeting
      </button>
      <button disabled={busy} onClick={() => start("callback")}>
        <Phone />
        Request callback
      </button>
      <button disabled={busy} onClick={() => start("lead")}>
        <Briefcase />
        Project inquiry
      </button>
    </div>
  );
}
function Composer({ home }) {
  const { send, busy, lang } = useContext(Agent);
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);
  const inputRef = useRef(null);
  const hasVoice = !!getSpeechRec();

  function toggleVoice() {
    if (!hasVoice) return;
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    try {
      const Rec = getSpeechRec();
      const rec = new Rec();
      rec.lang = lang || "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript?.trim();
        if (transcript) {
          if (inputRef.current) inputRef.current.value = transcript;
          send(transcript);
          if (inputRef.current) inputRef.current.value = "";
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      recRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
    }
  }

  return (
    <form
      className="ask"
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.query;
        if (!input.value.trim()) return;
        send(input.value.trim());
        input.value = "";
      }}
    >
      <div className="entry">
        <Sparkles />
        <input
          ref={inputRef}
          maxLength={500}
          name="query"
          autoComplete="off"
          aria-label="Ask about Yusuf"
          placeholder={
            home ? "Ask AI about Yusuf or book a call…" : "Ask a follow-up…"
          }
        />
        {hasVoice && (
          <button
            type="button"
            className={"voice-btn" + (listening ? " listening" : "")}
            aria-label={listening ? "Stop voice input" : "Speak question"}
            onClick={toggleVoice}
            disabled={busy}
          >
            {listening ? <MicOff /> : <Mic />}
          </button>
        )}
        <button disabled={busy} aria-label="Send question">
          <ArrowUp />
        </button>
      </div>
    </form>
  );
}
export function Ask() {
  return (
    <>
      <Composer home />
      <Actions />
    </>
  );
}
export function ChatButton() {
  const { open } = useContext(Agent);
  return (
    <button aria-label="Open assistant" onClick={open}>
      <Sparkles />
    </button>
  );
}
function RequestForm({ kind, onDone }) {
  const meeting = kind === "schedule";
  const [options, configure] = useState(null),
    [review, setReview] = useState(false),
    [error, fail] = useState(""),
    [sending, setSending] = useState(false);
  const [form, update] = useState(() => ({
    kind,
    id: crypto.randomUUID(),
    name: "",
    note: "",
    ...(meeting ? { start: "", email: "" } : { phone: "", preferred: "" }),
  }));
  useEffect(() => {
    api("options/" + kind)
      .then(configure)
      .catch((e) => fail(e.message));
  }, [kind]);
  function field(name) {
    return {
      name,
      value: form[name],
      onChange: (e) => {
        update({ ...form, [name]: e.target.value });
        fail("");
      },
    };
  }
  async function confirm() {
    setSending(true);
    fail("");
    try {
      const result = await api("requests", {
        ...form,
        live: options.live,
        confirmed: true,
      });
      const message = {
        pending:
          "Your request was saved for review. No Salesforce Event or Task has been created yet.",
        sent: "Your callback request was created as a Task in Salesforce.",
        confirmed:
          "Salesforce Calendar confirmed your 30-minute meeting Event for " +
          (meeting ? fmt.format(new Date(form.start)) : "") +
          " IST.",
        review:
          "Your request was saved, but Salesforce could not verify completion. Please check with Yusuf before retrying.",
        processing:
          "Your request is being processed. Confirmation is still pending.",
      }[result.status];
      onDone(message + " Reference " + result.id.slice(0, 8) + ".");
    } catch (e) {
      fail(e.message);
      setSending(false);
    }
  }
  return (
    <div className="request">
      <button
        disabled={sending}
        onClick={() => (review ? setReview(false) : onDone())}
      >
        <ArrowLeft />
        {review ? "Edit details" : "Back to chat"}
      </button>
      <h3>
        {review
          ? "Review your request"
          : meeting
            ? "30-minute meeting"
            : "Request a callback"}
      </h3>
      {error && (
        <p role="alert">
          {error} <a href={social[0][1]}>Email Yusuf</a>
        </p>
      )}
      {!options && !error && <p>Checking options…</p>}
      {options && (
        <>
          <p>
            {options.live
              ? meeting
                ? "Salesforce Calendar · Weekdays, 6–9 pm IST"
                : "Creates a high-priority callback Task in Salesforce."
              : meeting
                ? "Salesforce Calendar is offline. Pick a preferred time in India time. Yusuf must confirm it."
                : "Salesforce sync is offline. Your callback request will be saved locally for Yusuf to review."}
          </p>
          {review ? (
            <>
              <dl>
                <dt>Name</dt>
                <dd>{form.name}</dd>
                <dt>{meeting ? "Email" : "Phone"}</dt>
                <dd>{form.email || form.phone}</dd>
                <dt>{meeting ? "Meeting time" : "Preferred time"}</dt>
                <dd>
                  {meeting
                    ? fmt.format(new Date(form.start)) + " IST"
                    : form.preferred}
                </dd>
                {form.note && (
                  <>
                    <dt>Message</dt>
                    <dd>{form.note}</dd>
                  </>
                )}
              </dl>
              <p>
                By confirming, you agree to share these details with Yusuf so he
                can contact you.
              </p>
              <button className="commit" onClick={confirm} disabled={sending}>
                <Check />
                {sending
                  ? "Submitting…"
                  : meeting && options.live
                    ? "Confirm booking"
                    : "Submit request"}
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setReview(true);
              }}
            >
              <label>
                Name
                <input
                  {...field("name")}
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                />
              </label>
              {meeting ? (
                <>
                  <label>
                    Email
                    <input
                      {...field("email")}
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={200}
                    />
                  </label>
                  <label>
                    {options.live ? "Available times" : "Preferred time"} · IST
                    (UTC+5:30)
                    <select {...field("start")} required>
                      <option value="">Select a date and time</option>
                      {options.slots.map((slot) => (
                        <option key={slot} value={slot}>
                          {fmt.format(new Date(slot))}
                        </option>
                      ))}
                    </select>
                  </label>
                  {!options.slots.length && (
                    <p>
                      No slots in the next two weeks. Please request a callback
                      instead.
                    </p>
                  )}
                </>
              ) : (
                <>
                  <label>
                    Phone with country code
                    <input
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91 …"
                      {...field("phone")}
                      minLength={7}
                      maxLength={25}
                    />
                  </label>
                  <label>
                    Preferred time and time zone
                    <input
                      required
                      placeholder="Tuesday after 6 pm IST"
                      {...field("preferred")}
                      maxLength={100}
                    />
                  </label>
                </>
              )}
              <label>
                Message (optional)
                <textarea {...field("note")} rows={2} maxLength={500} />
              </label>
              <button className="commit">Review details</button>
            </form>
          )}
        </>
      )}
    </div>
  );
}
function LeadForm({ onDone }) {
  const [form, setForm] = useState(() => ({
    id: crypto.randomUUID(),
    name: "",
    email: "",
    company: "",
    interest: services[0][0],
    budget: "$2K – $5K",
    note: "",
  }));
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submitLead(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await api("leads", { ...form, confirmed: true });
      const msg =
        res.status === "synced"
          ? `Lead synced to Salesforce! Reference ${res.id.slice(0, 8)}.`
          : `Inquiry saved privately for Yusuf’s review (Salesforce org sync not yet connected). Reference ${res.id.slice(0, 8)}.`;
      onDone(msg);
    } catch (err) {
      setError(err.message);
      setSending(false);
    }
  }

  return (
    <div className="request">
      <button disabled={sending} onClick={() => onDone()}>
        <ArrowLeft /> Back to chat
      </button>
      <h3>Project inquiry (Lead)</h3>
      <p>
        Share your requirements. Syncs to Salesforce when configured, or queues
        privately in Yusuf’s local inbox.
      </p>
      {error && <p role="alert">{error}</p>}
      <form onSubmit={submitLead}>
        <label>
          Name
          <input value={form.name} onChange={set("name")} required minLength={2} maxLength={80} />
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={set("email")} required maxLength={200} />
        </label>
        <label>
          Company (optional)
          <input value={form.company} onChange={set("company")} maxLength={100} />
        </label>
        <label>
          Service focus
          <select value={form.interest} onChange={set("interest")}>
            {services.map(([name]) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Indicative budget
          <select value={form.budget} onChange={set("budget")}>
            {["Under $2K", "$2K – $5K", "$5K – $15K", "$15K+", "TBD"].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <label>
          Project brief
          <textarea value={form.note} onChange={set("note")} rows={2} maxLength={500} />
        </label>
        <button className="commit" disabled={sending}>
          <Check /> {sending ? "Saving…" : "Submit inquiry"}
        </button>
      </form>
    </div>
  );
}

function CostTool({ onDone, onRecommend }) {
  const [svcIdx, setSvcIdx] = useState(0);
  const [days, setDays] = useState(10);
  const svc = services[svcIdx];
  const rate = Number((svc[1].match(/(\d+)/) || [0, 140])[1]);
  const est = rate * days;
  return (
    <div className="request">
      <button onClick={() => onDone()}>
        <ArrowLeft /> Back to chat
      </button>
      <h3>Consultation cost estimate</h3>
      <p>Calculated strictly from Yusuf’s published starting daily rates.</p>
      <label>
        Service
        <select value={svcIdx} onChange={(e) => setSvcIdx(Number(e.target.value))}>
          {services.map(([name, price], i) => (
            <option key={name} value={i}>
              {name} ({price})
            </option>
          ))}
        </select>
      </label>
      <label>
        Duration · <strong>{days} working days</strong>
        <input
          type="range"
          min="1"
          max="60"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
        />
      </label>
      <div className="inline-est">
        <small>Indicative starting total</small>
        <strong>From ${est.toLocaleString()}</strong>
      </div>
      <div className="cta-row">
        <button
          className="commit"
          onClick={() =>
            onRecommend(
              `Estimated starting budget for ${svc[0]} (${days} days at ${svc[1]}): From $${est.toLocaleString()}.`,
              "services",
            )
          }
        >
          Add estimate to chat
        </button>
      </div>
    </div>
  );
}

export function Assistant({ children, resolve }) {
  const [messages, history] = useState([]),
    [busy, wait] = useState(false),
    [kind, choose] = useState(""),
    [speakingIdx, setSpeakingIdx] = useState(-1),
    [lang, setLang] = useState("en-US");
  const dialog = useRef(),
    log = useRef();
  const canSpeak =
    typeof window !== "undefined" && "speechSynthesis" in window;
  const langLabel =
    LANGUAGES.find((l) => l.code === lang)?.label || "English";
  const open = () => {
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.querySelector("input[name=query]")?.focus();
  };
  function start(action) {
    open();
    choose(action);
  }
  function askPrompt(text) {
    choose("");
    open();
    send(text);
  }
  function toggleSpeak(text, idx) {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    if (speakingIdx === idx) {
      setSpeakingIdx(-1);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.onend = () => setSpeakingIdx(-1);
    u.onerror = () => setSpeakingIdx(-1);
    setSpeakingIdx(idx);
    window.speechSynthesis.speak(u);
  }
  function summarizeChat() {
    if (!messages.length) return;
    const asked = messages
      .filter((m) => m.role === "user")
      .map((m) => "• " + m.text.slice(0, 90));
    const links = [...new Set(messages.map((m) => m.link).filter(Boolean))];
    const text = [
      "Conversation Summary:",
      asked.length ? "Topics asked:\n" + asked.join("\n") : "No user prompts yet.",
      links.length ? "Suggested sections: " + links.map((l) => "#" + l).join(", ") : "",
      "Next step: Use 'Book a meeting', 'Request callback', or 'Project inquiry' to connect with Yusuf.",
    ]
      .filter(Boolean)
      .join("\n\n");
    append(text, null);
  }
  function downloadTranscript() {
    if (!messages.length) return;
    const body = [
      "Yusuf Khan Portfolio Assistant — Conversation Transcript",
      "Exported: " + new Date().toLocaleString(),
      "--------------------------------------------------------",
      ...messages.map(
        (m) =>
          (m.role === "user" ? "You: " : "Assistant: ") +
          m.text +
          (m.link ? ` [View #${m.link}]` : ""),
      ),
    ].join("\n\n");
    const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "yusuf-portfolio-chat.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  useEffect(() => {
    const hotkey = (e) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.target.closest("input,textarea,select")
      ) {
        e.preventDefault();
        open();
      }
    };
    addEventListener("keydown", hotkey);
    return () => {
      removeEventListener("keydown", hotkey);
      if (canSpeak) window.speechSynthesis.cancel();
    };
  }, []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, kind, busy]);
  function append(text, link) {
    history((old) => [...old, { role: "assistant", text, link }]);
  }
  async function send(text) {
    if (busy) return;
    const hint = resolve(text);
    if (
      hint &&
      /^(?:(?:please )?(?:show(?: me)?|open|go to|take me to|view|download|see) (?:your |his |the |yusuf.s )?)?(projects?|experience|skills|credentials|certifications|services|lab|playground|recruiter|book|contact|connect|home|résumé|resume|cv)[.!]?$/i.test(
        text,
      )
    ) {
      dialog.current.close();
      if (hint === "resume")
        location.assign("src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf");
      else location.hash = hint;
      return;
    }
    open();
    history((old) => [...old, { role: "user", text }]);
    wait(true);
    try {
      const result = await api("chat", {
        message: text,
        language: langLabel,
        history: messages
          .slice(-6)
          .map(({ role, text }) => ({ role, text: text.slice(0, 700) })),
      });
      if (result.action === "answer")
        append(result.text, result.offTopic ? null : hint);
      else choose(result.action);
    } catch (e) {
      append(
        "I can’t answer right now. Try again shortly or contact Yusuf directly.",
        "contact",
      );
    } finally {
      wait(false);
    }
  }
  return (
    <Agent.Provider value={{ send, busy, open, start, askPrompt, lang }}>
      {children}
      <dialog
        ref={dialog}
        className="chat"
        aria-label="Yusuf’s portfolio assistant"
      >
        <div className="chatbar">
          <Sparkles />
          <b>Yusuf’s assistant</b>
          {!kind && (
            <label className="lang-select" title="Assistant & voice language">
              <Globe />
              <select
                aria-label="Assistant language"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          {!kind && messages.length > 0 && (
            <button
              aria-label="Summarize conversation"
              title="Summarize conversation"
              onClick={summarizeChat}
            >
              <FileText />
            </button>
          )}
          {!kind && messages.length > 0 && (
            <button
              aria-label="Download transcript"
              title="Download transcript"
              onClick={downloadTranscript}
            >
              <Download />
            </button>
          )}
          {!kind && (
            <button
              disabled={busy}
              aria-label="Clear chat"
              onClick={() => {
                if (canSpeak) window.speechSynthesis.cancel();
                setSpeakingIdx(-1);
                history([]);
              }}
            >
              <RotateCcw />
            </button>
          )}
          <button
            aria-label="Close assistant"
            onClick={() => {
              if (canSpeak) window.speechSynthesis.cancel();
              setSpeakingIdx(-1);
              dialog.current.close();
            }}
          >
            <X />
          </button>
        </div>
        {kind === "lead" ? (
          <LeadForm
            onDone={(message) => {
              choose("");
              if (message) append(message);
            }}
          />
        ) : kind === "estimate" ? (
          <CostTool
            onDone={() => choose("")}
            onRecommend={(text, link) => {
              choose("");
              append(text, link);
            }}
          />
        ) : kind ? (
          <RequestForm
            key={kind}
            kind={kind}
            onDone={(message) => {
              choose("");
              if (message) append(message);
            }}
          />
        ) : (
          <>
            <div
              className="conversation"
              ref={log}
              role="log"
              aria-live="polite"
            >
              <p>
                Ask about Yusuf’s Salesforce work, get a project recommendation,
                estimate consulting costs, or book a call.
              </p>
              {messages.length === 0 && (
                <>
                  <div className="starter-chips">
                    {STARTERS.map((s) =>
                      s.hash ? (
                        <a
                          key={s.label}
                          className="chip"
                          href={"#" + s.hash}
                          onClick={() => dialog.current.close()}
                        >
                          {s.label} ↗
                        </a>
                      ) : (
                        <button
                          key={s.label}
                          className="chip"
                          onClick={() => send(s.prompt)}
                        >
                          {s.label}
                        </button>
                      ),
                    )}
                    <button
                      className="chip"
                      onClick={() => choose("estimate")}
                    >
                      <Calculator /> Cost estimate
                    </button>
                  </div>
                  <div className="rec-chips">
                    <small>Recommend a project by goal:</small>
                    <div className="starter-chips">
                      {RECOMMENDATIONS.map((r) => (
                        <button
                          key={r.goal}
                          className="chip"
                          onClick={() => append(r.reply, r.link)}
                        >
                          {r.goal}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {messages.map((m, i) => (
                <div key={i} className={m.role}>
                  {m.text}
                  <div className="msg-tools">
                    {m.link && m.link !== "resume" && (
                      <a
                        href={"#" + m.link}
                        onClick={() => dialog.current.close()}
                      >
                        View {m.link} ↗
                      </a>
                    )}
                    {m.role === "assistant" && canSpeak && (
                      <button
                        className="speak-btn"
                        aria-label={
                          speakingIdx === i ? "Stop reading" : "Read aloud"
                        }
                        onClick={() => toggleSpeak(m.text, i)}
                      >
                        {speakingIdx === i ? <VolumeX /> : <Volume2 />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {busy && <div className="thinking">Checking your question…</div>}
            </div>
            <Actions />
            <Composer />
            <small>
              AI can make mistakes. Use the forms for contact details. Press /
              anytime to open.
            </small>
          </>
        )}
      </dialog>
    </Agent.Provider>
  );
}
