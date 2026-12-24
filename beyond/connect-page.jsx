import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  UserPlus,
  Copy,
  Check,
  Share2,
  CalendarDays,
  Phone,
  Download,
  MapPin,
  Clock,
  ArrowUpRight,
  Globe,
  Mail,
  QrCode,
  X,
  ArrowLeft,
  BadgeCheck,
} from "lucide-react";
import { social } from "../concepts/data.json";
import { encodeQr } from "./qr";

const EMAIL = "yusufkhantrailblazer@gmail.com";
const RESUME = "src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf";
const ZONES = [
  { id: "Asia/Kolkata", label: "IST" },
  { id: "America/New_York", label: "EST" },
  { id: "America/Los_Angeles", label: "PST" },
  { id: "Europe/London", label: "GMT" },
  { id: "Asia/Dubai", label: "GST" },
  { id: "Asia/Singapore", label: "SGT" },
];

function downloadVCard() {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Khan;Yusuf;;;",
    "FN:Yusuf Khan",
    "TITLE:Salesforce Developer & Technical SME",
    "ORG:K Square Group",
    "ADR;TYPE=WORK:;;Hyderabad;;;India",
    `EMAIL:${EMAIL}`,
    "URL:https://www.linkedin.com/in/yusufkhan2546",
    "NOTE:12 Salesforce Certifications · 294K Trailhead pts · Author of Salesforce Beyond Code · Trailblazer: https://www.salesforce.com/trailblazer/yusufkhan2546",
    "END:VCARD",
  ].join("\r\n");
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Yusuf-Khan-Salesforce.vcf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function QrBlock({ value, label }) {
  const svgRef = useRef(null);
  const matrix = useMemo(() => {
    try {
      return encodeQr(value);
    } catch {
      return null;
    }
  }, [value]);

  function downloadSvg() {
    if (!svgRef.current) return;
    const xml = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `yusuf-khan-${label.toLowerCase()}-qr.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  if (!matrix) return null;
  const n = matrix.length;
  const pad = 3;
  const total = n + pad * 2;
  const rects = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (matrix[r][c] === 1)
        rects.push(
          <rect key={r + "-" + c} x={c + pad} y={r + pad} width={1} height={1} />,
        );

  return (
    <div className="qr-frame">
      <svg
        ref={svgRef}
        className="qr-svg"
        viewBox={`0 0 ${total} ${total}`}
        role="img"
        aria-label={`QR code for ${label}`}
      >
        <rect width={total} height={total} fill="#fff2da" rx="1.5" />
        <g fill="#050609">{rects}</g>
      </svg>
      <button className="qr-save" onClick={downloadSvg}>
        <Download /> Save {label} QR
      </button>
    </div>
  );
}

function BookingSheet({ kind, tz, onClose }) {
  const meeting = kind === "schedule";
  const [options, setOptions] = useState(null);
  const [review, setReview] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState(() => ({
    kind,
    id: crypto.randomUUID(),
    name: "",
    note: "",
    ...(meeting ? { start: "", email: "" } : { phone: "", preferred: "" }),
  }));

  const fmt = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    [tz],
  );
  const tzLabel = ZONES.find((z) => z.id === tz)?.label || "IST";

  useEffect(() => {
    fetch("/api/options/" + kind)
      .then((r) =>
        r.headers.get("content-type")?.includes("application/json")
          ? r.json()
          : Promise.reject(Error("Booking server offline. Please email Yusuf.")),
      )
      .then(setOptions)
      .catch((e) => setError(e.message));
  }, [kind]);

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (e) => {
      setForm({ ...form, [name]: e.target.value });
      setError("");
    },
  });

  async function confirm() {
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, live: options.live, confirmed: true }),
      });
      const result = await res.json();
      if (!res.ok) throw Error(result.error || "Please try again shortly.");
      const msg = {
        pending:
          "Saved for Yusuf’s review. No Salesforce Event or Task has been created yet.",
        sent: "Your callback request was created as a Task in Salesforce.",
        confirmed: `Salesforce Calendar confirmed your 30-minute meeting Event for ${fmt.format(new Date(form.start))} ${tzLabel}.`,
        review:
          "Saved, but Salesforce could not verify completion. Check with Yusuf before retrying.",
        processing: "Processing — confirmation is still pending.",
      }[result.status];
      setDone(`${msg} Reference ${result.id.slice(0, 8)}.`);
    } catch (e) {
      setError(e.message);
      setSending(false);
    }
  }

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={meeting ? "Book a meeting" : "Request a callback"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        <div className="sheet-head">
          <h2>{meeting ? "Book a 30-min meeting" : "Request a callback"}</h2>
          <button className="icon-btn" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </div>

        {done ? (
          <div className="sheet-done">
            <BadgeCheck />
            <p>{done}</p>
            <button className="btn-primary full" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            {error && (
              <p className="sheet-err" role="alert">
                {error} <a href={`mailto:${EMAIL}`}>Email Yusuf</a>
              </p>
            )}
            {!options && !error && <p className="muted">Checking availability…</p>}
            {options && (
              <>
                <p className="muted">
                  {options.live
                    ? meeting
                      ? `Live Salesforce Calendar slots · Showing times in ${tzLabel}`
                      : "Creates a high-priority callback Task in Salesforce."
                    : meeting
                      ? `Salesforce Calendar offline — pick a preferred time (${tzLabel}). Yusuf must confirm.`
                      : "Salesforce sync offline — saved locally for Yusuf’s review."}
                </p>

                {review ? (
                  <div className="sheet-review">
                    <dl>
                      <dt>Name</dt>
                      <dd>{form.name}</dd>
                      <dt>{meeting ? "Email" : "Phone"}</dt>
                      <dd>{form.email || form.phone}</dd>
                      <dt>{meeting ? `Time (${tzLabel})` : "Preferred time"}</dt>
                      <dd>
                        {meeting
                          ? fmt.format(new Date(form.start))
                          : form.preferred}
                      </dd>
                      {form.note && (
                        <>
                          <dt>Message</dt>
                          <dd>{form.note}</dd>
                        </>
                      )}
                    </dl>
                    <div className="sheet-btns">
                      <button
                        className="btn-ghost"
                        disabled={sending}
                        onClick={() => setReview(false)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-primary"
                        disabled={sending}
                        onClick={confirm}
                      >
                        <Check />
                        {sending
                          ? "Submitting…"
                          : meeting && options.live
                            ? "Confirm booking"
                            : "Submit request"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    className="sheet-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setReview(true);
                    }}
                  >
                    <label>
                      Name
                      <input {...field("name")} required minLength={2} maxLength={80} />
                    </label>
                    {meeting ? (
                      <>
                        <label>
                          Email
                          <input {...field("email")} type="email" required maxLength={200} />
                        </label>
                        <label>
                          Select a slot ({tzLabel})
                          <select {...field("start")} required>
                            <option value="">Choose date & time</option>
                            {options.slots.map((s) => (
                              <option key={s} value={s}>
                                {fmt.format(new Date(s))}
                              </option>
                            ))}
                          </select>
                        </label>
                      </>
                    ) : (
                      <>
                        <label>
                          Phone with country code
                          <input
                            {...field("phone")}
                            type="tel"
                            required
                            placeholder="+91 …"
                            minLength={7}
                            maxLength={25}
                          />
                        </label>
                        <label>
                          Preferred time & zone
                          <input
                            {...field("preferred")}
                            required
                            placeholder="Tue after 6 pm IST"
                            maxLength={100}
                          />
                        </label>
                      </>
                    )}
                    <label>
                      Message (optional)
                      <textarea {...field("note")} rows={2} maxLength={500} />
                    </label>
                    <button className="btn-primary full">Review details</button>
                  </form>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ConnectApp() {
  const [qrKey, setQrKey] = useState("card");
  const [tz, setTz] = useState("Asia/Kolkata");
  const [nowText, setNowText] = useState("");
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [sheet, setSheet] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setNowText(fmt.format(new Date()) + " IST");
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const qrTargets = {
    card: {
      label: "Card",
      url:
        typeof location !== "undefined" && location.origin.startsWith("http")
          ? location.origin + "/connect"
          : "https://www.linkedin.com/in/yusufkhan2546",
    },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/yusufkhan2546",
    },
    trailhead: {
      label: "Trailblazer",
      url: "https://www.salesforce.com/trailblazer/yusufkhan2546",
    },
    github: {
      label: "GitHub",
      url: "https://github.com/yusufkhan2546",
    },
  };

  function copyEmail() {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  async function share() {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Yusuf Khan · Digital Business Card",
          text: "Connect with Yusuf Khan — Salesforce Developer & Technical SME.",
          url,
        });
        return;
      } catch {
        /* user canceled or unsupported */
      }
    }
    navigator.clipboard?.writeText(url).then(() => {
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    });
  }

  const windowHint = useMemo(() => {
    try {
      const startIst = new Date("2026-12-28T12:30:00Z"); // Monday 18:00 IST
      const endIst = new Date("2026-12-28T15:30:00Z"); // Monday 21:00 IST
      const f = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "numeric",
        minute: "2-digit",
      });
      const label = ZONES.find((z) => z.id === tz)?.label || "IST";
      return `Weekdays ${f.format(startIst)} – ${f.format(endIst)} ${label}`;
    } catch {
      return "Weekdays 6–9 pm IST";
    }
  }, [tz]);

  return (
    <main className="card-shell">
      <div className="aurora-bg" aria-hidden="true" />
      <a className="back-portfolio" href="/">
        <ArrowLeft /> Full Portfolio
      </a>

      <section className="biz-card">
        <div className="hero-row">
          <div className="avatar-wrap">
            <img
              src="src/images/YusufNewPotrait.png"
              alt="Yusuf Khan"
              width={96}
              height={96}
            />
            <span className="status-dot" title="Available for consulting" />
          </div>
          <div>
            <span className="verified-pill">
              <BadgeCheck /> 12× Salesforce Certified
            </span>
            <h1>Yusuf Khan</h1>
            <p className="role">Salesforce Developer & Technical SME</p>
            <p className="meta">
              <MapPin /> Hyderabad, India · <Clock /> {nowText || "IST"}
            </p>
          </div>
        </div>

        <p className="intro">
          Architecting Financial Services Cloud, Agentforce AI, OmniStudio,
          Data Cloud, and MuleSoft integrations. 294K Trailhead points · Author
          of <em>Salesforce Beyond Code</em>.
        </p>

        <div className="primary-actions">
          <button className="btn-primary" onClick={downloadVCard}>
            <UserPlus /> Save Contact (.vcf)
          </button>
          <button className="btn-accent" onClick={() => setSheet("schedule")}>
            <CalendarDays /> Book Meeting
          </button>
        </div>

        <div className="quick-actions">
          <button className="btn-ghost" onClick={() => setSheet("callback")}>
            <Phone /> Callback
          </button>
          <button className="btn-ghost" onClick={copyEmail}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied!" : "Copy Email"}
          </button>
          <button className="btn-ghost" onClick={share}>
            {shared ? <Check /> : <Share2 />}
            {shared ? "Shared!" : "Share"}
          </button>
          <a className="btn-ghost" href={RESUME} download>
            <Download /> Résumé
          </a>
        </div>

        <div className="tz-bar">
          <div>
            <small>
              <Globe /> Consultation hours
            </small>
            <strong>{windowHint}</strong>
          </div>
          <select
            aria-label="Convert timezone"
            value={tz}
            onChange={(e) => setTz(e.target.value)}
          >
            {ZONES.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>
        </div>

        <div className="links-list">
          <a href={social[1][1]} target="_blank" rel="noreferrer" className="link-tile">
            <span>LinkedIn</span>
            <ArrowUpRight />
          </a>
          <a href={social[2][1]} target="_blank" rel="noreferrer" className="link-tile">
            <span>GitHub</span>
            <ArrowUpRight />
          </a>
          <a href={social[3][1]} target="_blank" rel="noreferrer" className="link-tile">
            <span>Trailblazer</span>
            <ArrowUpRight />
          </a>
          <a href={social[4][1]} target="_blank" rel="noreferrer" className="link-tile">
            <span>Instagram</span>
            <ArrowUpRight />
          </a>
          <a href={`mailto:${EMAIL}`} className="link-tile">
            <span>
              <Mail /> Email
            </span>
            <ArrowUpRight />
          </a>
          <a href="/privacy" className="link-tile">
            <span>Privacy Policy</span>
            <ArrowUpRight />
          </a>
        </div>

        <div className="qr-section">
          <div className="qr-title">
            <QrCode />
            <span>Scan to Connect</span>
          </div>
          <div className="qr-tabs" role="tablist" aria-label="QR target">
            {Object.entries(qrTargets).map(([k, v]) => (
              <button
                key={k}
                role="tab"
                aria-selected={qrKey === k}
                className={qrKey === k ? "active" : ""}
                onClick={() => setQrKey(k)}
              >
                {v.label}
              </button>
            ))}
          </div>
          <QrBlock value={qrTargets[qrKey].url} label={qrTargets[qrKey].label} />
          <small className="qr-note">
            Generated offline — scan with any phone camera.
          </small>
        </div>

        <footer className="card-foot">
          <a href="/#universe">3D Galaxy ↗</a>
          <a href="/#lab">Salesforce Lab ↗</a>
          <a href="/#recruiter">Recruiter Mode ↗</a>
        </footer>
      </section>

      {sheet && (
        <BookingSheet kind={sheet} tz={tz} onClose={() => setSheet("")} />
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<ConnectApp />);
