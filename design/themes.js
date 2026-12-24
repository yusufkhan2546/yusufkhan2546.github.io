const layouts = [
  [
    "desk",
    "Cloud Desk",
    "Open project files, browse service panels and filter credentials by year.",
  ],
  [
    "journal",
    "Field Journal",
    "Scroll through illustrated chapters, case studies and a career timeline.",
  ],
  [
    "arcade",
    "Clay Arcade",
    "Explore project levels, collectable-style credentials and a developer console.",
  ],
];
const themes = [
  ["clay", "Lavender Clay", "Soft gradients and a floating clay portrait."],
  [
    "orbit",
    "Midnight Orbit",
    "A starry sky with neon rings and luminous controls.",
  ],
  ["pop", "Mango Pop", "Bold outlines, offset shadows and a sticker portrait."],
  [
    "paper",
    "Editorial",
    "A warm, print-inspired layout with a photographic portrait.",
  ],
  [
    "mint",
    "Mint Bento",
    "A modular dashboard with a dedicated tile for each metric.",
  ],
  [
    "rose",
    "Strawberry Milk",
    "A centered clay portrait, scalloped colors and pill buttons.",
  ],
  [
    "studio",
    "Cobalt Studio",
    "Oversized typography and a split blue and ivory canvas.",
  ],
];
const theme = new URLSearchParams(location.search).get("theme");
if (document.querySelector("#choices")) {
  const choices = document.querySelector("#choices");
  const sections = ["Home", "Projects", "Credentials", "Services"];
  const switcher = document.getElementById("switch");
  function compare() {
    const current =
      sections.find((x) => x.toLowerCase() === location.hash.slice(1)) ||
      "Home";
    const section = current.toLowerCase();
    switcher
      .querySelectorAll("button")
      .forEach((btn) =>
        btn.setAttribute("aria-pressed", btn.textContent === current),
      );
    choices.innerHTML = layouts
      .map(
        ([id, title, description], i) => `
 <a href="explore.html?layout=${id}#${section}"><img src="design/previews/${id}${section === "home" ? "" : "-" + section}.webp" alt="${title} · ${current}"><h2>0${i + 1} &nbsp; ${title} ↗</h2><p>${description}</p></a>`,
      )
      .join("");
  }
  for (const section of sections) {
    const btn = document.createElement("button");
    btn.textContent = section;
    btn.onclick = () => (location.hash = section.toLowerCase());
    switcher.append(btn);
  }
  addEventListener("hashchange", compare);
  compare();
  document.getElementById("originals").innerHTML = themes
    .map(
      ([id, title, description]) => `
 <a href="clay.html?theme=${id}"><img loading="lazy" src="design/previews/${id}.webp" alt=""><h2>${title} ↗</h2><p>${description}</p></a>`,
    )
    .join("");
} else if (themes.some(([id]) => id === theme)) {
  document.body.classList.add(theme);
  const hero = document.querySelector(".hero"),
    img = hero.querySelector("img");
  const art = document.createElement("div");
  art.className = "art";
  if (theme !== "clay") {
    img.replaceWith(art);
    art.append(img);
  }
  if (["paper", "studio"].includes(theme)) {
    img.src = "src/images/YusufNewPotrait.png";
    img.alt = "Yusuf Khan";
    hero.querySelector("h1").firstChild.remove();
  }
  if (theme === "mint") {
    const tiles = document.querySelector(".stats");
    hero.append(tiles);
  }
  const back = document.createElement("a");
  back.href = "designs.html";
  back.className = "compare";
  back.textContent = "← All designs";
  document.body.append(back);
}
const spaceGallery = document.querySelector("#spaceGallery");
if (spaceGallery) {
  const collection = [
    [
      "cyber",
      "Event Horizon",
      "A reactive plasma orb, star field and decoding typography.",
    ],
    [
      "glass",
      "Celestial Glass",
      "Frosted panels above a valley on a distant moon.",
    ],
    ["neon", "Neon Drive", "A neon highway beneath a striped sun."],
    [
      "spatial",
      "Orbital Atlas",
      "Choose a planet to open a section of the portfolio.",
    ],
    [
      "nova",
      "Clay Arcade Nova",
      "Explore all seven destinations to light up the stars.",
    ],
  ];
  spaceGallery.innerHTML = collection
    .map(
      ([id, title, caption]) =>
        `<a href="space.html?theme=${id}"><img src="design/previews/${id}.webp" alt=""><h2>${title} ↗</h2><p>${caption}</p></a>`,
    )
    .join("");
}
