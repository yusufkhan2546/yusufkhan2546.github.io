import { useState, useEffect, useMemo } from "react";
import {
  Download,
  Copy,
  Check,
  CalendarDays,
  Phone,
  MapPin,
  ArrowUpRight,
  Clock,
  Share2,
} from "lucide-react";
import { social } from "../concepts/data.json";
import { encodeQr } from "./qr";
import { useAssistant } from "./assistant";
import { tiltHandlers, resetTilt } from "./cosmos";

const resume = "src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf";
const email = "yusufkhantrailblazer@gmail.com";

function downloadVCard() {
  const vcf = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Khan;Yusuf;;;",
    "FN:Yusuf Khan",
    "TITLE:Salesforce Developer & Technical SME",
    "ORG:K Square Group",
    "ADR;TYPE=WORK:;;Hyderabad;;;India",
    `EMAIL:${email}`,
    "URL:https://www.linkedin.com/in/yusufkhan2546",
    "NOTE:12 Salesforce Certifications · Author of Salesforce Beyond Code · Trailblazer: https://www.salesforce.com/trailblazer/yusufkhan2546",
    "END:VCARD",
  ].join("\r\n");
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Yusuf-Khan-Salesforce.vcf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function QrSvg({ value }) {
  const matrix = useMemo(() => {
    try {
      return encodeQr(value);
    } catch {
      return null;
    }
  }, [value]);
  if (!matrix) return null;
  const n = matrix.length;
  const pad = 3;
  const total = n + pad * 2;
  const rects = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (matrix[r][c] === 1)
        rects.push(<rect key={r + "-" + c} x={c + pad} y={r + pad} width={1} height={1} />);
  return (
    <svg
      className="qr-svg"
      viewBox={`0 0 ${total} ${total}`}
      role="img"
      aria-label={`QR code for ${value}`}
    >
      <rect width={total} height={total} fill="#fff2da" rx="1.5" />
      <g fill="#050609">{rects}</g>
    </svg>
  );
}

export function Connect() {
  const assistant = useAssistant();
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [qrTarget, setQrTarget] = useState("linkedin");
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setIstTime(fmt.format(new Date()) + " IST");
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const qrUrl =
    qrTarget === "linkedin"
      ? "https://www.linkedin.com/in/yusufkhan2546"
      : qrTarget === "trailhead"
        ? "https://www.salesforce.com/trailblazer/yusufkhan2546"
        : "https://github.com/yusufkhan2546";

  function copyEmail() {
    navigator.clipboard?.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  async function shareCard() {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Yusuf Khan · Salesforce Developer & Technical SME",
          text: "Connect with Yusuf Khan — Salesforce Architect, Author & Consultant.",
          url,
        });
        return;
      } catch {
        /* fallback to copy */
      }
    }
    navigator.clipboard?.writeText(url).then(() => {
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    });
  }

  return (
    <section className="addon-section">
      <div className="vcard-layout">
        <div
          className="vcard tilt-card"
          onPointerMove={tiltHandlers}
          onPointerLeave={resetTilt}
        >
          <div className="vcard-top">
            <img
              src="src/images/YusufNewPotrait.png"
              alt="Yusuf Khan portrait"
              width={92}
              height={92}
            />
            <div>
              <h2>Yusuf Khan</h2>
              <p className="vcard-role">Salesforce Developer & Technical SME</p>
              <span className="vcard-loc">
                <MapPin /> Hyderabad, India · <Clock /> {istTime || "IST"}
              </span>
            </div>
          </div>

          <p className="vcard-bio">
            12× Salesforce Certified · 294K Trailhead points · Author of{" "}
            <em>Salesforce Beyond Code</em>. Available for consulting calls
            weekdays 6–9 pm IST.
          </p>

          <div className="cta-row">
            <button
              className="btn-primary"
              onClick={() => assistant?.start("schedule")}
            >
              <CalendarDays /> Book 30-min call
            </button>
            <button
              className="chip"
              onClick={() => assistant?.start("callback")}
            >
              <Phone /> Request callback
            </button>
          </div>

          <div className="vcard-actions">
            <button className="chip" onClick={downloadVCard}>
              <Download /> Save Contact (.vcf)
            </button>
            <button className="chip" onClick={copyEmail}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Email copied" : "Copy email"}
            </button>
            <button className="chip" onClick={shareCard}>
              {shared ? <Check /> : <Share2 />}
              {shared ? "Link copied" : "Share card"}
            </button>
            <a className="chip" href={resume} download>
              <Download /> Résumé PDF
            </a>
            <a className="chip" href="/connect">
              Standalone /connect <ArrowUpRight />
            </a>
          </div>

          <div className="social-grid">
            {social.map(([name, url]) => {
              const external = url.startsWith("http");
              return (
                <a
                  key={url}
                  href={url}
                  className="social-tile"
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                >
                  <span>{name.replace(" ↗", "")}</span>
                  <ArrowUpRight />
                </a>
              );
            })}
          </div>
        </div>

        <aside className="qr-panel">
          <small>Scan to Connect</small>
          <QrSvg value={qrUrl} />
          <div className="pill-switch">
            {[
              ["linkedin", "LinkedIn"],
              ["trailhead", "Trailhead"],
              ["github", "GitHub"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={qrTarget === id ? "active" : ""}
                onClick={() => setQrTarget(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="muted">
            Generated offline in your browser — scan with any phone camera to
            open Yusuf’s verified profile.
          </p>
        </aside>
      </div>
    </section>
  );
}
