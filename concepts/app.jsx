import React, { useState, useEffect } from "react";

import { useReducedMotion } from "motion/react";
import {
  House,
  BriefcaseBusiness,
  Layers,
  Medal,
  FlaskConical,
  Mail,
  Cloud,
  Landmark,
  Store,
  Files,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  Download,
  MapPin,
  Route,
  Sparkles,
  CodeXml,
  BookOpen,
  Gamepad2,
  LayoutGrid,
  Star,
  Send,
  Menu,
} from "lucide-react";
import BlurText from "./bits/BlurText";
import CountUp from "./bits/CountUp";
import AnimatedContent from "./bits/AnimatedContent";
import {
  projects,
  experience,
  techGroups,
  services,
  badges,
  social,
} from "./data.json";

const themes = {
  desk: "Cloud Desk",
  journal: "Field Journal",
  arcade: "Clay Arcade",
};
const params = new URLSearchParams(location.search);
const key = params.get("theme") === "nova" ? "arcade" : params.get("layout");
const theme = Object.hasOwn(themes, key) ? key : "desk";
const desk = theme === "desk",
  journal = theme === "journal",
  arcade = theme === "arcade";
document.body.className = theme;
document.title = themes[theme] + " · Yusuf Khan";
const pages = [
  "Home",
  "Projects",
  "Experience",
  "Skills",
  "Credentials",
  "Services",
  "Lab",
  "Contact",
];
const icons = [
  House,
  BriefcaseBusiness,
  Route,
  CodeXml,
  Medal,
  Layers,
  FlaskConical,
  Mail,
];
const projectIcons = [Landmark, Files, Store];
const resume = "src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf";
function Reveal({ children }) {
  const reduced = useReducedMotion();
  return reduced ? (
    <div>{children}</div>
  ) : (
    <AnimatedContent
      distance={24}
      duration={0.55}
      scale={arcade ? 0.95 : 1}
      direction={desk ? "horizontal" : "vertical"}
      threshold={0}
    >
      {children}
    </AnimatedContent>
  );
}
function Title({ text }) {
  const reduced = useReducedMotion();
  return reduced ? (
    <p>{text}</p>
  ) : (
    <BlurText
      text={text}
      delay={65}
      stepDuration={0.21}
      direction={arcade ? "bottom" : "top"}
    />
  );
}
function Stats() {
  const reduced = useReducedMotion();
  return (
    <div className="stats">
      {[
        [12, "Credentials", Medal],
        [294, "Trailhead points", Star],
        [14, "Superbadges", Sparkles],
        [60, "Trails", Route],
      ].map(([n, label, I], i) => (
        <a
          className={"surface tone" + i}
          key={label}
          href={i ? social[3][1] : "#credentials"}
        >
          <I />
          <strong>
            {reduced ? n : <CountUp to={n} duration={1.1} />}
            {i === 1 ? "K" : ""}
          </strong>
          {label}
        </a>
      ))}
    </div>
  );
}
const avatar = (
  <img
    className="avatar"
    src="design/yusuf.webp"
    alt="Yusuf Khan waving behind a laptop"
  />
);
const bio = (
  <p>
    I build Salesforce apps for banking, lending and retail teams in Hyderabad
    and beyond.
  </p>
);
const download = (
  <a href={resume} download className="pill">
    <Download /> Résumé
  </a>
);
function Home() {
  if (arcade)
    return (
      <>
        <div className="stage">
          <div className="player">
            <span className="label">
              <Gamepad2 /> PLAYER 01
            </span>
            <h1>
              <Title text="Yusuf Khan" />
            </h1>
            <h3>Salesforce Developer</h3>
            <a className="primary pill" href="#projects">
              Start exploring <ChevronRight />
            </a>
          </div>
          {avatar}
          <Stats />
        </div>
        <div className="row center">
          {download}
          <a href="#contact">Contact me ↗</a>
        </div>
      </>
    );
  if (journal)
    return (
      <>
        <div className="cover">
          <div>
            <span className="label">
              <MapPin /> Hyderabad, India
            </span>
            <h1>
              <Title text="Yusuf Khan" />
            </h1>
            <h3>Salesforce Developer & Technical SME</h3>
            {bio}
            <div className="row">
              <a className="primary pill" href="#projects">
                Read my work ↓
              </a>
              {download}
            </div>
          </div>
          <figure>
            {avatar}
            <figcaption>01 / At the keyboard</figcaption>
          </figure>
        </div>
        <Stats />
      </>
    );
  return (
    <>
      <div className="dashboard">
        <div className="intro surface">
          <div>
            <span className="label">
              <MapPin /> Hyderabad, India
            </span>
            <h1>
              <Title text="Hi, I’m Yusuf" />
            </h1>
            <h3>Salesforce Developer & Technical SME</h3>
            {bio}
            <div className="row">
              {download}
              <a href="#contact">Let’s talk ↗</a>
            </div>
          </div>
          {avatar}
        </div>
        <Stats />
      </div>
      <div className="row spread">
        <h2>Project files</h2>
        <a href="#projects">View all →</a>
      </div>
      <div className="folders">
        {projects.map((p, i) => (
          <a className={"surface tone" + i} key={i} href={"#projects/" + i}>
            <Icon i={i} />
            <h3>{p.title}</h3>
            {p.stack.slice(0, 2).join(" · ")} <ArrowUpRight />
          </a>
        ))}
      </div>
    </>
  );
}
function Icon({ i }) {
  const I = projectIcons[i];
  return (
    <i className={"tone" + i}>
      <I />
    </i>
  );
}
function Choices({ items, onChange, value }) {
  return (
    <div className="choices">
      {items.map((name, i) => (
        <button key={i} aria-pressed={value === i} onClick={() => onChange(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}
function Deck({ items, render }) {
  const [i, set] = useState(0);
  return (
    <div className="deck">
      <div className="row center">
        <button
          aria-label="Previous"
          onClick={() => set((i + items.length - 1) % items.length)}
        >
          <ChevronLeft />
        </button>
        <b aria-live="polite">
          {i + 1} / {items.length}
        </b>
        <button aria-label="Next" onClick={() => set((i + 1) % items.length)}>
          <ChevronRight />
        </button>
      </div>
      <Reveal key={i}>{render(items[i], i)}</Reveal>
    </div>
  );
}
function Project({ p, i }) {
  return (
    <article className={"case surface tone" + i}>
      <div>
        <Icon i={i} />
        <h2>{p.title}</h2>
        <b>
          {p.role} · {p.duration}
        </b>
        <p>{p.solution}</p>
        <details>
          <summary>Challenge & technology</summary>
          <p>{p.challenge}</p>
          {p.stack.join(" / ")}
        </details>
      </div>
      <aside>
        {p.impact.map((x) => (
          <div key={x.label}>
            <strong>{x.metric}</strong>
            {x.label}
          </div>
        ))}
      </aside>
    </article>
  );
}
function Projects() {
  const [n, set] = useState(Number(location.hash.split("/")[1]) || 0);
  const i = projects[n] ? n : 0;
  if (journal)
    return projects.map((p, j) => (
      <Reveal key={j}>
        <Project p={p} i={j} />
      </Reveal>
    ));
  if (arcade)
    return <Deck items={projects} render={(p, j) => <Project p={p} i={j} />} />;
  return (
    <div className="split">
      <Choices items={projects.map((x) => x.title)} value={i} onChange={set} />
      <Project p={projects[i]} i={i} />
    </div>
  );
}
function Job({ job }) {
  return (
    <article className="surface job">
      <span className="label">{job.period}</span>
      <h2>{job.company}</h2>
      <b>{job.role}</b>
      <ul>
        {job.bullets.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </article>
  );
}
function Experience() {
  const [n, set] = useState(0);
  if (arcade)
    return (
      <>
        <Choices
          items={experience.map(
            (x, i) => "Level " + (2 - i) + " · " + x.company,
          )}
          value={n}
          onChange={set}
        />
        <Job job={experience[n]} />
      </>
    );
  return (
    <div className="jobs">
      {experience.map((x) => (
        <Job key={x.company} job={x} />
      ))}
    </div>
  );
}
function Skills() {
  const [n, set] = useState(0);
  const tools = (x) => (
    <div className="tools">
      {x.items.map(([name]) => (
        <b key={name}>{name}</b>
      ))}
    </div>
  );
  if (desk)
    return (
      <div className="split">
        <Choices
          items={techGroups.map((x) => x.group)}
          value={n}
          onChange={set}
        />
        <article className="surface">
          <CodeXml />
          <h2>{techGroups[n].group}</h2>
          {tools(techGroups[n])}
        </article>
      </div>
    );
  if (arcade)
    return (
      <div className="loadout">
        {techGroups.map((x, i) => (
          <article className={"surface tone" + i} key={i}>
            <h3>{x.group}</h3>
            {tools(x)}
          </article>
        ))}
      </div>
    );
  return techGroups.map((x) => (
    <div key={x.group} className="skillrow">
      <h3>{x.group}</h3>
      {tools(x)}
    </div>
  ));
}
function Credentials() {
  const [n, set] = useState(0);
  const years = ["All", ...new Set(badges.map((x) => x[2]).sort())];
  const badge = ([img, name, year]) => (
    <a key={name} href={social[3][1]} className="badge">
      <img src={img} alt="" />
      <b>{name}</b>
      <small>{year}</small>
    </a>
  );
  if (arcade)
    return (
      <div className="trophy">
        <div className="surface">
          {badge(badges[n])}
          <p>View on Trailblazer ↗</p>
        </div>
        <div className="rack">
          {badges.map(([img, name], i) => (
            <button key={i} aria-pressed={i === n} onClick={() => set(i)}>
              <img src={img} alt={name} />
            </button>
          ))}
        </div>
      </div>
    );
  if (desk)
    return (
      <>
        <Choices items={years} value={n} onChange={set} />
        <div className="tiles">
          {badges.filter((x) => !n || years[n] === x[2]).map(badge)}
        </div>
      </>
    );
  return years.slice(1).map((y) => (
    <div className="year" key={y}>
      <strong>{y}</strong>
      <div>{badges.filter((x) => y === x[2]).map(badge)}</div>
    </div>
  ));
}
function Services() {
  const [n, set] = useState(0);
  const offer = ([name, price, desc], i) => (
    <article className={"surface offer tone" + (i % 4)}>
      <h3>{name}</h3>
      <strong>{price}</strong>
      <p>{desc}</p>
      <a
        className="pill"
        href={"mailto:" + social[0][0] + "?subject=" + encodeURIComponent(name)}
      >
        Enquire <Send />
      </a>
    </article>
  );
  if (arcade) return <Deck items={services} render={offer} />;
  if (journal)
    return (
      <div className="offers">
        {services.map((x, i) => (
          <React.Fragment key={i}>{offer(x, i)}</React.Fragment>
        ))}
      </div>
    );
  return (
    <div className="split">
      <Choices items={services.map((x) => x[0])} value={n} onChange={set} />
      {offer(services[n], n)}
    </div>
  );
}
function Lab() {
  const [count, set] = useState(70),
    [tab, change] = useState(0);
  const demo = (
    <article className="surface demo">
      <FlaskConical />
      <h3>Apex query simulator</h3>
      <p>One query per record or one for the batch? Try a 100-query limit.</p>
      <label>
        Records · {count}
        <input
          type="range"
          min="1"
          max="200"
          value={count}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <meter min="0" max="100" value={count} aria-label="Queries used" />
      <p aria-live="polite">
        Loop · {count} / 100 {count > 100 ? "— over limit" : ""}
        <br />
        Bulk · 1 / 100
      </p>
    </article>
  );
  const book = (
    <a className="surface book" href="book/">
      <img src="book/cover-front.jpg" alt="" />
      <div>
        <BookOpen />
        <h3>Salesforce Beyond Code</h3>Read the book ↗
      </div>
    </a>
  );
  return arcade ? (
    <>
      <Choices items={["Simulator", "Library"]} value={tab} onChange={change} />
      {tab ? book : demo}
    </>
  ) : (
    <div className="lab">
      {demo}
      {book}
    </div>
  );
}
function Contact() {
  const links = social.map(([name, url], i) => (
    <a key={i} className={i ? "pill" : "primary pill"} href={url}>
      {name}
    </a>
  ));
  if (journal)
    return (
      <div className="letter surface">
        <div>
          <h2>Let’s build together.</h2>
          {links[0]}
        </div>
        <div>{links.slice(1)}</div>
      </div>
    );
  return (
    <div className="contact surface">
      {arcade ? <Gamepad2 /> : avatar}
      <div>
        <h2>{arcade ? "Play co-op?" : "Yusuf Khan"}</h2>
        <p>Salesforce Developer · Hyderabad, India</p>
        {links[0]}
        <div className="row">{links.slice(1)}</div>
      </div>
    </div>
  );
}
const views = [
  Home,
  Projects,
  Experience,
  Skills,
  Credentials,
  Services,
  Lab,
  Contact,
];
function App() {
  const [hash, set] = useState(location.hash),
    [open, toggle] = useState(false);
  const current = Math.max(
    0,
    pages.findIndex((x) => hash.split("/")[0] === "#" + x.toLowerCase()),
  );
  useEffect(() => {
    const update = () => {
      set(location.hash);
      if (!journal) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", update);
    if (journal && location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const View = views[current];
  return (
    <>
      <header>
        <a className="brand" href="#home">
          <i>{arcade ? <Gamepad2 /> : journal ? <BookOpen /> : <Cloud />}</i>
          {desk ? "Yusuf Khan" : themes[theme]}
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => toggle(!open)}
        >
          <Menu />
        </button>
        <nav className={open ? "open" : ""}>
          {pages.map((x, i) => {
            const I = icons[i];
            return (
              <a
                key={x}
                href={"#" + x.toLowerCase()}
                onClick={() => toggle(false)}
                aria-current={current === i ? "page" : undefined}
              >
                <I />
                {x}
              </a>
            );
          })}
        </nav>
        <a className="compare" href="designs.html">
          <LayoutGrid /> All designs
        </a>
      </header>
      <main>
        {journal ? (
          views.map((V, i) => (
            <section key={i} id={pages[i].toLowerCase()}>
              {i > 0 && (
                <div className="chapter">
                  <i>0{i}</i>
                  <h2>
                    <Title text={pages[i]} />
                  </h2>
                </div>
              )}
              <V />
            </section>
          ))
        ) : (
          <>
            <div className="row spread">
              <h2>
                {current ? pages[current] : desk ? "Overview" : "Clay Arcade"}
              </h2>
              <span className="label">
                {desk ? <Cloud /> : <Gamepad2 />}
                {desk ? "Cloud Desk" : "Yusuf Khan · 01"}
              </span>
            </div>
            <Reveal key={hash}>
              <View />
            </Reveal>
          </>
        )}
      </main>
    </>
  );
}
export { App };
export {
  pages,
  icons,
  views,
  resume,
  Project,
  Job,
  Stats,
  Home,
  Choices,
  Deck,
};
