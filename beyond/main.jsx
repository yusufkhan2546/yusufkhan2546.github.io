import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Menu,
  X,
  Pause,
  Play,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { openPortal, portalThemes } from "./portal";
import { Assistant, Ask, ChatButton } from "./assistant";
import { ConstellationCanvas, CommandPalette } from "./cosmos";
import { Universe } from "./universe";
import { isSoundOn, toggleSound, subscribeSound, playPortalSweep } from "./sound";
import { initMagnetic, observeReveals } from "./motion";
import { Projects } from "./projects";
import { Lab } from "./lab";
import { Recruiter } from "./recruiter";
import { Connect } from "./connect";
import { Social } from "./social";
import {
  ExperienceSection,
  TestimonialsSection,
  SkillsSection,
  CredentialsSection,
  ServicesSection,
  BookSection,
} from "./sections";

const names = {
  home: "Home",
  projects: "Projects",
  experience: "Experience",
  testimonials: "Testimonials",
  social: "Social",
  skills: "Skills",
  credentials: "Credentials",
  services: "Services",
  lab: "Lab",
  recruiter: "Recruiter",
  book: "Book",
  contact: "Connect",
  universe: "3D Galaxy",
};
const ids = Object.keys(names);
const navIds = ids.filter((k) => k !== "home" && k !== "universe");
const alias = {
  certifications: "credentials",
  certs: "credentials",
  recommendations: "testimonials",
  posts: "social",
  gigs: "services",
  demos: "lab",
  playground: "lab",
  connect: "contact",
  card: "contact",
  jd: "recruiter",
  hire: "recruiter",
  galaxy: "universe",
  "3d": "universe",
};
function parseRoute() {
  const raw = location.hash.slice(1).toLowerCase();
  const [first, sub = ""] = raw.split("/");
  const id = ids.includes(first) ? first : alias[first] || "home";
  return { id, sub };
}
const resume = "src/resume/YusufKhan_SalesforceDeveloper_Resume.pdf";
function resolve(q) {
  const tests = [
    [
      "recruiter",
      /recruiter|job description|\bjd\b|role match|fit score|hiring manager/,
    ],
    [
      "projects",
      /project|work sample|case stud|portfolio|banking|retail|loan|built|your work|his work/,
    ],
    [
      "contact",
      /contact|email|hire|reach|linkedin|github|connect|talk|message|vcard|qr code|business card/,
    ],
    [
      "experience",
      /experience|career|employ|job|history|worked|company|companies|background/,
    ],
    ["testimonials", /testimonial|recommendation|endorsement|kind words|feedback/],
    ["social", /instagram|social posts|latest posts|my posts/],
    ["skills", /skill|stack|techno|tools|expertise|languages/],
    ["credentials", /cert|credential|badge|trailhead|trailblazer/],
    ["book", /book|read|author|beyond code/],
    ["universe", /galaxy|universe|3d|warp|cosmos/],
    ["lab", /lab|demo|simulat|playground|soql|governor|flow builder|agentforce|lwc/],
    ["services", /service|consult|rate|cost|price|pricing|estimate/],
    ["resume", /résumé|resume|\bcv\b/],
    ["home", /home|start|main page/],
  ];
  return tests.find(([, pattern]) => pattern.test(q.toLowerCase()))?.[0];
}

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setPct(max > 0 ? Math.min(100, (scrollY / max) * 100) : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="scroll-progress" aria-hidden="true">
      <i style={{ width: pct + "%" }} />
    </div>
  );
}

