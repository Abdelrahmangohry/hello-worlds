const PLANETS = [
  {
    id: "mercury",
    name: "Mercury",
    tagline: "The swift sun-scorched world",
    size: 115,
    dotColor: "#9ca3af",
    gradient: "radial-gradient(circle at 32% 30%, #e5e7eb, #9ca3af 48%, #374151 90%)",
    glow: "0 0 38px rgba(156, 163, 175, 0.45), inset -18px -18px 32px rgba(0, 0, 0, 0.7)",
    hasRings: false,
    description:
      "Mercury is the smallest planet in our solar system and the closest to the Sun—zipping around its orbit in just 88 Earth days.",
    stats: {
      "Distance": "57.9M km",
      "Year Length": "88 Earth days",
      "Day Length": "59 Earth days",
      "Moons": "0"
    }
  },
  {
    id: "venus",
    name: "Venus",
    tagline: "Earth's shrouded greenhouse twin",
    size: 150,
    dotColor: "#fbbf24",
    gradient: "radial-gradient(circle at 32% 30%, #fef08a, #f59e0b 52%, #78350f 92%)",
    glow: "0 0 46px rgba(245, 158, 11, 0.5), inset -20px -20px 35px rgba(0, 0, 0, 0.65)",
    hasRings: false,
    description:
      "Wrapped in thick clouds of sulfuric acid, Venus traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.",
    stats: {
      "Distance": "108.2M km",
      "Year Length": "225 Earth days",
      "Surface Temp": "465 °C",
      "Moons": "0"
    }
  },
  {
    id: "earth",
    name: "Earth",
    tagline: "Our vibrant blue oasis in space",
    size: 156,
    dotColor: "#38bdf8",
    gradient: "radial-gradient(circle at 32% 28%, #bae6fd, #0284c7 45%, #15803d 68%, #0c4a6e 92%)",
    glow: "0 0 50px rgba(56, 189, 248, 0.55), inset -22px -22px 36px rgba(0, 0, 0, 0.68)",
    hasRings: false,
    description:
      "Earth is the only known world teeming with liquid oceans, breathable oxygen, and millions of living species protected by a magnetic shield.",
    stats: {
      "Distance": "149.6M km",
      "Year Length": "365.25 days",
      "Day Length": "24 hours",
      "Moons": "1"
    }
  },
  {
    id: "mars",
    name: "Mars",
    tagline: "The rusty Red Planet of giant canyons",
    size: 132,
    dotColor: "#ef4444",
    gradient: "radial-gradient(circle at 32% 30%, #fca5a5, #dc2626 50%, #450a0a 92%)",
    glow: "0 0 44px rgba(239, 68, 68, 0.5), inset -18px -18px 32px rgba(0, 0, 0, 0.7)",
    hasRings: false,
    description:
      "Home to Olympus Mons—the tallest volcano in the solar system—Mars is an icy desert world explored by rovers searching for ancient water and life.",
    stats: {
      "Distance": "227.9M km",
      "Year Length": "687 Earth days",
      "Day Length": "24.6 hours",
      "Moons": "2"
    }
  },
  {
    id: "jupiter",
    name: "Jupiter",
    tagline: "King of planets and colossal storms",
    size: 210,
    dotColor: "#fb923c",
    gradient:
      "repeating-linear-gradient(175deg, #fde68a 0px, #d97706 18px, #9a3412 34px, #fed7aa 50px)",
    glow: "0 0 60px rgba(251, 146, 60, 0.5), inset -28px -26px 46px rgba(0, 0, 0, 0.72)",
    hasRings: false,
    description:
      "Jupiter is a massive gas giant more than twice as massive as all other planets combined, famous for its swirling clouds and centuries-old Great Red Spot.",
    stats: {
      "Distance": "778.5M km",
      "Year Length": "11.9 Earth yrs",
      "Day Length": "9.9 hours",
      "Moons": "95"
    }
  },
  {
    id: "saturn",
    name: "Saturn",
    tagline: "The jewel of the solar system",
    size: 182,
    dotColor: "#eab308",
    gradient: "radial-gradient(circle at 35% 30%, #fef9c3, #eab308 55%, #713f12 92%)",
    glow: "0 0 54px rgba(234, 179, 8, 0.45), inset -24px -24px 40px rgba(0, 0, 0, 0.68)",
    hasRings: true,
    description:
      "Adorned with dazzling rings of ice and rock stretching hundreds of thousands of kilometers wide, Saturn is a gas giant light enough to float in a giant ocean.",
    stats: {
      "Distance": "1.43B km",
      "Year Length": "29.5 Earth yrs",
      "Day Length": "10.7 hours",
      "Moons": "146"
    }
  },
  {
    id: "uranus",
    name: "Uranus",
    tagline: "The sideways-spinning ice giant",
    size: 166,
    dotColor: "#22d3ee",
    gradient: "radial-gradient(circle at 32% 30%, #cffafe, #06b6d4 55%, #164e63 92%)",
    glow: "0 0 48px rgba(34, 211, 238, 0.48), inset -22px -22px 36px rgba(0, 0, 0, 0.65)",
    hasRings: false,
    description:
      "Tilted nearly 98 degrees on its side, Uranus rolls around the Sun like a glowing cyan marble made of water, methane, and ammonia ices.",
    stats: {
      "Distance": "2.87B km",
      "Year Length": "84 Earth yrs",
      "Day Length": "17.2 hours",
      "Moons": "28"
    }
  },
  {
    id: "neptune",
    name: "Neptune",
    tagline: "The supersonic windswept frontier",
    size: 164,
    dotColor: "#3b82f6",
    gradient: "radial-gradient(circle at 32% 30%, #93c5fd, #2563eb 52%, #1e1b4b 92%)",
    glow: "0 0 50px rgba(59, 130, 246, 0.55), inset -22px -22px 36px rgba(0, 0, 0, 0.7)",
    hasRings: false,
    description:
      "Dark, cold, and whipped by supersonic winds exceeding 2,000 km/h, Neptune is the most distant major planet orbiting our Sun.",
    stats: {
      "Distance": "4.50B km",
      "Year Length": "165 Earth yrs",
      "Day Length": "16.1 hours",
      "Moons": "16"
    }
  }
];

