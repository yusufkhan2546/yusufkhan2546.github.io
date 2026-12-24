import { useState, useEffect } from "react";
import {
  Award,
  GitBranch,
  BookOpen,
  Megaphone,
  MessageSquareQuote,
  ArrowUpRight,
  Star,
  RefreshCw,
} from "lucide-react";
import { badges, social } from "../concepts/data.json";
import profileData from "../concepts/profile.json";

const TABS = [
  { id: "certs", label: "Certifications", Icon: Award },
  { id: "github", label: "GitHub Activity", Icon: GitBranch },
  { id: "articles", label: "Knowledge Articles", Icon: BookOpen },
  { id: "news", label: "Announcements", Icon: Megaphone },
  { id: "testimonials", label: "Testimonials", Icon: MessageSquareQuote },
];

function GithubPanel() {
  const [state, setState] = useState({ loading: true, live: false, repos: [], profile: null });

  function fetchGh() {
    setState((s) => ({ ...s, loading: true }));
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setState({ loading: false, ...data }))
      .catch(() => setState({ loading: false, live: false, repos: [], profile: null }));
  }

  useEffect(() => {
    fetchGh();
  }, []);

  const repos =
    state.repos.length > 0 ? state.repos : profileData.github.featuredFallback;

  return (
    <div className="profile-panel rise">
      <div className="lab-head">
        <div>
          <h3>GitHub & Featured Repositories</h3>
          <p>
            {state.live && state.profile
              ? `Live snapshot for @${state.profile.login} · ${state.profile.public_repos} public repos · ${state.profile.followers} ${state.profile.followers === 1 ? "follower" : "followers"}.`
              : "Showing featured repository snapshot (live GitHub API unavailable right now)."}
          </p>
        </div>
        <div className="cta-row">
          <button className="chip" onClick={fetchGh} disabled={state.loading}>
            <RefreshCw /> {state.loading ? "Syncing…" : "Refresh"}
          </button>
          <a
            className="btn-primary"
            href={profileData.github.url}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="repo-grid">
        {repos.map((r) => (
          <a
            key={r.name}
            href={r.html_url}
            target="_blank"
            rel="noreferrer"
            className="repo-card"
          >
            <div className="repo-head">
              <strong>{r.name}</strong>
              <ArrowUpRight />
            </div>
            <p>{r.description || "Open-source project on GitHub."}</p>
            <div className="repo-meta">
              <span className="meta-badge">{r.language || "Code"}</span>
              {typeof r.stars === "number" && (
                <span>
                  <Star /> {r.stars}
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsGrid() {
  if (!profileData.testimonials.length) return null;
  return (
    <div className="testimonial-grid">
      {profileData.testimonials.map((t) => (
        <blockquote className="testimonial-card" key={t.author}>
          <div className="t-stars" aria-label="5 star endorsement">
            ★★★★★
          </div>
          <p className="t-quote">“{t.quote}”</p>
          <div className="t-author">
            <span className="t-avatar" aria-hidden="true">
              {t.initials || t.author.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <strong>{t.author}</strong>
              <small>{t.role}</small>
            </div>
          </div>
        </blockquote>
      ))}
    </div>
  );
}

export function LivingProfile() {
  const [tab, setTab] = useState("certs");
  const [year, setYear] = useState("All");
  const years = ["All", "2025", "2024", "2023", "2022"];
  const visible =
    year === "All" ? badges : badges.filter(([, , y]) => y === year);

  return (
    <section className="addon-section">
      <div className="stats-strip" data-reveal>
        <div>
          <strong>{profileData.trailhead.credentials}</strong>
          <span>Salesforce Credentials</span>
        </div>
        <div>
          <strong>{profileData.trailhead.points}</strong>
          <span>Trailhead Points</span>
        </div>
        <div>
          <strong>{profileData.trailhead.superbadges}</strong>
          <span>Superbadges · {profileData.trailhead.rank}</span>
        </div>
        <a
          href={social[3][1]}
          target="_blank"
          rel="noreferrer"
          className="verify-cta"
        >
          <Award /> Verify on Trailblazer <ArrowUpRight />
        </a>
      </div>

      <p className="muted sync-line">
        Profile snapshot updated: <strong>{profileData.lastUpdated}</strong> ·{" "}
        {profileData.trailhead.syncNote}
      </p>

      <div className="tab-bar" role="tablist" aria-label="Living Salesforce Profile">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "tab active" : "tab"}
            onClick={() => setTab(id)}
          >
            <Icon /> {label}
          </button>
        ))}
      </div>

      {tab === "certs" && (
        <div className="profile-panel rise">
          <div className="chip-row">
            {years.map((y) => (
              <button
                key={y}
                className={year === y ? "chip active" : "chip"}
                onClick={() => setYear(y)}
              >
                {y === "All" ? `All (${badges.length})` : y}
              </button>
            ))}
          </div>
          <div className="badges">
            {visible.map(([path, name, y]) => (
              <a
                key={name}
                href={social[3][1]}
                target="_blank"
                rel="noreferrer"
                className="badge-card"
              >
                <img src={path} alt={name + " certification badge"} loading="lazy" />
                <span>{name}</span>
                <small>{y} · Verify ↗</small>
              </a>
            ))}
          </div>
        </div>
      )}

      {tab === "github" && <GithubPanel />}

      {tab === "articles" && (
        <div className="profile-panel rise">
          <div className="article-grid">
            {profileData.knowledgeArticles.map((a) => (
              <div className="article-card" key={a.id}>
                <span className="meta-badge">{a.category}</span>
                <h3>{a.title}</h3>
                <p>{a.summary}</p>
                <a href={a.link} className="chip">
                  {a.cta} <ArrowUpRight />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "news" && (
        <div className="profile-panel rise">
          <div className="news-list">
            {profileData.announcements.map((item) => (
              <article className="news-item" key={item.title}>
                <div className="news-meta">
                  <small>{item.date}</small>
                  <span className="meta-badge">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === "testimonials" && (
        <div className="profile-panel rise">
          <div className="lab-head">
            <div>
              <h3>Kind Words</h3>
              <p>
                Feedback from Senior Architects, Technical Leads, and teammates
                Yusuf has built Salesforce solutions with.
              </p>
            </div>
          </div>
          <TestimonialsGrid />
        </div>
      )}
    </section>
  );
}
