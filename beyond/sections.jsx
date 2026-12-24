import { useState } from "react";
import {
  Plus,
  BookOpen,
  Award,
  MapPin,
  ArrowUpRight,
  CalendarDays,
  Calculator,
  Sparkles,
} from "lucide-react";
import {
  experience,
  services,
  badges,
  techGroups,
  social,
} from "../concepts/data.json";
import { useAssistant } from "./assistant";
import { OrbitalMap } from "./cosmos";
import { LivingProfile, TestimonialsGrid } from "./profile";

export function ExperienceSection() {
  return (
    <section className="addon-section">
      <p className="section-intro">
        Delivering enterprise Salesforce architecture across financial services,
        lending, and telecommunications.
      </p>
      <div className="timeline">
        {experience.map((x, idx) => (
          <article className="timeline-item" key={x.company}>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-head">
              <div>
                <small>{x.period}</small>
                <h2>{x.company}</h2>
                <b className="role-label">{x.role}</b>
              </div>
              <div className="timeline-meta">
                <span className="meta-badge">{x.tag}</span>
                <span className="loc-tag">
                  <MapPin /> {x.location}
                </span>
              </div>
            </div>
            <ul>
              {x.bullets.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {idx === 0 && (
              <div className="mini-kpis">
                <span>100% user adoption</span>
                <span>60% revenue growth</span>
                <span>90% CSAT</span>
              </div>
            )}
          </article>
        ))}
      </div>
      <div className="exp-testimonials">
        <small>Kind Words</small>
        <h2>Feedback from those I’ve built clouds with</h2>
        <TestimonialsGrid />
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="addon-section testimonials-page">
      <p className="section-intro">
        Recommendations from people I’ve worked alongside on Salesforce projects.
      </p>
      <TestimonialsGrid />
      <a className="testimonials-more" href="https://www.linkedin.com/in/yusufkhan2546" target="_blank" rel="noopener noreferrer">
        See my LinkedIn profile <ArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}

export function SkillsSection() {
  const [group, setGroup] = useState("All");
  const groups =
    group === "All"
      ? techGroups
      : techGroups.filter((g) => g.group === group);

  return (
    <section className="addon-section">
      <OrbitalMap />
      <p className="section-intro">
        Verified technical depth across Salesforce core development, clouds,
        enterprise integrations, and AI tooling.
      </p>
      <div className="chip-row">
        {["All", ...techGroups.map((g) => g.group)].map((g) => (
          <button
            key={g}
            className={group === g ? "chip active" : "chip"}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {groups.map((x) => (
          <div className="skill-card" key={x.group}>
            <h2>{x.group}</h2>
            <div className="skill-bars">
              {x.items.map(([name, level]) => (
                <div className="skill-row" key={name}>
                  <div>
                    <span>{name}</span>
                    <b>{level}%</b>
                  </div>
                  <div className="meter">
                    <i className="fill good" style={{ width: level + "%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CredentialsSection() {
  return <LivingProfile />;
}

export function ServicesSection() {
  const assistant = useAssistant();
  const [selectedService, setSelectedService] = useState(0);
  const [days, setDays] = useState(10);

  const parseRate = (price) => {
    const m = price.match(/(\d+)/);
    return m ? Number(m[1]) : 140;
  };
  const activeSvc = services[selectedService];
  const dailyRate = parseRate(activeSvc[1]);
  const estimate = dailyRate * days;

  return (
    <section className="addon-section">
      <div className="estimator-card">
        <div className="est-head">
          <div>
            <small>
              <Calculator /> Quick Consultation Estimator
            </small>
            <h3>Plan your engagement scope</h3>
          </div>
          <div className="est-total">
            <small>Indicative starting budget</small>
            <strong>From ${estimate.toLocaleString()}</strong>
          </div>
        </div>
        <div className="est-controls">
          <label>
            Service focus
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(Number(e.target.value))}
            >
              {services.map(([name, price], i) => (
                <option key={name} value={i}>
                  {name} ({price})
                </option>
              ))}
            </select>
          </label>
          <label>
            Estimated duration · <strong>{days} working days</strong>
            <input
              type="range"
              min="1"
              max="60"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
            />
          </label>
        </div>
        <div className="cta-row">
          <button
            className="btn-primary"
            onClick={() => assistant?.start("schedule")}
          >
            <CalendarDays /> Book a scoping call
          </button>
          <button
            className="chip"
            onClick={() =>
              assistant?.askPrompt(
                `How much does Yusuf charge for ${activeSvc[0]}?`,
              )
            }
          >
            <Sparkles /> Ask AI about rates
          </button>
        </div>
      </div>

      <div className="service-list">
        {services.map(([name, price, desc]) => (
          <details key={name}>
            <summary>
              <span>{name}</span>
              <span className="svc-right">
                <small>{price}</small> <Plus />
              </span>
            </summary>
            <p>{desc}</p>
            <div className="cta-row">
              <a
                className="chip"
                href={social[0][1] + "?subject=" + encodeURIComponent(name)}
              >
                Email about this <ArrowUpRight />
              </a>
              <button
                className="chip"
                onClick={() => assistant?.start("schedule")}
              >
                <CalendarDays /> Schedule call
              </button>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

const BOOK_HIGHLIGHTS = [
  "Living Within Governor Limits",
  "The Trigger That Would Not Stop",
  "Queueable, Batch and Scheduled Work",
  "When Components Need to Talk",
  "From Copilots to Agents",
  "Production Incidents Without Blame",
  "The Technical Lead's Workbench",
];

export function BookSection() {
  return (
    <section className="addon-section">
      <div className="book book-showcase">
        <div className="book-cover-wrap">
          <img
            src="book/cover-front.jpg"
            alt="Salesforce Beyond Code book cover"
            loading="lazy"
          />
        </div>
        <div className="book-info">
          <small>29 Chapters + Appendix · Interactive Reader</small>
          <h2>Salesforce Beyond Code</h2>
          <p className="book-sub">From Developer to Technical Lead</p>
          <p>
            A field guide covering governor limits, async Apex, LWC
            architecture, resilient integrations, AI agents, code reviews, and
            leading production teams without blame.
          </p>
          <div className="book-chapters">
            {BOOK_HIGHLIGHTS.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className="cta-row">
            <a className="btn-primary" href="book/">
              <BookOpen /> Read the book
            </a>
            <a className="chip" href="#lab">
              Try interactive lab <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