function Header({ id, stop, toggle }) {
  const [menu, set] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sound, setSound] = useState(isSoundOn);
  useEffect(() => subscribeSound(setSound), []);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") set(false);
    };
    const onScroll = () => setScrolled(scrollY > 24);
    addEventListener("keydown", close);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("keydown", close);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => set(false), [id]);
  return (
    <header className={scrolled && id !== "home" ? "scrolled" : ""}>
      <a href="#home" className="brand" aria-label="Yusuf Khan home">
        YK<span>.</span>
      </a>
      <nav className={menu ? "open" : ""}>
        {navIds.map((k) => (
          <a
            key={k}
            href={"#" + k}
            className={"nav-" + k}
            aria-current={k === id ? "page" : undefined}
            onClick={() => set(false)}
          >
            {names[k]}
          </a>
        ))}
      </nav>
      <div className="tools">
        <button
          className="cmd-btn"
          aria-label="Open quick switcher (Cmd+K)"
          title="Quick jump (⌘K)"
          onClick={() => dispatchEvent(new Event("yk:palette"))}
        >
          <Search />
        </button>
        <ChatButton />
        <button
          aria-label={sound ? "Mute cosmos sound" : "Enable cosmos sound"}
          aria-pressed={sound}
          title={sound ? "Sound on" : "Ambient sound (off)"}
          onClick={toggleSound}
        >
          {sound ? <Volume2 /> : <VolumeX />}
        </button>
        <button
          aria-label={stop ? "Enable motion" : "Pause motion"}
          onClick={toggle}
        >
          {stop ? <Play /> : <Pause />}
        </button>
        <a href="#contact" className="contact">
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="hamb"
          aria-label="Sections"
          aria-expanded={menu}
          onClick={() => set(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function getIstAura() {
  try {
    const h = Number(
      new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        hour12: false,
      }).format(new Date()),
    );
    if (h >= 5 && h < 9) return "dawn";
    if (h >= 9 && h < 17) return "day";
    if (h >= 17 && h < 20) return "dusk";
    return "night";
  } catch {
    return "night";
  }
}

function Home({ stop }) {
  const light = useRef();
  const [returning, setReturning] = useState(false);
  const [aura] = useState(getIstAura);
  useEffect(() => {
    try {
      if (localStorage.getItem("yk_visited") === "1") setReturning(true);
      else localStorage.setItem("yk_visited", "1");
    } catch {
      /* storage blocked */
    }
  }, []);
  function trace(event) {
    if (!light.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    light.current.style.transform =
      "translate(" +
      (event.clientX - box.left) +
      "px," +
      (event.clientY - box.top) +
      "px)";
  }
  return (
    <div className="home" data-aura={aura} onPointerMove={trace}>
      <ConstellationCanvas stop={stop} />
      <div className="trace" ref={light} />
      <div className="motes" aria-hidden="true">
        {Array.from({ length: 104 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 31.43 + i * i * 3.7) % 100) + "%",
              top: ((i * 73.5 + i * i * 0.23) % 100) + "%",
              width: 1 + (i % 3) * 0.65 + "px",
              animationDuration: 6 + (i % 11) + "s",
              animationDelay: -((i * 5.47) % 16) + "s",
            }}
          />
        ))}
      </div>
      <div className="horizon">
        <div className="aurora" />
        <div className="dust" />
      </div>
      <div className="title">
        <h1 tabIndex={-1}>Yusuf Khan</h1>
        <h2>Salesforce Developer & Technical SME</h2>
      </div>
      {returning && (
        <div className="welcome-pill" role="status">
          <span>Welcome back</span>
          <a href="#lab">Try new Lab ↗</a>
          <button
            aria-label="Dismiss welcome message"
            onClick={() => setReturning(false)}
          >
            <X />
          </button>
        </div>
      )}
      <a className="gateway" href="#projects" aria-label="Open projects portal">
        <span>
          Explore projects <ArrowRight />
        </span>
      </a>
      <div className="prompt">
        <Ask />
        <div className="shortcuts">
          <a href="#testimonials">
            Testimonials <ArrowUpRight />
          </a>
          <a href="#social">
            Social <ArrowUpRight />
          </a>
          <a href="#universe" className="galaxy-shortcut">
            3D Galaxy <ArrowUpRight />
          </a>
          <a href="#lab">
            Playground <ArrowUpRight />
          </a>
          <a href="#recruiter">
            Recruiter Mode <ArrowUpRight />
          </a>
          <a href="#projects">
            Projects <ArrowUpRight />
          </a>
          <a href={resume} download>
            Résumé <Download />
          </a>
        </div>
      </div>
      <a className="home-privacy" href="/privacy">Privacy Policy</a>
    </div>
  );
}

