import React, { useState, useEffect, useRef, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  Orbit,
  Pause,
  Play,
  ArrowUpRight,
  Download,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Radio,
  ArrowLeft,
  MoveRight,
  AudioLines,
  ScanLine,
  Star,
} from "lucide-react";
import {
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
} from "../concepts/app";
import {
  projects,
  experience,
  techGroups,
  badges,
  services,
  social,
} from "../concepts/data.json";
import DecryptedText from "../concepts/bits/DecryptedText";
import BlurText from "../concepts/bits/BlurText";
import CountUp from "../concepts/bits/CountUp";
import AnimatedContent from "../concepts/bits/AnimatedContent";
import StarBorder from "../concepts/bits/StarBorder";
import Galaxy from "../concepts/bits/Galaxy";
import Orb from "../concepts/bits/Orb";
import GlareHover from "../concepts/bits/GlareHover";
import "../concepts/bits/Hyperspeed.css";
import "../concepts/layout.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/orbitron/latin-800.css";
import "@fontsource/space-mono/latin-400.css";
import "./space.css";
const Road = lazy(() => import("../concepts/bits/Hyperspeed"));
const titles = {
  cyber: "Event Horizon",
  glass: "Celestial Glass",
  neon: "Neon Drive",
  spatial: "Orbital Atlas",
  nova: "Clay Arcade Nova",
};
const q = new URLSearchParams(location.search).get("theme");
const t = Object.hasOwn(titles, q) ? q : "cyber";
const cyber = t === "cyber",
  glass = t === "glass",
  neon = t === "neon",
  spatial = t === "spatial",
  nova = t === "nova";
document.title = titles[t] + " · Yusuf Khan";
document.body.className = "space " + t + (nova ? " arcade" : "");
const gpu = !!document.createElement("canvas").getContext("webgl2");
const to = (i) => "#" + pages[i].toLowerCase();
const position = () =>
  Math.max(
    0,
    pages.findIndex((_, i) => to(i) === location.hash),
  );
