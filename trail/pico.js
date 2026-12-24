import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// A small free-flying service robot. Local Y is up and +Z faces the visitor.
export function pico(canvas, mode, control) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(31, 1, 0.1, 60);
  camera.position.set(0, 0, 10);
  const pm = new T.PMREMGenerator(renderer),
    room = new RoomEnvironment();
  const env = pm.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.84;
  room.dispose();
  pm.dispose();
  const group = (parent, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  };
  function material(color, metalness = 0.18, roughness = 0.32) {
    return new T.MeshStandardMaterial({ color, metalness, roughness });
  }
  const shell = material(0xf2f6fd, 0.26, 0.28),
    metal = material(0x485364, 0.87, 0.29),
    rubber = material(0x10182a, 0.45),
    glass = material(0x020913, 0.52, 0.15);
  const paint = material(
    mode === "mars" ? 0xff5721 : mode === "lab" ? 0x1943ff : 0xff6717,
    0.38,
    0.24,
  );
  const light = new T.MeshBasicMaterial({
    color: mode === "mars" ? 0xffdc99 : 0x73faff,
  });
  function mesh(parent, geo, mat, x, y, z) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const box = (p, m, x, y, z, w, h, d, r = 0.08) =>
    mesh(p, new RoundedBoxGeometry(w, h, d, 4, r), m, x, y, z);
  const ball = (p, m, x, y, z, r) =>
    mesh(p, new T.SphereGeometry(r, 32, 24), m, x, y, z);
  const disk = (p, m, x, y, z, r, l, axis = "y") => {
    const a = mesh(p, new T.CylinderGeometry(r, r, l, 48), m, x, y, z);
    if (axis === "x") a.rotation.z = Math.PI / 2;
    if (axis === "z") a.rotation.x = Math.PI / 2;
    return a;
  };
  const root = group(scene),
    head = group(root, 0, 0.59),
    body = group(root, 0, -0.8);
  box(head, shell, 0, 0, 0, 2.45, 1.67, 1.68, 0.66);
  box(head, rubber, 0, -0.02, 0.357, 2.29, 1.45, 1.21, 0.59);
  box(head, metal, 0, -0.02, 0.415, 2.23, 1.39, 1.15, 0.56);
  box(head, glass, 0, -0.02, 0.46, 2.18, 1.33, 1.13, 0.54);
  light.toneMapped = false;
  const eyes = [];
  for (const side of [-1, 1]) {
    const eye = box(
      head,
      light,
      0.41 * side,
      0.02,
      1.034,
      0.155,
      0.38,
      0.065,
      0.075,
    );
    eyes.push(eye);
    for (let j = 0; j < 3; j++)
      box(
        head,
        paint,
        side * (0.61 + j * 0.066),
        -0.21,
        1.014,
        0.035,
        0.068,
        0.042,
        0.015,
      ).rotation.z = -0.28;
    disk(head, rubber, side * 1.17, 0.02, -0.07, 0.43, 0.19, "x");
    disk(head, paint, side * 1.255, 0.02, -0.07, 0.4, 0.18, "x");
    disk(head, shell, side * 1.355, 0.02, -0.07, 0.32, 0.06, "x");
    disk(head, metal, side * 1.39, 0.02, -0.07, 0.2, 0.025, "x");
    disk(head, light, side * 1.406, 0.02, -0.07, 0.12, 0.022, "x");
  }
  const smile = new T.QuadraticBezierCurve3(
    new T.Vector3(-0.152, -0.124, 1.04),
    new T.Vector3(0, -0.29, 1.04),
    new T.Vector3(0.152, -0.124, 1.04),
  );
  mesh(head, new T.TubeGeometry(smile, 24, 0.023, 8, false), light, 0, 0, 0);
  const antenna = group(head, -0.69, 0.7, -0.13);
  disk(antenna, metal, 0, 0.21, 0, 0.033, 0.48);
  disk(antenna, paint, 0, 0.07, 0, 0.107, 0.16);
  ball(antenna, paint, 0, 0.47, 0, 0.11);
  ball(antenna, light, 0, 0.488, 0.02, 0.091);
  disk(body, rubber, 0, 0.58, 0, 0.44, 0.38);
  box(body, rubber, 0, 0, -0.42, 1.39, 1.05, 0.84, 0.32);
  box(body, shell, 0, 0, 0, 1.53, 1.15, 1.21, 0.42);
  box(body, metal, 0, 0.08, 0.585, 0.78, 0.37, 0.11, 0.08);
  box(body, rubber, 0, 0.08, 0.645, 0.707, 0.31, 0.048, 0.075);
  const label = document.createElement("canvas");
  label.width = 256;
  label.height = 100;
  const c = label.getContext("2d");
  c.fillStyle = "white";
  c.font = "bold 74px monospace";
  c.textAlign = "center";
  c.fillText("YK·01", 128, 76);
  const map = new T.CanvasTexture(label);
  mesh(
    body,
    new T.PlaneGeometry(0.6, 0.23),
    new T.MeshBasicMaterial({ map, transparent: true }),
    0,
    0.08,
    0.674,
  );
  for (let j = -1; j < 2; j++)
    box(
      body,
      j ? rubber : paint,
      j * 0.108,
      -0.252,
      0.598,
      0.065,
      0.118,
      0.04,
      0.015,
    );
  disk(body, metal, 0, -0.553, 0, 0.496, 0.18);
  disk(body, paint, 0, -0.641, 0, 0.473, 0.09);
  disk(body, rubber, 0, -0.715, 0, 0.4, 0.09);
  disk(body, light, 0, -0.777, 0, 0.321, 0.056);
  const flame = mesh(
    body,
    new T.ConeGeometry(0.26, 0.67, 48, 1, true),
    new T.MeshBasicMaterial({
      color: 0x60eafa,
      transparent: true,
      opacity: 0.33,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
    }),
    0,
    -1.14,
    0,
  );
  flame.rotation.z = Math.PI;
  const arms = [];
  for (const s of [-1, 1]) {
    const shoulder = group(body, s * 0.769, 0.19, 0);
    ball(shoulder, metal, 0, 0, 0, 0.229);
    box(shoulder, shell, 0, -0.27, 0, 0.36, 0.56, 0.42, 0.165);
    const elbow = group(shoulder, 0, -0.52, 0);
    ball(elbow, rubber, 0, 0, 0, 0.18);
    disk(elbow, paint, 0, -0.14, 0, 0.212, 0.11);
    box(elbow, shell, 0, -0.344, 0, 0.46, 0.46, 0.49, 0.17);
    const hand = group(elbow, 0, -0.6, 0);
    box(hand, metal, 0, -0.065, 0, 0.387, 0.266, 0.238, 0.1);
    const fingers = [];
    for (let j = -1; j <= 1; j++)
      fingers.push(
        box(hand, shell, j * 0.139, -0.26, 0, 0.121, 0.29, 0.16, 0.059),
      );
    box(
      hand,
      shell,
      s * 0.209,
      -0.107,
      0.059,
      0.123,
      0.245,
      0.158,
      0.06,
    ).rotation.z = s * 0.56;
    arms.push({ shoulder, elbow, hand, fingers });
  }
  for (const [x, y, z, color, power] of [
    [-4, 6, 4, 0xfff4e8, 2.2],
    [3, 1, -2, 0x79bfff, 4],
    [0, -3, 1, 0x68cdff, 1.05],
  ]) {
    const lamp = new T.DirectionalLight(color, power);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  let x = 0,
    y = 0,
    raf,
    last = 0,
    time = 0,
    change = -10,
    old = 0,
    wave = 0;
  const mouse = (e) => {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  };
  const waveAt = () => {
    wave = time;
  };
  const resize = () => {
    const w = Math.min(
      960,
      Math.ceil(canvas.clientWidth * Math.min(devicePixelRatio, 1.75)),
    );
    renderer.setSize(w, w, false);
    renderer.render(scene, camera);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  window.addEventListener("pointermove", mouse);
  canvas.addEventListener("click", waveAt);
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const { stop, step } = control.current;
    if (now - last < 1000 / 45) return;
    const dt = Math.min((now - last) * 0.001, 0.14);
    last = now;
    if (step !== old) {
      change = time;
      old = step;
      wave = time;
    }
    if (!stop) time += dt;
    if (stop && control.current.drawn === step) return;
    control.current.drawn = stop ? step : null;
    const t = stop ? 3 : time,
      sin = Math.sin;
    const arrival = stop ? 0 : Math.pow(Math.max(0, 1 - t / 1.2), 3);
    const fly = stop ? 0 : Math.max(0, 1 - (t - change) / 1.05);
    const pulse = sin(fly * Math.PI);
    root.position.set(
      arrival * 4.9 - pulse * 0.64,
      0.08 + sin(t * 2) * 0.11 - arrival * 2 + pulse * 0.48,
      -arrival * 4 - pulse * 1.4,
    );
    root.rotation.set(
      -0.065 + sin(t) * 0.05 + arrival * 0.46,
      (step ? 0.25 : -0.26) + sin(t * 0.88) * 0.07 + arrival * 4 + pulse * 0.8,
      0.09 + sin(t * 1.15) * 0.072 + arrival * 0.6 - pulse * 0.36,
    );
    const mix = stop ? 1 : 1 - Math.exp(-dt * 5);
    head.rotation.y +=
      ((stop ? 0 : x * 0.87) + sin(t) * 0.05 - head.rotation.y) * mix;
    head.rotation.x +=
      ((stop ? 0 : y * 0.7) + sin(t * 1.4) * 0.06 - head.rotation.x) * mix;
    head.rotation.z = 0.035 * sin(t * 1.65) - 0.08;
    antenna.rotation.z = 0.22 + 0.055 * sin(t * 3);
    const blink = stop
      ? 1
      : Math.min(1, Math.abs((t % 4.36) - 3.9) * 10 + 0.06);
    eyes.forEach((e) => (e.scale.y = blink));
    flame.scale.y = 1 + pulse * 1.4 + 0.11 * sin(t * 20);
    flame.position.y = -0.8 - 0.33 * flame.scale.y;
    arms.forEach(({ shoulder, elbow, hand, fingers }, i) => {
      const s = i ? 1 : -1,
        age = t - wave;
      const greet =
        i && !step
          ? stop
            ? 1
            : Math.max(0, Math.min(1, (4.2 - age) * 2, age * 3))
          : 0;
      const point = i && step ? 1 : 0;
      shoulder.rotation.z =
        s *
        (0.39 +
          0.12 * sin(t * 2 + i) +
          greet * 0.84 +
          point * 0.93 +
          pulse * 0.48);
      elbow.rotation.z =
        s * (0.07 + greet * (1.28 + 0.31 * sin(t * 6)) + point * 0.32);
      elbow.rotation.x = -0.29;
      hand.rotation.z = greet * 0.43 * sin(t * 6) + s * 0.08;
      fingers.forEach((f, j) => {
        f.rotation.x = point && j !== 1 ? -1.4 : 0.12;
        f.rotation.z = greet * (j - 1) * 0.26;
      });
    });
    renderer.render(scene, camera);
  }
  frame(0);
  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("pointermove", mouse);
    canvas.removeEventListener("click", waveAt);
    scene.traverse((m) => {
      m.geometry?.dispose();
      m.material?.dispose();
    });
    map.dispose();
    env.dispose();
    renderer.dispose();
  };
}
