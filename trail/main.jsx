import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import {
  Pause,
  Play,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Download,
  Menu,
  X,
  Orbit,
  ChevronRight,
  ChevronLeft,
  MapPin,
  RotateCcw,
  Scan,
  MoveDown,
  Route,
} from "lucide-react";
import { pico } from "./pico";
import {
  projects,
  experience,
  techGroups,
  badges,
  services,
  social,
} from "../concepts/data.json";
const routes = [
  "Home",
  "Projects",
  "Experience",
  "Skills",
  "Credentials",
  "Services",
  "Lab",
  "Contact",
];
const helper = [
  "Hi, I’m Pico. I’ll show you around.",
  "Pick a project to see what Yusuf built and how it performed.",
  "Follow Yusuf’s path from software engineer to Salesforce technical SME.",
  "Explore the tools behind the projects.",
  "Open a badge to visit Yusuf’s Trailblazer profile.",
  "Choose a service to see the scope and starting rate.",
  "Try more than 100 records and see what happens to the query limit.",
  "You’ve reached the last stop. Send Yusuf a message or save his résumé.",
];
const code = new URLSearchParams(location.search).get("route");
const lab = code === "lab",
  mars = code === "mars",
  mode = lab ? "lab" : mars ? "mars" : "earth";
document.body.classList.add(mode);
document.title = [
  "Yusuf Khan",
  lab ? "Pico Studio" : mars ? "Red Horizon" : "Departure",
].join(" · ");
const hash = (i) => "#" + routes[i].toLowerCase();
const locate = () =>
  Math.max(
    0,
    routes.findIndex((_, i) => location.hash === hash(i)),
  );
