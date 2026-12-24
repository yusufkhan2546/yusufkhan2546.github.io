// Zero-dependency Web Audio API ambient cosmos synthesizer.
// Strictly OFF by default until the user clicks the sound toggle.

let ctx = null;
let droneGain = null;
let droneNodes = [];
let enabled = false;
const listeners = new Set();

function ensureCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function startDrone() {
  const ac = ensureCtx();
  if (!ac || droneNodes.length) return;
  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, ac.currentTime);
  master.gain.exponentialRampToValueAtTime(0.032, ac.currentTime + 1.8);

  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 340;
  filter.Q.value = 1.2;

  master.connect(filter);
  filter.connect(ac.destination);

  // Soft cosmic Dmaj9-like drone chord (sub + fifth + ninth)
  const freqs = [73.42, 110.0, 146.83, 185.0];
  droneNodes = freqs.map((f, i) => {
    const osc = ac.createOscillator();
    osc.type = i % 2 === 0 ? "sine" : "triangle";
    osc.frequency.value = f;
    osc.detune.value = (i - 1.5) * 4;
    const g = ac.createGain();
    g.gain.value = i === 0 ? 0.45 : 0.16;
    osc.connect(g);
    g.connect(master);
    osc.start();
    return osc;
  });
  droneGain = master;
}

function stopDrone() {
  if (!ctx || !droneGain) return;
  const now = ctx.currentTime;
  const g = droneGain;
  const nodes = droneNodes;
  droneGain = null;
  droneNodes = [];
  g.gain.cancelScheduledValues(now);
  g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  setTimeout(() => {
    nodes.forEach((n) => {
      try {
        n.stop();
        n.disconnect();
      } catch {
        /* ignore */
      }
    });
    g.disconnect();
  }, 650);
}

export function isSoundOn() {
  return enabled;
}

export function toggleSound() {
  enabled = !enabled;
  if (enabled) {
    startDrone();
    playChime(587.33, 0.28);
  } else {
    stopDrone();
  }
  listeners.forEach((fn) => fn(enabled));
  return enabled;
}

export function subscribeSound(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function playChime(freq = 523.25, duration = 0.26) {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + duration);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playPortalSweep() {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const filter = ac.createBiquadFilter();
  const g = ac.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(110, now);
  osc.frequency.exponentialRampToValueAtTime(290, now + 0.55);
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(280, now);
  filter.frequency.exponentialRampToValueAtTime(1600, now + 0.45);
  filter.Q.value = 3;
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.04, now + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
  osc.connect(filter);
  filter.connect(g);
  g.connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.76);
}