function createStars() {
  const container = document.getElementById("starfield");
  for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");
    star.className = "star";
    const size = (Math.random() * 2.4 + 1).toFixed(1);
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.setProperty("--dur", `${(Math.random() * 3 + 2).toFixed(1)}s`);
    container.appendChild(star);
  }
}

function selectPlanet(planetId) {
  const planet = PLANETS.find((p) => p.id === planetId) || PLANETS[2];

  document.querySelectorAll(".planet-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.planet === planet.id);
  });

  const visual = document.getElementById("planet-visual");
  const ring = document.getElementById("planet-ring");
  visual.style.width = `${planet.size}px`;
  visual.style.height = `${planet.size}px`;
  visual.style.background = planet.gradient;
  visual.style.boxShadow = planet.glow;
  ring.style.display = planet.hasRings ? "block" : "none";
  if (planet.id === "uranus") {
    ring.style.display = "block";
    ring.style.border = "5px solid rgba(165, 243, 252, 0.35)";
    ring.style.boxShadow = "none";
    ring.style.transform = "translate(-50%, -50%) rotateX(70deg) rotateZ(78deg)";
  } else if (planet.hasRings) {
    ring.style.border = "14px solid rgba(234, 179, 8, 0.55)";
    ring.style.boxShadow = "0 0 0 5px rgba(253, 224, 71, 0.22)";
    ring.style.transform = "translate(-50%, -50%) rotateX(68deg) rotateZ(-16deg)";
  }

  document.getElementById("planet-greeting").textContent = `Hello, ${planet.name}!`;
  document.getElementById("planet-tagline").textContent = planet.tagline;
  document.getElementById("planet-description").textContent = planet.description;

  const statsEl = document.getElementById("planet-stats");
  statsEl.innerHTML = "";
  Object.entries(planet.stats).forEach(([label, value]) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    card.append(dt, dd);
    statsEl.appendChild(card);
  });
}

function init() {
  createStars();
  const btnContainer = document.getElementById("planet-buttons");
  PLANETS.forEach((planet) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "planet-btn";
    btn.dataset.planet = planet.id;

    const dot = document.createElement("span");
    dot.className = "btn-dot";
    dot.style.background = planet.dotColor;

    const label = document.createElement("span");
    label.textContent = planet.name;

    btn.append(dot, label);
    btn.addEventListener("click", () => selectPlanet(planet.id));
    btnContainer.appendChild(btn);
  });

  selectPlanet("earth");
}

document.addEventListener("DOMContentLoaded", init);