const num = (i) => String(i).padStart(2, "0");
const intro = "Salesforce Developer & Technical SME";
const download = (
  <a href={resume} download className="pill">
    <Download />
    Résumé
  </a>
);
function Stars({ run }) {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    let w,
      h,
      stars,
      id,
      last = 0,
      elapsed = 0;
    function resize() {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      stars = Array.from({ length: Math.min(900, (w * h) / 1800) }, () => [
        Math.random() * w,
        Math.random() * h,
        0.3 + Math.random() * 1.2,
        Math.random() * 6,
      ]);
    }
    function draw(now) {
      if (run) id = requestAnimationFrame(draw);
      if (now - last < 33 && last) return;
      elapsed += Math.min(50, now - last);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const [x, y, r, a] of stars) {
        ctx.globalAlpha = 0.48 + 0.36 * Math.sin(a + elapsed * 0.001);
        ctx.fillStyle = a < 2 ? "#8cdfff" : "#fff";
        ctx.fillRect((x + r * elapsed * 0.006) % w, y, r, r);
      }
      const f = (elapsed % 6600) / 1250;
      if (f < 1 && run) {
        ctx.globalAlpha = Math.sin(Math.PI * f);
        const x = w * (0.95 - f * 0.62),
          y = h * (0.04 + f * 0.49),
          g = ctx.createLinearGradient(x, y, x + 125, y - 64);
        g.addColorStop(0, "white");
        g.addColorStop(1, "transparent");
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 125, y - 64);
        ctx.stroke();
      }
    }
    resize();
    draw(0);
    const onSize = () => {
      resize();
      if (!run) draw(100);
    };
    addEventListener("resize", onSize);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", onSize);
    };
  }, [run]);
  return <canvas aria-hidden="true" ref={ref} className="dust" />;
}
function Backdrop({ run, home }) {
  return (
    <div aria-hidden="true" className="backdrop">
      {cyber && gpu && run ? (
        <Galaxy
          dpr={1}
          density={1.25}
          speed={0.28}
          rotationSpeed={0.03}
          saturation={0.8}
          glowIntensity={0.16}
          mouseInteraction={false}
        />
      ) : (
        <Stars run={run} />
      )}
      {neon && (
        <>
          <div className="sun" />
          <div className="gridlines" />
          {gpu && run && home && (
            <Suspense fallback={null}>
              <Road
                curve="straight"
                speed={0.7}
                tailColors={["#fc247f", "#ca49ff"]}
                headColors={["#03ffff"]}
                poles={15}
              />
            </Suspense>
          )}
        </>
      )}
      {nova && (
        <>
          <div className="moon" />
          <div className="saturn" />
        </>
      )}
    </div>
  );
}
function Nav({ current, run, set }) {
  const [open, show] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") show(false);
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);
  return (
    <header>
      <a href="designs.html" className="return">
        <ArrowLeft />
        Designs
      </a>
      <a className="mark" href="#home">
        <Orbit />
        {titles[t]}
      </a>
      <nav className={open ? "visible" : ""}>
        {pages.map((name, i) => {
          const I = icons[i];
          return (
            <a
              href={to(i)}
              key={name}
              onClick={() => show(false)}
              aria-current={current === i ? "page" : undefined}
            >
              {(nova || neon || spatial) && <I />}
              {cyber && <small>{num(i)}</small>}
              {name}
            </a>
          );
        })}
      </nav>
      <button
        title={run ? "Pause motion" : "Play motion"}
        aria-label={run ? "Pause motion" : "Play motion"}
        onClick={() => set(!run)}
      >
        {run ? <Pause /> : <Play />}
      </button>
      <button
        className="toggle"
        aria-label="Sections"
        aria-expanded={open}
        onClick={() => show(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Metrics({ run }) {
  return (
    <div className="metrics">
      {[
        [12, "Certifications"],
        [294, "Trailhead points"],
        [14, "Superbadges"],
        [60, "Trails"],
      ].map(([n, label], i) => (
        <a key={label} href={i ? social[3][1] : "#credentials"}>
          <strong>
            {run ? <CountUp to={n} duration={1.1} /> : n}
            {i === 1 ? "K" : ""}
          </strong>
          {label}
        </a>
      ))}
    </div>
  );
}
function Solar() {
  return (
    <div className="system">
      <div className="rings" />
      <div className="core">
        <h1>Yusuf Khan</h1>
        <p>Salesforce Developer</p>
        {download}
      </div>
      {pages.slice(1).map((name, i) => {
        const theta = (i / 7) * 2 * Math.PI - 2.88;
        return (
          <a
            key={i}
            className="world"
            style={{
              "--x": 50 + 41 * Math.cos(theta) + "%",
              "--y": 50 + 40 * Math.sin(theta) + "%",
              "--h": [184, 32, 265, 355, 141, 211, 43][i],
              "--d": -i * 1.3 + "s",
            }}
            href={to(i)}
          >
            <div />
            {name}
          </a>
        );
      })}
    </div>
  );
}
function Landing({ run }) {
  if (nova)
    return (
      <>
        <Home />
        <a href="#projects" className="warp">
          <Rocket /> Launch project tour
        </a>
        <div className="stamps" aria-label="Sections explored">
          {pages.slice(1).map((label, i) => (
            <a
              key={label}
              href={to(i + 1)}
              title={label}
              aria-label={label}
              className={visited.has(i + 1) ? "done" : ""}
            >
              <Star />
            </a>
          ))}{" "}
          {visited.size}/7 explored
        </div>
      </>
    );
  if (spatial) return <Solar />;
  const action = (
    <a className="pill primary" href="#projects">
      Explore projects <MoveRight />
    </a>
  );
  if (cyber)
    return (
      <>
        <div className="heroSpace">
          <div>
            <div className="kicker">
              <Radio /> HYDERABAD, IN
            </div>
            <h1>
              {run ? (
                <DecryptedText
                  text="YUSUF KHAN"
                  animateOn="view"
                  speed={45}
                  maxIterations={12}
                  characters="01YKX/"
                />
              ) : (
                "YUSUF KHAN"
              )}
            </h1>
            <h3>{intro}</h3>
            <div className="cta">
              {run ? (
                <StarBorder
                  as="a"
                  href="#projects"
                  color="#61fdea"
                  radius={4}
                  stars={2}
                >
                  Explore projects <MoveRight />
                </StarBorder>
              ) : (
                action
              )}
              {download}
            </div>
          </div>
          <div className="reactor">
            {run && gpu ? (
              <Orb
                colors={["#45ffff", "#40c2ff", "#0e3989"]}
                speed={0.55}
                dpr={1.25}
              />
            ) : (
              <div className="halo" />
            )}
            <div className="reticle" />
          </div>
        </div>
        <Metrics run={run} />
      </>
    );
  if (glass)
    return (
      <>
        <div className="pane">
          <div className="kicker">
            <Star /> Hyderabad, India
          </div>
          <h1>
            {run ? <BlurText text="Yusuf Khan" delay={130} /> : "Yusuf Khan"}
          </h1>
          <h3>{intro}</h3>
          <p>
            I build tools that help banks review loans and retail teams serve
            customers.
          </p>
          <div className="cta">
            {action}
            {download}
          </div>
        </div>
        <Metrics run={run} />
      </>
    );
  return (
    <div className="drive">
      <div className="kicker">
        <AudioLines /> HYDERABAD · INDIA
      </div>
      <h1>
        YUSUF <em>KHAN</em>
      </h1>
      <h3>{intro}</h3>
      <div className="cta">
        {action}
        {download}
      </div>
      <Metrics run={run} />
    </div>
  );
}
function SpaceSection({ current, run }) {
  const [index, select] = useState(0);
  const View = views[current];
  if (nova) return <View />;
  if (current === 1) {
    if (glass)
      return (
        <div className="stories">
          {projects.map((p, i) => (
            <Project key={i} p={p} i={i} />
          ))}
        </div>
      );
    if (spatial)
      return (
        <Deck items={projects} render={(p, i) => <Project p={p} i={i} />} />
      );
    if (neon)
      return projects.map((p, i) => (
        <details className="strip" key={i} open={i === 0}>
          <summary>
            {num(i + 1)} ／ {p.title}
          </summary>
          <Project p={p} i={i} />
        </details>
      ));
    return (
      <div className="split">
        <Choices
          items={projects.map((p, i) => num(i + 1) + " / " + p.title)}
          value={index}
          onChange={select}
        />
        <GlareHover
          key={index}
          glareOpacity={run ? 0.17 : 0}
          borderRadius="4px"
        >
          <Project p={projects[index]} i={index} />
        </GlareHover>
      </div>
    );
  }
  if (current === 2 && spatial)
    return <Deck items={experience} render={(job) => <Job job={job} />} />;
  if (current === 2 && glass)
    return (
      <div className="timeline">
        {experience.map((job) => (
          <Job key={job.company} job={job} />
        ))}
      </div>
    );
  if (current === 3 && !cyber)
    return (
      <div className="toolkits">
        {techGroups.map((group) => (
          <article className="surface" key={group.group}>
            <h3>{group.group}</h3>
            {group.items.map(([name]) => (
              <div key={name}>{name}</div>
            ))}
          </article>
        ))}
      </div>
    );
  if (current === 4 && !cyber)
    return (
      <div className="tiles">
        {badges.map(([img, name, year]) => (
          <a className="badge" key={name} href={social[3][1]}>
            <img src={img} alt="" />
            {name}
            <small>{year}</small>
          </a>
        ))}
      </div>
    );
  if (current === 5 && !cyber)
    return (
      <div className="catalog">
        {services.map(([name, price, text]) => (
          <details key={name} className="strip">
            <summary>
              {name} <span>{price}</span>
            </summary>
            <p>{text}</p>
            <a
              href={
                "mailto:" +
                social[0][0] +
                "?subject=" +
                encodeURIComponent(name)
              }
            >
              Contact Yusuf ↗
            </a>
          </details>
        ))}
      </div>
    );
  if (current === 7)
    return (
      <div className="reach surface">
        <h2>Let’s talk</h2>
        <p>{intro} · Hyderabad, India</p>
        {social.map(([name, url]) => (
          <a href={url} key={name}>
            {name}
            <ArrowUpRight />
          </a>
        ))}
        {download}
      </div>
    );
  return <View />;
}
const visited = new Set();
function App() {
  const prefers = useReducedMotion();
  const [run, set] = useState(!prefers),
    [current, go] = useState(position);
  const last = useRef(false);
  if (nova && current) visited.add(current);
  useEffect(() => {
    if (!run || !matchMedia("(hover:hover)").matches) return;
    const move = (e) => {
      const x = e.clientX / innerWidth - 0.5,
        y = e.clientY / innerHeight - 0.5;
      const plane = document.querySelector(".system,.pane,.stage");
      if (plane) {
        plane.style.setProperty("--rx", -y * 7 + "deg");
        plane.style.setProperty("--ry", x * 9 + "deg");
        plane.style.setProperty(
          "--shine",
          e.clientX - plane.getBoundingClientRect().x + "px",
        );
      }
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [run]);
  useEffect(() => {
    const keydown = () => (last.current = true),
      click = () => (last.current = false);
    const change = () => {
      if (
        nova &&
        position() === 1 &&
        !last.current &&
        !document.body.classList.contains("still")
      ) {
        const plume = document.createElement("div");
        plume.className = "flight";
        for (let i = 0; i < 64; i++) {
          const ray = document.createElement("span");
          ray.style.setProperty("--a", i * 137.5 + "deg");
          ray.style.animationDelay = (i % 9) * 13 + "ms";
          plume.append(ray);
        }
        document.body.append(plume);
        setTimeout(() => plume.remove(), 850);
      }
      go(position());
      scrollTo(0, 0);
    };
    addEventListener("hashchange", change);
    addEventListener("keydown", keydown);
    addEventListener("pointerdown", click);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", keydown);
      removeEventListener("pointerdown", click);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("still", !run);
  }, [run]);
  const content = current ? (
    <>
      <div className="sectionHead">
        <h1>
          {cyber && run ? (
            <DecryptedText animateOn="view" text={pages[current]} />
          ) : (
            pages[current]
          )}
        </h1>
        <a href="#home">
          {spatial ? "Back to orbit" : "Home"} <ArrowUpRight />
        </a>
      </div>
      <SpaceSection current={current} run={run} />
      <div className="step">
        <a href={to(current - 1)}>
          <ChevronLeft />
          {pages[current - 1]}
        </a>
        <a href={to((current + 1) % 8)}>
          {pages[(current + 1) % 8]}
          <ChevronRight />
        </a>
      </div>
    </>
  ) : (
    <Landing run={run} />
  );
  return (
    <MotionConfig reducedMotion={run ? "user" : "always"}>
      <Backdrop run={run} home={!current} />
      <Nav current={current} run={run} set={set} />
      <main key={current} className={current ? "inside" : "landing"}>
        {cyber && current && run && !last.current ? (
          <AnimatedContent distance={15} duration={0.32}>
            {content}
          </AnimatedContent>
        ) : (
          <motion.div
            initial={
              run && !last.current
                ? {
                    opacity: 0.2,
                    y: spatial ? 0 : 12,
                    scale: spatial ? 0.91 : 1,
                  }
                : false
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {content}
          </motion.div>
        )}
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