function Body({ id, sub }) {
  switch (id) {
    case "projects":
      return <Projects subroute={sub} />;
    case "experience":
      return <ExperienceSection />;
    case "testimonials":
      return <TestimonialsSection />;
    case "social":
      return <Social />;
    case "skills":
      return <SkillsSection />;
    case "credentials":
      return <CredentialsSection />;
    case "services":
      return <ServicesSection />;
    case "lab":
      return <Lab subroute={sub} />;
    case "recruiter":
      return <Recruiter />;
    case "book":
      return <BookSection />;
    case "contact":
      return <Connect />;
  }
}

function Page({ id, sub, stop }) {
  if (id === "universe") return <Universe stop={stop} />;
  const idx = ids.indexOf(id);
  const next = ids[(idx + 1) % ids.length];
  const prev = ids[(idx - 1 + ids.length) % ids.length];
  if (id === "home") return <Home stop={stop} />;
  return (
    <main id="page-main">
      <ScrollProgress />
      <h1 tabIndex={-1}>{names[id]}</h1>
      <Body id={id} sub={sub} />
      <footer>
        <a href="/privacy">Privacy Policy</a>
        <a href={"#" + (next === "home" ? prev : "home")}>
          <ArrowLeft />
          {names[next === "home" ? prev : "home"]}
        </a>
        <a href={"#" + next}>
          {names[next]} <ArrowRight />
        </a>
      </footer>
    </main>
  );
}

function App() {
  const [routeState, setRoute] = useState(parseRoute),
    [incoming, move] = useState(null),
    [stop, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  const { id, sub } = routeState;
  const canvas = useRef(),
    layer = useRef(),
    first = useRef(true);
  useEffect(() => {
    first.current = false;
    return initMagnetic();
  }, []);
  useEffect(() => {
    return observeReveals(id + "/" + sub);
  }, [id, sub, stop]);
  useEffect(() => {
    function nav() {
      const dest = parseRoute();
      if (dest.id === id) {
        setRoute(dest);
        move(null);
        if (dest.sub !== sub) scrollTo(0, 0);
        return;
      }
      if (stop) {
        setRoute(dest);
        move(null);
        scrollTo(0, 0);
      } else move(dest);
    }
    addEventListener("hashchange", nav);
    return () => removeEventListener("hashchange", nav);
  }, [id, sub, stop]);
  useEffect(() => {
    document.title = names[id] + " · Yusuf Khan | Salesforce Developer";
    document.documentElement.classList.toggle("still", stop);
  }, [id, stop]);
  useLayoutEffect(() => {
    if (!incoming) return;
    const source = document
      .querySelector(".current .horizon")
      ?.getBoundingClientRect();
    const finish = () => {
      window.scrollTo(0, 0);
      setRoute(incoming);
      move(null);
      requestAnimationFrame(() =>
        document.querySelector(".current h1")?.focus({ preventScroll: true }),
      );
    };
    if (stop) {
      finish();
      return;
    }
    playPortalSweep();
    return openPortal(
      layer.current,
      canvas.current,
      source && source.y + source.width * 0.45 < innerHeight
        ? { size: source.width, y: source.y + source.width * 0.29 }
        : null,
      finish,
      portalThemes[incoming.id],
    );
  }, [incoming, stop]);
  return (
    <>
      {id !== "universe" && (
        <Header id={id} stop={stop} toggle={() => pause(!stop)} />
      )}
      {(incoming ? [routeState, incoming] : [routeState]).map((page) => (
        <div
          key={page.id}
          ref={page === incoming ? layer : null}
          className={
            page === incoming
              ? "incoming"
              : first.current
                ? "current first"
                : "current"
          }
          inert={!!incoming}
        >
          <Page id={page.id} sub={page.sub} stop={stop} />
        </div>
      ))}
      {incoming && (
        <canvas className="travel" ref={canvas} aria-hidden="true" />
      )}
      <CommandPalette />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <Assistant resolve={resolve}>
    <App />
  </Assistant>,
);