const nn = (n) => String(n).padStart(2, "0");
const resume = (
  <a
    className="resume"
    href="src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf"
    download
  >
    <Download /> Résumé
  </a>
);
function Guide({ step, stop }) {
  const canvas = useRef(),
    control = useRef({ step, stop });
  const [fallback, setFallback] = useState(false);
  control.current.step = step;
  control.current.stop = stop;
  useEffect(() => {
    if (
      !canvas.current.getContext("webgl2", { alpha: true, antialias: true })
    ) {
      setFallback(true);
      return;
    }
    try {
      return pico(canvas.current, mode, control);
    } catch (e) {
      console.warn(e);
      setFallback(true);
    }
  }, []);
  return (
    <aside className={"guide " + (step ? "guiding" : "")}>
      <div className="model">
        {fallback ? (
          <img src="trail/pico.webp" alt="Pico, your robot guide" />
        ) : (
          <canvas ref={canvas} aria-label="Pico, your animated robot guide" />
        )}
      </div>
      <div className="speech" key={step} aria-live="polite">
        <b>
          <span />
          PICO
        </b>
        {helper[step]}
        {step > 0 && (
          <a className="guideNext" href={hash((step + 1) % 8)}>
            {step === 7 ? "Return home" : "Next · " + routes[step + 1]}
            <ArrowRight />
          </a>
        )}
      </div>
    </aside>
  );
}
function Cases() {
  const [id, set] = useState(0),
    p = projects[id];
  return (
    <>
      {mars ? (
        <div className="pager">
          <button aria-label="Previous case" onClick={() => set((id + 2) % 3)}>
            <ChevronLeft />
          </button>
          Case {id + 1} of 3
          <button aria-label="Next case" onClick={() => set((id + 1) % 3)}>
            <ChevronRight />
          </button>
        </div>
      ) : (
        <div className="tabs">
          {projects.map((x, i) => (
            <button key={i} aria-pressed={id === i} onClick={() => set(i)}>
              {x.title}
            </button>
          ))}
        </div>
      )}
      <div key={id} className="reveal">
        <h3>{p.title}</h3>
        <small>
          {p.role} · {p.duration}
        </small>
        <p>{p.solution}</p>
        <div className="numbers">
          {p.impact.map(({ metric, label }) => (
            <div key={label}>
              <strong>{metric}</strong>
              {label}
            </div>
          ))}
        </div>
        <details>
          <summary>Challenge & technology</summary>
          <p>{p.challenge}</p>
          {p.stack.join(" · ")}
        </details>
      </div>
    </>
  );
}
function Demo() {
  const [n, set] = useState(85);
  return (
    <>
      <h3>Apex query simulator</h3>
      <p>
        Compare one query per record with one query per batch. This example uses
        a limit of 100 queries.
      </p>
      <label>
        Records · {n}
        <input
          type="range"
          min="1"
          max="200"
          value={n}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <p aria-live="polite">
        Inside a loop · {n}/100 {n > 100 ? "— limit exceeded" : ""}
        <br />
        Bulk query · 1/100
      </p>
      <a href="book/" className="book">
        <img src="book/cover-front.jpg" alt="" />
        Read Salesforce Beyond Code <ArrowUpRight />
      </a>
    </>
  );
}
function Content({ i }) {
  switch (i) {
    case 1:
      return <Cases />;
    case 2:
      return experience.map((x, j) => (
        <details key={j} open={!j}>
          <summary>
            {x.company} <small>{x.period}</small>
          </summary>
          <h3>{x.role}</h3>
          <ul>
            {x.bullets.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </details>
      ));
    case 3:
      return techGroups.map((x) => (
        <div className="skill" key={x.group}>
          <b>{x.group}</b>
          <p>{x.items.map((z) => z[0]).join(" · ")}</p>
        </div>
      ));
    case 4:
      return (
        <div className="badges">
          {badges.map(([file, title]) => (
            <a key={title} href={social[3][1]}>
              <img loading="lazy" src={file} alt="" />
              {title}
            </a>
          ))}
        </div>
      );
    case 5:
      return services.map(([name, price, desc]) => (
        <details key={name}>
          <summary>{name}</summary>
          <p>{desc}</p>
          <a
            className="rate"
            href={social[0][1] + "?subject=" + encodeURIComponent(name)}
          >
            {price} · Enquire ↗
          </a>
        </details>
      ));
    case 6:
      return <Demo />;
    case 7:
      return (
        <>
          <h3>Let’s work together.</h3>
          <p>Based in Hyderabad, India.</p>
          {social.map(([name, url]) => (
            <a className="social" key={name} href={url}>
              {name}
            </a>
          ))}
          {resume}
        </>
      );
  }
}
function Chapter({ i }) {
  return (
    <section id={routes[i].toLowerCase()} className="chapter reveal">
      <small>{nn(i)} / 07</small>
      <h2>{routes[i]}</h2>
      <Content i={i} />
      <div className="advance">
        <a href={hash(i - 1)}>
          <ArrowLeft /> {routes[i - 1]}
        </a>
        <a className="start" href={hash((i + 1) % 8)}>
          {i === 7 ? "Back home" : routes[i + 1]}{" "}
          {i === 7 ? <RotateCcw /> : <ArrowRight />}
        </a>
      </div>
    </section>
  );
}
function Intro() {
  return (
    <section className="intro" id="home">
      <div className="nameplate">
        <div className="eyebrow">
          {mars ? (
            "EXPEDITION 01   ／   MARS"
          ) : lab ? (
            "PORTFOLIO   /   HYDERABAD, IN"
          ) : (
            <>
              <span /> HYDERABAD, INDIA
            </>
          )}
        </div>
        <h1>
          Yusuf <span>Khan</span>
          <em>.</em>
        </h1>
        <h2>Salesforce Developer & Technical SME</h2>
        {!mars && (
          <p>
            I build Salesforce applications for banks, lenders and retail teams.
          </p>
        )}
        <div className="actions">
          <a className="start" href="#projects">
            {mars
              ? "Begin expedition"
              : lab
                ? "Follow Pico"
                : "Start guided tour"}{" "}
            {lab ? <MoveDown /> : <ArrowRight />}
          </a>
          {resume}
        </div>
      </div>
    </section>
  );
}
function App() {
  const [step, setStep] = useState(locate),
    [menu, show] = useState(false),
    [stop, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const guided = step !== 0;
  useEffect(() => {
    const update = () => {
      if (!lab && !document.documentElement.classList.contains("paused")) {
        const sky = document.querySelector(".stars");
        sky.animate(
          [
            { transform: "scale(1)", opacity: 0.5 },
            { opacity: 1, offset: 0.4 },
            { transform: "scale(3)", opacity: 0 },
          ],
          { duration: 980, easing: "cubic-bezier(.25,.6,.25,1)" },
        );
      }
      if (!lab) {
        window.scrollTo(0, 0);
        setStep(locate());
      }
      show(false);
    };
    const keys = (e) => {
      if (e.key === "Escape") show(false);
      if (
        e.target.matches("input,button") ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (delta && !lab) location.hash = hash((locate() + delta + 8) % 8);
    };
    const scroll = () => {
      let next = 0;
      document.querySelectorAll("section").forEach((s, i) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.43) next = i;
      });
      setStep(next);
    };
    window.addEventListener("hashchange", update);
    window.addEventListener("keydown", keys);
    if (lab) {
      window.addEventListener("scroll", scroll, { passive: true });
      if (location.hash)
        document
          .getElementById(routes[locate()].toLowerCase())
          ?.scrollIntoView();
      scroll();
    }
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("paused", stop);
  }, [stop]);
  return (
    <div className={guided ? "away" : "base"}>
      <div
        className="sky"
        style={{ "--zoom": 1 + step * 0.054, "--pan": step * -0.85 + "%" }}
      >
        <div className="stars" />
        <div className="comet" />
      </div>
      <header>
        <a href="designs.html" className="logo" aria-label="Design gallery">
          {lab ? <Scan /> : mars ? <Route /> : <Orbit />} YK
          <span> / Designs</span>
        </a>
        <nav className={menu ? "expanded" : ""}>
          {routes.map((name, i) => (
            <a
              key={name}
              href={hash(i)}
              onClick={() => show(false)}
              aria-current={step === i ? "page" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="motion"
          onClick={() => pause(!stop)}
          aria-label={stop ? "Play motion" : "Pause motion"}
        >
          {stop ? <Play /> : <Pause />}
        </button>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={menu}
          onClick={() => show(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <Guide step={step} stop={stop} />
        {lab ? (
          <>
            <Intro />
            {routes.slice(1).map((_, i) => (
              <Chapter key={i} i={i + 1} />
            ))}
          </>
        ) : guided ? (
          <Chapter i={step} key={step} />
        ) : (
          <Intro />
        )}
      </main>
      <footer>
        <div className="counter">
          {lab ? "FIG. " : mars ? "STATION " : "STOP "}
          {nn(step)} / 07
        </div>
        <div className="path">
          {routes.map((name, i) => (
            <a
              href={hash(i)}
              key={name}
              aria-label={name}
              aria-current={step === i ? "step" : undefined}
              className={i <= step ? "passed" : ""}
            >
              <span />
              {mars && <b>{name}</b>}
            </a>
          ))}
        </div>
        <a className="next" href={hash((step + 1) % 8)}>
          {routes[(step + 1) % 8]} <ChevronRight />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
