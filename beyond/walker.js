// World units are metres. Feet stay at fixed world coordinates during stance.
// Project each joint independently so the silhouette changes with the camera.
export function walk(c, project, z, stride, alpha, light) {
  const wave = Math.cos(stride * Math.PI),
    sway = Math.sin(stride * Math.PI);
  const hipY = 0.935 - 0.035 * wave ** 2;
  const root = 0.035 * sway;
  const point = (x, y, d) => project(root + x, y, d + z);
  const mid = point(0, hipY, 0);
  const S = mid.s;
  c.save();
  c.globalAlpha = alpha;
  const path = (pts, fill, edge, width = 0.005) => {
    c.beginPath();
    for (const [i, p] of pts.entries()) {
      if (p.length === 4) c.quadraticCurveTo(...p);
      else if (p.length === 6) c.bezierCurveTo(...p);
      else if (i) c.lineTo(...p);
      else c.moveTo(...p);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = width * S;
      c.stroke();
    }
  };
  const shade = (x, w, paint) => {
    const g = c.createLinearGradient(x - w, 0, x + w, 0);
    paint.forEach(([k, v]) => g.addColorStop(k, v));
    return g;
  };
  const coat = [
    [0, "#9ffffd"],
    [0.09, "#28758f"],
    [0.25, "#203055"],
    [0.6, "#0c1029"],
    [0.88, "#331b45"],
    [1, "#ff9c47"],
  ];
  const pants = [
    [0, "#76becc"],
    [0.11, "#15234a"],
    [0.45, "#0c0f27"],
    [0.86, "#100b1b"],
    [1, "#f97d36"],
  ];
  function limb(a, b, r1, r2, colors, edge) {
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const w = a.s * r1,
      v = b.s * r2;
    c.save();
    c.translate(a.x, a.y);
    c.rotate(ang - Math.PI / 2);
    path(
      [
        [-w, 0],
        [-w, -w * 0.96, w, -w * 0.96, w, 0],
        [w * 1.02, len * 0.5, v, len],
        [v, len + v * 0.54, -v, len + v * 0.54, -v, len],
        [-w * 0.95, len * 0.48, -w, 0],
      ],
      shade(0, w, colors),
      edge,
    );
    c.restore();
  }
  const legs = [];
  for (const side of [-1, 1]) {
    const time = stride + (side === 1 ? 1 : 0);
    const phase = time % 2,
      swing = Math.max(0, phase - 1);
    const u = swing * swing * (3 - 2 * swing);
    const footZ = (time - phase - 0.5 + (side === 1 ? 0 : 1) + 2 * u) * 0.64;
    const lift = Math.sin(swing * Math.PI);
    const height = 0.075 + 0.165 * lift;
    const reach = Math.hypot(hipY - height, footZ - z);
    const bend = Math.sqrt(Math.max(0, 0.454 ** 2 - reach ** 2 / 4));
    const knee = project(
      side * 0.105 + root * 0.45,
      (hipY + height) / 2 + (bend * (footZ - z)) / reach,
      (z + footZ) / 2 + (bend * (hipY - height)) / reach,
    );
    const ankle = project(side * 0.105, height, footZ);
    legs.push({
      hip: point(0.104 * side, hipY, 0.042 * side * wave),
      knee,
      ankle,
      footZ,
      lift,
    });
  }
  legs.sort((a, b) => b.footZ - a.footZ);
  for (const { hip, knee, ankle, footZ, lift } of legs) {
    const w = ankle.s * 0.082;
    c.beginPath();
    c.ellipse(
      ankle.x,
      ankle.y + ankle.s * 0.052,
      w,
      w * (0.55 + lift * 0.6),
      0,
      0,
      Math.PI * 2,
    );
    c.fillStyle = "#100e17";
    c.fill();
    c.strokeStyle = "#ac623b";
    c.lineWidth = 0.009 * S;
    c.stroke();
    limb(hip, knee, 0.104, 0.08, pants, "#422127");
    limb(knee, ankle, 0.083, 0.057, pants, "#512626");
  }
  // Each shoulder swings opposite its corresponding hip.
  const shoulderY = hipY + 0.554;
  for (const side of [-1, 1]) {
    const arc = -side * wave;
    const a = point(side * 0.217, shoulderY + 0.019 * side * sway, 0.077 * arc);
    const b = point(
      side * 0.292,
      shoulderY - 0.301 + 0.055 * arc ** 2,
      0.244 * arc,
    );
    const hand = point(
      side * 0.298,
      shoulderY - 0.57 + 0.094 * arc ** 2,
      0.405 * arc + 0.083,
    );
    limb(b, hand, 0.077, 0.051, coat, "#ffab59");
    limb(a, b, 0.091, 0.074, coat, "#ffb264");
    limb(
      hand,
      { ...hand, y: hand.y + 0.12 * hand.s },
      0.046,
      0.036,
      pants,
      "#ed9757",
    );
  }
  c.save();
  c.translate(mid.x, mid.y);
  c.scale(S, S);
  c.rotate(-sway * 0.039);
  const body = shade(0, 0.255, coat);
  c.lineWidth = 0.008;
  function shape(d, fill, edge) {
    const p = new Path2D(d);
    c.fillStyle = fill;
    c.fill(p);
    if (edge) {
      c.strokeStyle = edge;
      c.stroke(p);
    }
  }
  shape(
    "M-.18 .08 Q-.2 0 -.157 -.16 L-.232 -.382 Q-.33 -.59 -.145 -.61 L0 -.655 L.145 -.61 Q.33 -.59 .232 -.382 L.157 -.16 Q.2 0 .18 .08 Q0 .128 -.18 .08",
    body,
    "#f6b46c",
  );
  shape(
    "M-.17 -.08 L0 -.027 L.17 -.08 L.18 -.03 L0 .026 L-.18 -.03Z",
    "#be6d31",
  );
  shape("M-.075 -.59 L-.078 -.72 H.078 L.075 -.59 L0 -.51Z", "#172439");
  shape(
    "M-.107 -.757 C-.126 -.964 .126 -.964 .107 -.757 Q.097 -.64 0 -.635 Q-.097 -.64 -.107 -.757Z",
    shade(0, 0.114, coat),
    "#ffc071",
  );
  shape(
    "M-.09 -.718 L-.04 -.69 H.04 L.09 -.718 L.07 -.689 L.035 -.674 H-.035 L-.07 -.689Z",
    "#65fbff",
  );
  shape(
    "M-.261 -.548 L-.088 -.487 L-.142 -.433 L-.226 -.458Z M.261 -.548 L.088 -.487 L.142 -.433 L.226 -.458Z",
    "#3598ae",
  );
  shape(
    "M-.13 -.426 L-.032 -.307 L-.104 -.148 L.012 -.324 L.065 -.381 L.03 -.213 L.107 -.4Z",
    "#ba6728",
  );
  c.shadowColor = "#ff8a1c";
  c.shadowBlur = 0.06 * S;
  shape(
    "M.032 -.568 L.065 -.467 L.165 -.43 L.054 -.406 L-.066 -.204 L-.023 -.403 L-.144 -.453 L-.018 -.471Z",
    "#ffe07a",
  );
  c.shadowBlur = 0;
  shape(
    "M-.202 -.582 Q0 -.542 .202 -.582 L.095 -.638 Q0 -.592 -.095 -.638Z",
    "#ff8b35",
  );
  c.restore();
  c.restore();
}
