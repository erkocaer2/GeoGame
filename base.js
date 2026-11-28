/* ==========================================================================
   GEOFOG — GMT 458 Web GIS, Assignment 2: GeoGame
   Libraries: Leaflet.js (Esri basemaps) + HTML5 Canvas + Chart.js
   ========================================================================== */

// 1. DATASET — 42 regions as a GeoJSON FeatureCollection (14 easy, 14 medium, 14 hard)
const GEOFOG_GEOJSON = {
  type: "FeatureCollection",
  features: [
    // --- EASY (14) ---
    { type: "Feature", properties: { id: 1, name: "Italian Peninsula", difficulty: "easy", zoom: 6, fact: "A boot-shaped peninsula reaching into the Mediterranean, with the Tyrrhenian Sea to the west and the Adriatic to the east." }, geometry: { type: "Point", coordinates: [12.8, 42.3] } },
    { type: "Feature", properties: { id: 2, name: "Japanese Archipelago", difficulty: "easy", zoom: 6, fact: "An arc of islands (Honshu, Hokkaido, Kyushu and Shikoku) lying on the Pacific Ring of Fire." }, geometry: { type: "Point", coordinates: [138.2, 36.2] } },
    { type: "Feature", properties: { id: 3, name: "Great Britain & Ireland", difficulty: "easy", zoom: 6, fact: "The British Isles of north-west Europe, separated from the mainland by the English Channel." }, geometry: { type: "Point", coordinates: [-2.8, 54.0] } },
    { type: "Feature", properties: { id: 4, name: "Türkiye (Anatolia)", difficulty: "easy", zoom: 6, fact: "A peninsula ringed by the Black, Aegean and Mediterranean seas; its straits link Asia and Europe." }, geometry: { type: "Point", coordinates: [35.0, 39.0] } },
    { type: "Feature", properties: { id: 5, name: "Australia", difficulty: "easy", zoom: 4, fact: "The smallest continent, between the Indian and Pacific oceans, and the only country that covers an entire continent." }, geometry: { type: "Point", coordinates: [134.0, -25.5] } },
    { type: "Feature", properties: { id: 6, name: "Cyprus", difficulty: "easy", zoom: 8, fact: "The third-largest island in the Mediterranean, known for the Karpas Peninsula reaching to the north-east." }, geometry: { type: "Point", coordinates: [33.4, 35.1] } },
    { type: "Feature", properties: { id: 7, name: "Bosphorus Strait", difficulty: "easy", zoom: 11, fact: "A winding waterway about 30 km long that joins the Black Sea to the Sea of Marmara." }, geometry: { type: "Point", coordinates: [29.06, 41.12] } },
    { type: "Feature", properties: { id: 8, name: "Iceland", difficulty: "easy", zoom: 7, fact: "A volcanic North Atlantic island with fjord-cut coasts and large ice caps." }, geometry: { type: "Point", coordinates: [-19.0, 64.9] } },
    { type: "Feature", properties: { id: 9, name: "Greenland", difficulty: "easy", zoom: 4, fact: "The world's largest island, between the Arctic and Atlantic oceans, mostly covered by an ice sheet." }, geometry: { type: "Point", coordinates: [-42.0, 72.0] } },
    { type: "Feature", properties: { id: 10, name: "Indian Subcontinent", difficulty: "easy", zoom: 5, fact: "A vast triangular landmass between the Arabian Sea and the Bay of Bengal." }, geometry: { type: "Point", coordinates: [79.0, 21.0] } },
    { type: "Feature", properties: { id: 11, name: "Arabian Peninsula", difficulty: "easy", zoom: 5, fact: "The largest peninsula in the world by area, between the Red Sea and the Persian Gulf." }, geometry: { type: "Point", coordinates: [45.0, 23.5] } },
    { type: "Feature", properties: { id: 12, name: "Black Sea", difficulty: "easy", zoom: 6, fact: "An inland sea bounded by Crimea to the north and Anatolia to the south, linked to the Mediterranean through two straits." }, geometry: { type: "Point", coordinates: [34.0, 43.2] } },
    { type: "Feature", properties: { id: 13, name: "Iberian Peninsula", difficulty: "easy", zoom: 6, fact: "Home to Spain and Portugal; its southern tip almost touches Africa at the Strait of Gibraltar." }, geometry: { type: "Point", coordinates: [-4.0, 40.2] } },
    { type: "Feature", properties: { id: 14, name: "Horn of Africa (Somalia)", difficulty: "easy", zoom: 6, fact: "An East African peninsula that juts east between the Gulf of Aden and the Indian Ocean." }, geometry: { type: "Point", coordinates: [48.0, 8.5] } },

    // --- MEDIUM (14) ---
    { type: "Feature", properties: { id: 15, name: "Greece & the Aegean Islands", difficulty: "medium", zoom: 7, fact: "With the Peloponnese and hundreds of islands, one of the most indented coastlines in Europe." }, geometry: { type: "Point", coordinates: [23.8, 38.2] } },
    { type: "Feature", properties: { id: 16, name: "Madagascar", difficulty: "medium", zoom: 6, fact: "The world's fourth-largest island, separated from Africa by the Mozambique Channel." }, geometry: { type: "Point", coordinates: [46.8, -19.0] } },
    { type: "Feature", properties: { id: 17, name: "New Zealand", difficulty: "medium", zoom: 6, fact: "A southern-hemisphere island nation made up of the North and South Islands, split by Cook Strait." }, geometry: { type: "Point", coordinates: [172.5, -41.5] } },
    { type: "Feature", properties: { id: 18, name: "Cuba", difficulty: "medium", zoom: 7, fact: "The largest Caribbean island, long and narrow on an east–west axis at the mouth of the Gulf of Mexico." }, geometry: { type: "Point", coordinates: [-79.5, 21.8] } },
    { type: "Feature", properties: { id: 19, name: "Florida Peninsula (USA)", difficulty: "medium", zoom: 7, fact: "A low-lying peninsula reaching south between the Atlantic Ocean and the Gulf of Mexico." }, geometry: { type: "Point", coordinates: [-81.8, 27.8] } },
    { type: "Feature", properties: { id: 20, name: "Nile Delta (Egypt)", difficulty: "medium", zoom: 8, fact: "The fertile, fan-shaped alluvial plain the Nile builds before it reaches the Mediterranean." }, geometry: { type: "Point", coordinates: [31.1, 30.8] } },
    { type: "Feature", properties: { id: 21, name: "Dardanelles Strait", difficulty: "medium", zoom: 10, fact: "A strategic strait between the Gallipoli and Biga peninsulas, linking the Aegean to the Sea of Marmara." }, geometry: { type: "Point", coordinates: [26.48, 40.18] } },
    { type: "Feature", properties: { id: 22, name: "Red Sea", difficulty: "medium", zoom: 6, fact: "A narrow sea along the tectonic rift between Africa and the Arabian Peninsula." }, geometry: { type: "Point", coordinates: [38.5, 20.5] } },
    { type: "Feature", properties: { id: 23, name: "Scandinavian Peninsula", difficulty: "medium", zoom: 5, fact: "Covers Norway and Sweden, with deep fjords on the Atlantic side and the Baltic coast on the other." }, geometry: { type: "Point", coordinates: [15.5, 62.5] } },
    { type: "Feature", properties: { id: 24, name: "Korean Peninsula", difficulty: "medium", zoom: 7, fact: "Extends south from East Asia between the Yellow Sea and the Sea of Japan." }, geometry: { type: "Point", coordinates: [127.5, 36.5] } },
    { type: "Feature", properties: { id: 25, name: "Caspian Sea", difficulty: "medium", zoom: 6, fact: "The world's largest enclosed body of water, on the border between Europe and Asia." }, geometry: { type: "Point", coordinates: [50.8, 41.8] } },
    { type: "Feature", properties: { id: 26, name: "Lake Van", difficulty: "medium", zoom: 9, fact: "Türkiye's largest lake, a soda lake formed when lava from Mount Nemrut dammed its outlet." }, geometry: { type: "Point", coordinates: [42.9, 38.6] } },
    { type: "Feature", properties: { id: 27, name: "Sea of Marmara", difficulty: "medium", zoom: 8, fact: "An inland sea between the Bosphorus and the Dardanelles, home to the Kapıdağ Peninsula." }, geometry: { type: "Point", coordinates: [28.2, 40.7] } },
    { type: "Feature", properties: { id: 28, name: "Strait of Gibraltar", difficulty: "medium", zoom: 9, fact: "Joins the Atlantic to the Mediterranean; the narrowest sea gap between Europe and Africa." }, geometry: { type: "Point", coordinates: [-5.5, 36.0] } },

    // --- HARD (14) ---
    { type: "Feature", properties: { id: 29, name: "Sri Lanka", difficulty: "hard", zoom: 8, fact: "A teardrop-shaped Indian Ocean island south-east of India." }, geometry: { type: "Point", coordinates: [80.7, 7.8] } },
    { type: "Feature", properties: { id: 30, name: "Sicily", difficulty: "hard", zoom: 8, fact: "The largest Mediterranean island, triangular in shape and separated from mainland Italy by the Strait of Messina." }, geometry: { type: "Point", coordinates: [14.1, 37.6] } },
    { type: "Feature", properties: { id: 31, name: "Taiwan", difficulty: "hard", zoom: 8, fact: "A mountainous, leaf-shaped Pacific island between the East and South China seas." }, geometry: { type: "Point", coordinates: [121.0, 23.7] } },
    { type: "Feature", properties: { id: 32, name: "Crimean Peninsula", difficulty: "hard", zoom: 8, fact: "A diamond-shaped peninsula on the north shore of the Black Sea, bordering the Sea of Azov." }, geometry: { type: "Point", coordinates: [34.1, 45.3] } },
    { type: "Feature", properties: { id: 33, name: "Baja California (Mexico)", difficulty: "hard", zoom: 6, fact: "A slender peninsula running about 1,200 km between the Pacific and the Gulf of California." }, geometry: { type: "Point", coordinates: [-112.5, 27.5] } },
    { type: "Feature", properties: { id: 34, name: "Crete", difficulty: "hard", zoom: 9, fact: "A long east–west island that marks the southern edge of the Aegean Sea." }, geometry: { type: "Point", coordinates: [24.9, 35.2] } },
    { type: "Feature", properties: { id: 35, name: "Sardinia", difficulty: "hard", zoom: 8, fact: "The second-largest Mediterranean island, west of the Tyrrhenian Sea, with a nearly rectangular outline." }, geometry: { type: "Point", coordinates: [9.0, 40.0] } },
    { type: "Feature", properties: { id: 36, name: "Corsica", difficulty: "hard", zoom: 9, fact: "A French island just north of Sardinia, with a steep, mountainous coastline." }, geometry: { type: "Point", coordinates: [9.1, 42.1] } },
    { type: "Feature", properties: { id: 37, name: "Lake Tuz (Central Anatolia)", difficulty: "hard", zoom: 9, fact: "A tectonic salt lake where Ankara, Konya and Aksaray meet; its outline changes as the water retreats each summer." }, geometry: { type: "Point", coordinates: [33.4, 38.75] } },
    { type: "Feature", properties: { id: 38, name: "Kamchatka Peninsula", difficulty: "hard", zoom: 6, fact: "A volcanic peninsula in Russia's Far East, between the Sea of Okhotsk and the Pacific." }, geometry: { type: "Point", coordinates: [160.0, 56.5] } },
    { type: "Feature", properties: { id: 39, name: "Yucatán Peninsula", difficulty: "hard", zoom: 7, fact: "Separates the Gulf of Mexico from the Caribbean; its north is dotted with limestone sinkholes (cenotes)." }, geometry: { type: "Point", coordinates: [-89.0, 19.8] } },
    { type: "Feature", properties: { id: 40, name: "Strait of Hormuz", difficulty: "hard", zoom: 8, fact: "A sharply curving sea passage linking the Persian Gulf to the Gulf of Oman." }, geometry: { type: "Point", coordinates: [56.3, 26.6] } },
    { type: "Feature", properties: { id: 41, name: "Sinai Peninsula & Suez", difficulty: "hard", zoom: 8, fact: "A triangular land bridge between Africa and Asia, framed by the gulfs of Suez and Aqaba." }, geometry: { type: "Point", coordinates: [33.5, 29.8] } },
    { type: "Feature", properties: { id: 42, name: "Isthmus of Panama", difficulty: "hard", zoom: 8, fact: "A narrow, winding strip of land joining North and South America between the Caribbean and the Pacific." }, geometry: { type: "Point", coordinates: [-79.8, 9.0] } }
  ]
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Colour tokens shared by canvas, Leaflet, Chart.js and the globe.
// They are read from the CSS custom properties, so both themes stay in one place (style.css).
const COLORS = {};
const TOKEN_MAP = {
  ink: "--ink",
  ink2: "--ink-2",
  rule: "--rule-strong",
  card: "--card",
  accent: "--accent",
  ok: "--ok",
  fog: "--fog",
  fogGrid: "--fog-grid",
  fogGridMajor: "--fog-grid-major",
  fogMark: "--fog-mark",
  chartGrid: "--chart-grid",
  globeBase: "--globe-base",
  globeShade: "--globe-shade",
  globeDots: "--globe-dots",
  globeAtmo: "--globe-atmo"
};
function readThemeTokens() {
  const cs = getComputedStyle(document.documentElement);
  Object.entries(TOKEN_MAP).forEach(([key, prop]) => {
    COLORS[key] = cs.getPropertyValue(prop).trim();
  });
}
readThemeTokens();

function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// "42.30° N · 12.80° E"
function formatLatLng(lat, lng) {
  const wrapped = L.latLng(lat, lng).wrap();
  const ns = wrapped.lat >= 0 ? "N" : "S";
  const ew = wrapped.lng >= 0 ? "E" : "W";
  return `${Math.abs(wrapped.lat).toFixed(2)}° ${ns} · ${Math.abs(wrapped.lng).toFixed(2)}° ${ew}`;
}

// 2. CLOSURE #1: Web Audio sound engine (no audio files needed)
function createSoundFX() {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function beep(freq, duration, type = "sine", gainVal = 0.08, endFreq = null) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, ac.currentTime + duration);
    gain.gain.setValueAtTime(gainVal, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + duration);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    radarPing() {
      beep(520, 0.14, "sine", 0.07, 260);
    },
    correct() {
      beep(540, 0.11, "triangle", 0.09);
      setTimeout(() => beep(780, 0.16, "triangle", 0.09), 90);
    },
    wrong() {
      beep(210, 0.24, "sawtooth", 0.06, 130);
    }
  };
}

// 3. CLOSURE #2: Leaderboard store (localStorage)
function createLeaderboardStore() {
  const LB_KEY = "geofog_leaderboard_v2";
  const USER_KEY = "geofog_last_user_v2";

  function load() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LB_KEY));
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return {
    getLastUsername() {
      try {
        return localStorage.getItem(USER_KEY) || "";
      } catch {
        return "";
      }
    },
    setLastUsername(name) {
      try {
        localStorage.setItem(USER_KEY, name);
      } catch {
        /* storage unavailable: ignore */
      }
    },
    addEntry({ username, score, accuracy, avgScans }) {
      const entry = { id: Date.now(), username, score, accuracy, avgScans };
      const list = [...load(), entry]
        .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
        .slice(0, 10);
      try {
        localStorage.setItem(LB_KEY, JSON.stringify(list));
      } catch {
        /* storage unavailable: keep the in-memory list */
      }
      return { list, entryId: entry.id };
    },
    getTop() {
      return load();
    },
    getHighScore() {
      const list = load();
      return list.length ? list[0].score : 0;
    },
    clear() {
      try {
        localStorage.removeItem(LB_KEY);
      } catch {
        /* ignore */
      }
    }
  };
}

// 4. CLOSURE #3: Game engine (state, no-repeat deck, scoring)
function createGameEngine() {
  const MAX_ROUNDS = 10;
  const MAX_LIVES = 3;

  let playerName = "";
  let score = 0;
  let lives = MAX_LIVES;
  let streak = 0;
  let currentRound = 0;
  let deck = [];
  let history = [];
  let lastGameIds = new Set();

  // Prefer regions that did not appear in the previous game
  function pickFresh(items, count) {
    const fresh = fisherYatesShuffle(items.filter((f) => !lastGameIds.has(f.properties.id)));
    const repeated = fisherYatesShuffle(items.filter((f) => lastGameIds.has(f.properties.id)));
    return [...fresh, ...repeated].slice(0, count);
  }

  return {
    init(username) {
      playerName = username;
      score = 0;
      lives = MAX_LIVES;
      streak = 0;
      currentRound = 0;
      history = [];

      const pool = GEOFOG_GEOJSON.features;
      const easy = pickFresh(pool.filter((f) => f.properties.difficulty === "easy"), 3);
      const medium = pickFresh(pool.filter((f) => f.properties.difficulty === "medium"), 4);
      const hard = pickFresh(pool.filter((f) => f.properties.difficulty === "hard"), 3);

      deck = [...easy, ...medium, ...hard].slice(0, MAX_ROUNDS);
      lastGameIds = new Set(deck.map((f) => f.properties.id));
    },

    getCurrentFeature() {
      return deck[currentRound];
    },

    getRoundConfig() {
      if (currentRound < 3) return { tier: "easy", label: "Easy", duration: 25, maxScans: 5, radius: 135 };
      if (currentRound < 7) return { tier: "medium", label: "Medium", duration: 20, maxScans: 4, radius: 112 };
      return { tier: "hard", label: "Hard", duration: 15, maxScans: 3, radius: 94 };
    },

    recordAnswer({ isCorrect, timeSpent, duration, scansUsed, maxScans, featureName, coords, closestKm }) {
      let earned = 0;
      if (isCorrect) {
        streak += 1;
        const speedBonus = Math.round(((duration - timeSpent) / duration) * 200);
        const unusedScanBonus = (maxScans - scansUsed) * 90;
        const multiplier = Math.min(2.0, 1 + (streak - 1) * 0.2);
        earned = Math.round((150 + speedBonus + unusedScanBonus) * multiplier);
        score += earned;
      } else {
        streak = 0;
        lives -= 1;
      }

      history.push({
        round: currentRound + 1,
        name: featureName,
        coords,
        closestKm,
        isCorrect,
        timeSpent: Number(timeSpent.toFixed(1)),
        scansUsed,
        earned
      });

      return earned;
    },

    hasNextRound() {
      return currentRound + 1 < deck.length && lives > 0;
    },

    advanceRound() {
      currentRound += 1;
      return currentRound < deck.length && lives > 0;
    },

    getState() {
      return {
        playerName,
        score,
        lives,
        maxLives: MAX_LIVES,
        streak,
        currentRound: currentRound + 1,
        totalRounds: deck.length,
        history: [...history]
      };
    }
  };
}

// 5. CLOSURE #4: Fog controller (opaque canvas with animated scan windows)
function createFogController(canvas, leafletMap) {
  const ctx = canvas.getContext("2d");
  let holes = [];
  let maxScans = 5;
  let radius = 120;
  let animFrameId = null;
  let pointer = null; // scan lens position (mouse only)

  function requestRender() {
    if (!animFrameId) animFrameId = requestAnimationFrame(renderFrame);
  }

  // Survey-sheet graticule printed on the fog
  function drawGraticule() {
    const step = 48;
    ctx.lineWidth = 1;
    for (let x = 0, i = 0; x < canvas.width; x += step, i++) {
      ctx.strokeStyle = i % 4 === 0 ? COLORS.fogGridMajor : COLORS.fogGrid;
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, canvas.height);
      ctx.stroke();
    }
    for (let y = 0, i = 0; y < canvas.height; y += step, i++) {
      ctx.strokeStyle = i % 4 === 0 ? COLORS.fogGridMajor : COLORS.fogGrid;
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(canvas.width, y + 0.5);
      ctx.stroke();
    }
  }

  function renderFrame(now = performance.now()) {
    let needsMoreFrames = false;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fully opaque fog (paper in light mode, anthracite in dark mode)
    ctx.fillStyle = COLORS.fog;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGraticule();

    holes.forEach((hole) => {
      // rAF timestamps can precede createdAt by a few ms; clamp so radii never go negative
      const elapsed = Math.max(0, now - hole.createdAt);
      const t = REDUCED_MOTION ? 1 : Math.min(1, elapsed / 440);
      const eased = 1 - Math.pow(1 - t, 3);
      const currentR = Math.max(8, hole.targetR * eased);
      if (t < 1) needsMoreFrames = true;

      const pt = leafletMap.latLngToContainerPoint(hole.latlng);

      // Soft-edged window cut into the fog
      ctx.globalCompositeOperation = "destination-out";
      const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, currentR);
      grad.addColorStop(0.0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.7, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.9, "rgba(0, 0, 0, 0.5)");
      grad.addColorStop(1.0, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, currentR, 0, Math.PI * 2);
      ctx.fill();

      // Thin ink ring + centre cross: the scan reads like a survey mark
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = COLORS.fogMark;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, currentR * 0.98, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pt.x - 6, pt.y);
      ctx.lineTo(pt.x + 6, pt.y);
      ctx.moveTo(pt.x, pt.y - 6);
      ctx.lineTo(pt.x, pt.y + 6);
      ctx.stroke();

      // Fading accent pulse right after the click
      const pulseT = REDUCED_MOTION ? 1 : Math.min(1, elapsed / 600);
      if (pulseT < 1) {
        needsMoreFrames = true;
        const pulseR = hole.targetR * (0.3 + 0.75 * pulseT);
        ctx.globalAlpha = (1 - pulseT) * 0.8;
        ctx.strokeStyle = COLORS.accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });

    drawLens();

    animFrameId = needsMoreFrames ? requestAnimationFrame(renderFrame) : null;
  }

  // Scan lens: previews exactly what the next click will reveal
  function drawLens() {
    if (!pointer || holes.length >= maxScans) return;
    const { x, y } = pointer;
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = COLORS.fogMark;
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Reticle with a gap in the middle, in the accent colour
    ctx.strokeStyle = COLORS.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 12, y); ctx.lineTo(x - 4, y);
    ctx.moveTo(x + 4, y); ctx.lineTo(x + 12, y);
    ctx.moveTo(x, y - 12); ctx.lineTo(x, y - 4);
    ctx.moveTo(x, y + 4); ctx.lineTo(x, y + 12);
    ctx.stroke();

    // Remaining-scan read-out next to the lens
    const left = maxScans - holes.length;
    const text = `${left} left`;
    ctx.font = "500 12px 'IBM Plex Mono', monospace";
    const w = ctx.measureText(text).width + 12;
    const lx = x + radius * 0.71 + 6;
    const ly = y - radius * 0.71 - 10;
    ctx.fillStyle = COLORS.card;
    ctx.strokeStyle = COLORS.rule;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(lx, ly, w, 20, 10);
    else ctx.rect(lx, ly, w, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = COLORS.ink;
    ctx.textBaseline = "middle";
    ctx.fillText(text, lx + 6, ly + 10.5);
  }

  return {
    resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame();
    },
    reset(newMaxScans, newRadius) {
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
      holes = [];
      maxScans = newMaxScans;
      radius = newRadius;
      canvas.classList.remove("revealed", "depleted");
      this.resize();
    },
    redraw() {
      requestRender();
    },
    setPointer(x, y) {
      pointer = { x, y };
      requestRender();
    },
    clearPointer() {
      if (!pointer) return;
      pointer = null;
      requestRender();
    },
    punchAt(clientX, clientY) {
      if (holes.length >= maxScans) return null;
      const latlng = leafletMap.containerPointToLatLng([clientX, clientY]);
      holes.push({ latlng, targetR: radius, createdAt: performance.now() });
      requestRender();
      if (holes.length >= maxScans) canvas.classList.add("depleted");
      return { latlng, used: holes.length, remaining: maxScans - holes.length };
    },
    reveal() {
      pointer = null;
      canvas.classList.add("revealed");
    },
    getUsedCount() {
      return holes.length;
    },
    getScans() {
      return holes.map((h) => h.latlng);
    }
  };
}

// 6. CLOSURE #5: Countdown timer
function createRoundTimer() {
  let intervalId = null;
  let elapsed = 0;

  return {
    start(durationSec, onTick, onExpire) {
      this.stop();
      elapsed = 0;
      const startTime = performance.now();
      intervalId = setInterval(() => {
        elapsed = (performance.now() - startTime) / 1000;
        const remaining = Math.max(0, durationSec - elapsed);
        onTick(remaining, elapsed);
        if (remaining <= 0) {
          this.stop();
          onExpire(durationSec);
        }
      }, 100);
    },
    stop() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      return elapsed;
    }
  };
}

// 7. CLOSURE #6: 3D mission globe (globe.gl), lazy-loaded so the menu stays light
function createMissionGlobe(container, statusEl) {
  const LIBS = [
    "https://cdn.jsdelivr.net/npm/globe.gl@2.45.3/dist/globe.gl.min.js",
    "https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"
  ];
  // Natural Earth 1:110m country outlines (open data, via the world-atlas package)
  const COUNTRIES_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json";

  let loading = null;
  let globe = null;
  let countries = [];

  // The 1:110m dataset contains collapsed rings (e.g. 4 identical points in North Korea)
  // that make H3 hexagon tessellation throw, so they are removed here.
  function dropDegenerateRings(feature) {
    const g = feature.geometry;
    const isValid = (ring) => new Set(ring.map((c) => c.join(","))).size >= 3;
    if (g && g.type === "MultiPolygon") {
      g.coordinates = g.coordinates.filter((poly) => isValid(poly[0]));
    }
    return feature;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Failed to load ${src}`));
      document.head.appendChild(s);
    });
  }

  function preload() {
    if (!loading) {
      loading = Promise.all([
        ...LIBS.map(loadScript),
        fetch(COUNTRIES_URL).then((r) => r.json())
      ]).then(([, , world]) => {
        countries = topojson.feature(world, world.objects.countries).features.map(dropDegenerateRings);
      });
      loading.catch(() => {
        loading = null; // allow a retry on the next game over
      });
    }
    return loading;
  }

  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  }

  function build() {
    globe = new Globe(container, { animateIn: !REDUCED_MOTION })
      .backgroundColor("rgba(0,0,0,0)")
      .showGraticules(true)
      .showAtmosphere(true)
      .atmosphereAltitude(0.12)
      // Countries as a halftone of ink dots, like a printed thematic map
      .hexPolygonsData(countries)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.4)
      .hexPolygonUseDots(true)
      .hexPolygonLabel(() => "")
      // Rounds
      .pointLat("lat")
      .pointLng("lng")
      .pointAltitude((d) => (d.isCorrect ? 0.1 : 0.04))
      .pointRadius(1.2)
      .pointsMerge(false)
      .pointLabel(
        (d) => `<div class="globe-tip"><strong>R${d.round} · ${d.name}</strong>` +
          `${d.isCorrect ? "Correct" : "Missed"} · +${d.earned} pts<br>` +
          `Scans ${d.scansUsed} · ${d.closestKm == null ? "no scans" : `closest ${formatKm(d.closestKm)}`}</div>`
      )
      // Route between rounds, in play order
      .arcStroke(0.35)
      .arcAltitudeAutoScale(0.35)
      .arcDashLength(0.5)
      .arcDashGap(0.15)
      .arcDashAnimateTime(REDUCED_MOTION ? 0 : 2400)
      // Round number tags
      .htmlLat("lat")
      .htmlLng("lng")
      .htmlAltitude((d) => (d.isCorrect ? 0.1 : 0.04))
      .htmlElement((d) => {
        const el = document.createElement("div");
        el.className = "globe-tag";
        el.textContent = `R${d.round}`;
        return el;
      });

    applyTheme();

    const controls = globe.controls();
    controls.autoRotate = !REDUCED_MOTION;
    controls.autoRotateSpeed = 0.5;
    controls.enableZoom = true;
  }

  // Colours that depend on the light/dark theme
  function applyTheme() {
    if (!globe) return;
    const material = globe.globeMaterial();
    material.color.set(COLORS.globeBase);
    material.emissive.set(COLORS.globeShade);
    material.emissiveIntensity = 0.35;
    material.shininess = 0;
    globe
      .atmosphereColor(COLORS.globeAtmo)
      .hexPolygonColor(() => COLORS.globeDots)
      .pointColor((d) => (d.isCorrect ? COLORS.ok : COLORS.accent))
      .arcColor(() => [COLORS.ink, COLORS.accent]);
  }

  return {
    preload,
    applyTheme,
    async render(history) {
      statusEl.textContent = "Loading 3D globe…";
      statusEl.classList.remove("hidden");
      if (!hasWebGL()) {
        statusEl.textContent = "3D globe needs WebGL, which this browser does not provide.";
        return;
      }
      try {
        await preload();
      } catch {
        statusEl.textContent = "3D globe could not be loaded (offline?). The performance tab still works.";
        return;
      }
      if (!globe) build();

      const rounds = history.map((h) => ({ ...h, lat: h.coords[1], lng: h.coords[0] }));
      const arcs = rounds.slice(1).map((r, i) => ({
        startLat: rounds[i].lat,
        startLng: rounds[i].lng,
        endLat: r.lat,
        endLng: r.lng
      }));

      globe.pointsData(rounds).arcsData(arcs).htmlElementsData(rounds);
      this.resize();
      globe.resumeAnimation();
      if (rounds.length) {
        globe.pointOfView({ lat: rounds[0].lat, lng: rounds[0].lng, altitude: 1.7 }, REDUCED_MOTION ? 0 : 1200);
      }
      statusEl.classList.add("hidden");
    },
    resize() {
      if (!globe) return;
      globe.width(container.clientWidth).height(container.clientHeight);
    },
    pause() {
      if (globe) globe.pauseAnimation();
    }
  };
}

function formatKm(km) {
  return `${Math.round(km).toLocaleString("en-US")} km`;
}

// 8. MAP SETUP (Esri tile services, no API key required)
const BASEMAPS = {
  terrain: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}",
    // The terrain service only has tiles up to level 9; deeper zooms upscale them
    { attribution: "Tiles &copy; Esri &mdash; USGS, Esri, TANA, DeLorme, NPS", maxZoom: 13, maxNativeZoom: 9 }
  ),
  satellite: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics", maxZoom: 18 }
  )
};

const map = L.map("map", {
  center: [38.5, 28.0],
  zoom: 5,
  zoomControl: false,
  attributionControl: true,
  dragging: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  touchZoom: false
});

let selectedBasemapKey = "terrain";
let activeTileLayer = BASEMAPS.terrain.addTo(map);
document.body.dataset.basemap = selectedBasemapKey; // lets the dark theme style terrain tiles

// Metric scale bar (only visible during play, see body.in-game in style.css)
// It is moved out of the map container so it can sit above the fog canvas.
const scaleControl = L.control.scale({ position: "bottomleft", metric: true, imperial: false, maxWidth: 140 }).addTo(map);
document.body.appendChild(scaleControl.getContainer());

// Start screen: the basemap drifts slowly behind the menu
let menuDriftInterval = null;
function startMenuDrift() {
  stopMenuDrift();
  map.setView([38.5, 25.0], 5, { animate: false });
  if (REDUCED_MOTION) return;
  menuDriftInterval = setInterval(() => {
    map.panBy([18, 0], { animate: true, duration: 2.0, easeLinearity: 1 });
  }, 2000);
}
function stopMenuDrift() {
  if (menuDriftInterval) {
    clearInterval(menuDriftInterval);
    menuDriftInterval = null;
  }
  map.stop();
}

// 9. DOM REFERENCES
const dom = {
  fogCanvas: document.getElementById("fog-canvas"),
  roundBanner: document.getElementById("round-banner"),
  roundBannerSub: document.getElementById("round-banner-sub"),
  roundBannerTitle: document.getElementById("round-banner-title"),
  hud: document.getElementById("hud"),
  hudPlayer: document.getElementById("hud-player"),
  round: document.getElementById("hud-round"),
  difficulty: document.getElementById("hud-difficulty"),
  scanPips: document.getElementById("scan-pips"),
  timerBar: document.getElementById("timer-bar"),
  timerText: document.getElementById("hud-timer"),
  streak: document.getElementById("hud-streak"),
  score: document.getElementById("hud-score"),
  lives: document.getElementById("hud-lives"),
  answerPanel: document.getElementById("answer-panel"),
  optionsView: document.getElementById("options-view"),
  resultView: document.getElementById("result-view"),
  signalBadge: document.getElementById("signal-badge"),
  optionsGrid: document.getElementById("options-grid"),
  feedbackStatus: document.getElementById("feedback-status"),
  feedbackPoints: document.getElementById("feedback-points"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackFact: document.getElementById("feedback-fact"),
  feedbackChoice: document.getElementById("feedback-choice"),
  feedbackMeta: document.getElementById("feedback-meta"),
  nextRoundBtn: document.getElementById("next-round-btn"),
  nextBtnLabel: document.getElementById("next-btn-label"),
  startScreen: document.getElementById("start-screen"),
  menuCoords: document.getElementById("menu-coords"),
  usernameInput: document.getElementById("username-input"),
  usernameError: document.getElementById("username-error"),
  modeButtons: document.querySelectorAll("#basemap-toggle .mode-btn"),
  modeToggle: document.getElementById("basemap-toggle"),
  reportTabs: document.getElementById("report-tabs"),
  tabButtons: document.querySelectorAll("#report-tabs .mode-btn"),
  globePanel: document.getElementById("globe-panel"),
  chartPanel: document.getElementById("chart-panel"),
  missionGlobe: document.getElementById("mission-globe"),
  globeStatus: document.getElementById("globe-status"),
  startHighscore: document.getElementById("start-highscore"),
  startBtn: document.getElementById("start-btn"),
  startLbBody: document.getElementById("start-leaderboard-body"),
  clearLbBtn: document.getElementById("clear-lb-btn"),
  howtoModal: document.getElementById("howto-modal"),
  howtoOpenBtn: document.getElementById("howto-open-btn"),
  howtoCloseBtn: document.getElementById("howto-close-btn"),
  muteBtnMenu: document.getElementById("mute-btn-menu"),
  muteBtnHud: document.getElementById("mute-btn-hud"),
  themeButtons: document.querySelectorAll(".theme-btn"),
  gameoverScreen: document.getElementById("gameover-screen"),
  gameoverTitle: document.getElementById("gameover-title"),
  gameoverPlayer: document.getElementById("gameover-player"),
  finalScore: document.getElementById("final-score"),
  finalHighscore: document.getElementById("final-highscore"),
  finalAccuracy: document.getElementById("final-accuracy"),
  finalAvgscans: document.getElementById("final-avgscans"),
  restartBtn: document.getElementById("restart-btn"),
  menuBtn: document.getElementById("menu-btn"),
  endLbBody: document.getElementById("end-leaderboard-body"),
  chartCanvas: document.getElementById("performance-chart")
};

// Create instances
const sfx = createSoundFX();
const leaderboard = createLeaderboardStore();
const game = createGameEngine();
const fog = createFogController(dom.fogCanvas, map);
const timer = createRoundTimer();
const missionGlobe = createMissionGlobe(dom.missionGlobe, dom.globeStatus);

// Post-round overlay: scan trails, distance labels and the true centre
const resultLayer = L.layerGroup().addTo(map);
let roundActive = false;
let resultsChart = null;
let lastHistory = [];
let bannerTimeout = null;

// Initial state
dom.usernameInput.value = leaderboard.getLastUsername();
renderLeaderboardTable(dom.startLbBody, leaderboard.getTop());
dom.startHighscore.textContent = leaderboard.getHighScore();
startMenuDrift();

// 10. DOM HELPERS (SVG hearts, scan pips, leaderboard table)
function renderLives(current, max) {
  dom.lives.innerHTML = "";
  dom.lives.setAttribute("aria-label", `${current} of ${max} lives left`);
  for (let i = 0; i < max; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", `heart-svg ${i >= current ? "lost" : ""}`);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    );
    svg.appendChild(path);
    dom.lives.appendChild(svg);
  }
}

function renderScanPips(maxScans, usedScans) {
  dom.scanPips.innerHTML = "";
  dom.scanPips.setAttribute("aria-label", `${maxScans - usedScans} of ${maxScans} scans left`);
  for (let i = 0; i < maxScans; i++) {
    const pip = document.createElement("span");
    pip.className = `scan-pip ${i < usedScans ? "used" : ""}`;
    dom.scanPips.appendChild(pip);
  }
}

function renderLeaderboardTable(tbody, list, highlightId = null) {
  tbody.innerHTML = "";
  if (!list.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.className = "lb-empty";
    td.textContent = "No scores yet. Set the first one.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  list.forEach((item, index) => {
    const tr = document.createElement("tr");
    if (highlightId && item.id === highlightId) tr.className = "highlight-row";

    const tdRank = document.createElement("td");
    const rankSpan = document.createElement("span");
    rankSpan.className = `rank-tag ${index < 3 ? `r${index + 1}` : ""}`;
    rankSpan.textContent = String(index + 1).padStart(2, "0");
    tdRank.appendChild(rankSpan);

    const tdName = document.createElement("td");
    tdName.textContent = item.username;

    const tdAcc = document.createElement("td");
    tdAcc.className = "mono";
    tdAcc.textContent = `${item.accuracy}%`;

    const tdScore = document.createElement("td");
    tdScore.className = "score-cell";
    tdScore.textContent = item.score;

    tr.append(tdRank, tdName, tdAcc, tdScore);
    tbody.appendChild(tr);
  });
}

function showRoundBanner(roundNum, totalRounds, diffLabel) {
  if (bannerTimeout) clearTimeout(bannerTimeout);
  dom.roundBannerSub.textContent = `Round ${String(roundNum).padStart(2, "0")} / ${totalRounds}`;
  dom.roundBannerTitle.textContent = diffLabel;
  dom.roundBanner.classList.add("hidden");
  void dom.roundBanner.offsetWidth;
  dom.roundBanner.classList.remove("hidden");

  bannerTimeout = setTimeout(() => {
    dom.roundBanner.classList.add("hidden");
  }, 1200);
}

function formatStreak(streak) {
  return `×${Math.min(2.0, 1 + streak * 0.2).toFixed(1)}`;
}

// 11. GAME FLOW
function startGame() {
  // Ignore if a game is already running
  if (!dom.hud.classList.contains("hidden")) return;
  const username = dom.usernameInput.value.trim();
  if (!username) {
    dom.usernameError.classList.remove("hidden");
    dom.usernameInput.classList.remove("shake");
    void dom.usernameInput.offsetWidth;
    dom.usernameInput.classList.add("shake");
    dom.usernameInput.focus();
    return;
  }

  dom.usernameError.classList.add("hidden");
  leaderboard.setLastUsername(username);
  stopMenuDrift();

  game.init(username);
  dom.hudPlayer.textContent = username;

  dom.startScreen.classList.add("hidden");
  dom.gameoverScreen.classList.add("hidden");
  dom.fogCanvas.classList.remove("hidden");
  dom.hud.classList.remove("hidden");
  document.body.classList.add("in-game");

  missionGlobe.pause();
  // Fetch the globe libraries in the background while the player is busy
  missionGlobe.preload().catch(() => {});

  loadRound();
}

function loadRound() {
  resultLayer.clearLayers();

  const feature = game.getCurrentFeature();
  const state = game.getState();
  const config = game.getRoundConfig();
  const [lng, lat] = feature.geometry.coordinates;

  roundActive = true;

  // Cover the map with fog first, then centre on the target
  fog.reset(config.maxScans, config.radius);
  map.setView([lat, lng], feature.properties.zoom, { animate: false });
  map.panBy([0, 48], { animate: false });

  showRoundBanner(state.currentRound, state.totalRounds, config.label);

  // Update HUD
  dom.round.textContent = `${String(state.currentRound).padStart(2, "0")}/${state.totalRounds}`;
  dom.difficulty.textContent = config.label;
  dom.score.textContent = state.score;
  dom.streak.textContent = formatStreak(state.streak);
  renderLives(state.lives, state.maxLives);
  renderScanPips(config.maxScans, 0);

  // Switch the bottom panel to the options view
  dom.resultView.classList.add("hidden");
  dom.optionsView.classList.remove("hidden");
  dom.answerPanel.classList.remove("hidden");
  dom.signalBadge.className = "signal-badge";
  dom.signalBadge.textContent = `Click the map to clear the fog (${config.maxScans} scans)`;

  // Build 4 options; distractors are chosen spatially according to difficulty
  const distractors = pickDistractors(feature, config.tier);
  const choices = fisherYatesShuffle([feature, ...distractors]);
  renderOptions(choices, feature.properties.id);

  dom.timerBar.classList.remove("low");
  timer.start(
    config.duration,
    (remaining) => {
      const pct = (remaining / config.duration) * 100;
      dom.timerBar.style.width = `${pct}%`;
      dom.timerText.textContent = `${remaining.toFixed(1)}s`;
      dom.timerBar.classList.toggle("low", pct < 30);
    },
    (duration) => {
      handleAnswer(null, feature, duration, config);
    }
  );
}

// Distractors: far-away regions in easy rounds, the target's nearest neighbours in hard rounds
function pickDistractors(feature, tier) {
  const [tLng, tLat] = feature.geometry.coordinates;
  const target = L.latLng(tLat, tLng);
  const others = GEOFOG_GEOJSON.features
    .filter((f) => f.properties.id !== feature.properties.id)
    .map((f) => {
      const [lng, lat] = f.geometry.coordinates;
      return { f, km: target.distanceTo(L.latLng(lat, lng)) / 1000 };
    });

  let pool;
  if (tier === "hard") {
    pool = others.sort((a, b) => a.km - b.km).slice(0, 6);
  } else if (tier === "easy") {
    pool = others.filter((o) => o.km > 2500);
    if (pool.length < 3) pool = others;
  } else {
    pool = others;
  }
  return fisherYatesShuffle(pool).slice(0, 3).map((o) => o.f);
}

function renderOptions(choices, correctId) {
  dom.optionsGrid.innerHTML = "";
  choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.dataset.correct = choice.properties.id === correctId ? "true" : "false";
    btn.dataset.name = choice.properties.name;

    const key = document.createElement("span");
    key.className = "key-num";
    key.textContent = index + 1;
    const label = document.createElement("span");
    label.textContent = choice.properties.name;
    btn.append(key, label);

    btn.addEventListener("click", () => {
      if (!roundActive) return;
      const elapsed = timer.stop();
      handleAnswer(btn, game.getCurrentFeature(), elapsed, game.getRoundConfig());
    });

    dom.optionsGrid.appendChild(btn);
  });
}

function handleAnswer(selectedBtn, feature, timeSpent, config) {
  roundActive = false;
  const isCorrect = selectedBtn ? selectedBtn.dataset.correct === "true" : false;
  const scansUsed = fog.getUsedCount();

  fog.reveal();
  if (isCorrect) sfx.correct();
  else sfx.wrong();

  const [lng, lat] = feature.geometry.coordinates;
  const closestKm = drawScanTrails(fog.getScans(), L.latLng(lat, lng), isCorrect);

  const earned = game.recordAnswer({
    isCorrect,
    timeSpent,
    duration: config.duration,
    scansUsed,
    maxScans: config.maxScans,
    featureName: feature.properties.name,
    coords: feature.geometry.coordinates,
    closestKm
  });

  const state = game.getState();
  dom.score.textContent = state.score;
  dom.streak.textContent = formatStreak(state.streak);
  renderLives(state.lives, state.maxLives);

  // Switch the bottom panel to result + next round
  dom.feedbackStatus.textContent = isCorrect ? "Correct" : selectedBtn ? "Wrong" : "Time's up";
  dom.feedbackStatus.className = `status-stamp mono ${isCorrect ? "ok" : "fail"}`;

  dom.feedbackPoints.textContent = isCorrect ? `+${earned} pts` : "−1 life";
  dom.feedbackPoints.className = `points-stamp mono ${isCorrect ? "ok" : ""}`;

  dom.feedbackTitle.textContent = feature.properties.name;
  dom.feedbackFact.textContent = feature.properties.fact;

  if (!isCorrect && selectedBtn) {
    dom.feedbackChoice.textContent = `Your answer: ${selectedBtn.dataset.name}`;
    dom.feedbackChoice.classList.remove("hidden");
  } else {
    dom.feedbackChoice.classList.add("hidden");
  }

  const closestText = closestKm == null ? "" : ` · closest ${formatKm(closestKm)}`;
  dom.feedbackMeta.textContent = `Scans ${scansUsed}/${config.maxScans}${closestText} · ${formatLatLng(lat, lng)}`;
  dom.nextBtnLabel.textContent = game.hasNextRound() ? "Next round" : "See report";

  dom.optionsView.classList.add("hidden");
  dom.resultView.classList.remove("hidden");
  dom.nextRoundBtn.focus({ preventScroll: true });
}

// After a round: a dashed geodesic-distance line from every scan to the true centre,
// labelled in km. Returns the closest scan distance (or null if no scans were made).
function drawScanTrails(scans, target, isCorrect) {
  resultLayer.clearLayers();
  const distances = scans.map((ll) => map.distance(ll, target) / 1000);
  const closest = distances.length ? Math.min(...distances) : null;

  scans.forEach((ll, i) => {
    const km = distances[i];
    L.polyline([ll, target], {
      color: COLORS.ink,
      weight: 1.25,
      dashArray: "4 5",
      interactive: false
    }).addTo(resultLayer);

    L.circleMarker(ll, {
      radius: 4,
      color: COLORS.ink,
      weight: 1.5,
      fillColor: "#ffffff",
      fillOpacity: 1,
      interactive: false
    }).addTo(resultLayer);

    // Label sits on the line's midpoint; on short lines it moves above the scan point
    const pxLen = map.latLngToContainerPoint(ll).distanceTo(map.latLngToContainerPoint(target));
    const short = pxLen < 90;
    const anchor = short ? ll : L.latLng((ll.lat + target.lat) / 2, (ll.lng + target.lng) / 2);
    L.marker(anchor, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: `dist-label ${km === closest ? "closest" : ""} ${short ? "above" : ""}`,
        html: `<span>${formatKm(km)}</span>`,
        iconSize: null
      })
    }).addTo(resultLayer);
  });

  const markColor = isCorrect ? COLORS.ok : COLORS.accent;
  L.circleMarker(target, {
    radius: 9,
    color: markColor,
    fillColor: markColor,
    fillOpacity: 0.25,
    weight: 2,
    interactive: false
  }).addTo(resultLayer);

  return closest;
}

function nextStep() {
  // Only advance from the result view (prevents double triggering)
  if (
    roundActive ||
    dom.resultView.classList.contains("hidden") ||
    dom.answerPanel.classList.contains("hidden")
  ) return;
  if (game.advanceRound()) {
    loadRound();
  } else {
    showGameOver();
  }
}

function showGameOver() {
  const state = game.getState();
  dom.hud.classList.add("hidden");
  dom.answerPanel.classList.add("hidden");
  dom.fogCanvas.classList.add("hidden");
  dom.gameoverScreen.classList.remove("hidden");
  document.body.classList.remove("in-game");

  const correctCount = state.history.filter((h) => h.isCorrect).length;
  const accuracy = state.history.length
    ? Math.round((correctCount / state.history.length) * 100)
    : 0;
  const avgScans = state.history.length
    ? (state.history.reduce((sum, h) => sum + h.scansUsed, 0) / state.history.length).toFixed(1)
    : "0.0";

  const { list, entryId } = leaderboard.addEntry({
    username: state.playerName,
    score: state.score,
    accuracy,
    avgScans
  });

  const bestScore = list.length ? list[0].score : state.score;
  dom.startHighscore.textContent = bestScore;
  renderLeaderboardTable(dom.startLbBody, list);
  renderLeaderboardTable(dom.endLbBody, list, entryId);

  dom.gameoverTitle.textContent = state.lives > 0 ? "Survey complete" : "Out of lives";
  dom.gameoverPlayer.textContent = `Player: ${state.playerName}`;
  dom.finalScore.textContent = state.score;
  dom.finalHighscore.textContent = bestScore;
  dom.finalAccuracy.textContent = `${accuracy}%`;
  dom.finalAvgscans.textContent = avgScans;

  renderPerformanceChart(state.history);
  selectReportTab("route");
  missionGlobe.render(state.history);
  dom.restartBtn.focus({ preventScroll: true });
}

function returnToMenu() {
  dom.gameoverScreen.classList.add("hidden");
  dom.startScreen.classList.remove("hidden");
  missionGlobe.pause();
  renderLeaderboardTable(dom.startLbBody, leaderboard.getTop());
  dom.startHighscore.textContent = leaderboard.getHighScore();
  resultLayer.clearLayers();
  startMenuDrift();
}

// Game-over report tabs: 3D mission route vs. performance chart
function selectReportTab(tab) {
  dom.reportTabs.dataset.active = tab;
  dom.tabButtons.forEach((b) => {
    const on = b.dataset.tab === tab;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  dom.globePanel.classList.toggle("hidden", tab !== "route");
  dom.chartPanel.classList.toggle("hidden", tab !== "chart");
  if (tab === "route") missionGlobe.resize();
}

// 12. CHART.JS: per-round performance chart
function renderPerformanceChart(history) {
  if (resultsChart) resultsChart.destroy();
  lastHistory = history;

  const mono = { family: "IBM Plex Mono", size: 12 };

  resultsChart = new Chart(dom.chartCanvas, {
    type: "bar",
    data: {
      // ✓ / ✗ in the label so the result is not conveyed by colour alone
      labels: history.map((h) => `R${h.round} ${h.isCorrect ? "✓" : "✗"}`),
      datasets: [
        {
          label: "Points earned",
          data: history.map((h) => h.earned),
          backgroundColor: history.map((h) => (h.isCorrect ? COLORS.ink : COLORS.rule)),
          borderWidth: 0,
          yAxisID: "y"
        },
        {
          label: "Scans used",
          data: history.map((h) => h.scansUsed),
          type: "line",
          borderColor: COLORS.accent,
          backgroundColor: COLORS.accent,
          borderWidth: 1.5,
          pointRadius: 3,
          tension: 0,
          yAxisID: "y1"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: REDUCED_MOTION ? false : { duration: 500 },
      plugins: {
        legend: {
          align: "start",
          labels: { color: COLORS.ink2, font: mono, boxWidth: 10, boxHeight: 10 }
        },
        tooltip: {
          backgroundColor: COLORS.ink,
          titleColor: COLORS.card,
          bodyColor: COLORS.card,
          padding: 10,
          titleFont: mono,
          bodyFont: mono,
          cornerRadius: 0,
          callbacks: {
            title: (items) => history[items[0].dataIndex].name
          }
        }
      },
      scales: {
        x: {
          ticks: { color: COLORS.ink2, font: mono },
          grid: { display: false },
          border: { color: COLORS.ink }
        },
        y: {
          position: "left",
          ticks: { color: COLORS.ink2, font: mono },
          grid: { color: COLORS.chartGrid },
          border: { display: false }
        },
        y1: {
          position: "right",
          min: 0,
          max: 5,
          ticks: { stepSize: 1, color: COLORS.accent, font: mono },
          grid: { drawOnChartArea: false },
          border: { display: false }
        }
      }
    }
  });
}

// 13. EVENT HANDLERS
// EVENT HANDLER #1: Fog canvas click (animated scan + geodesic signal measurement)
dom.fogCanvas.addEventListener("click", (e) => {
  if (!roundActive) return;

  const result = fog.punchAt(e.clientX, e.clientY);
  if (!result) return;

  sfx.radarPing();
  const config = game.getRoundConfig();
  renderScanPips(config.maxScans, result.used);

  const [lng, lat] = game.getCurrentFeature().geometry.coordinates;
  const distKm = map.distance(result.latlng, L.latLng(lat, lng)) / 1000;
  const threshold = 3500 / Math.pow(2, map.getZoom() - 5);
  const left = `${result.remaining} ${result.remaining === 1 ? "scan" : "scans"} left`;

  if (distKm < threshold * 0.45) {
    dom.signalBadge.className = "signal-badge hot";
    dom.signalBadge.textContent = `Strong signal: very close to the centre (${left})`;
  } else if (distKm < threshold) {
    dom.signalBadge.className = "signal-badge warm";
    dom.signalBadge.textContent = `Medium signal: you are in the area (${left})`;
  } else {
    dom.signalBadge.className = "signal-badge cold";
    dom.signalBadge.textContent = `Weak signal: try another spot (${left})`;
  }
});

// EVENT HANDLER #2: Keyboard shortcuts (1–4 answer, Enter next round, Esc close modal)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !dom.howtoModal.classList.contains("hidden")) {
    dom.howtoModal.classList.add("hidden");
    dom.howtoOpenBtn.focus();
    return;
  }

  if (roundActive && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btn = dom.optionsGrid.children[idx];
    if (btn && !btn.disabled) btn.click();
  } else if (!roundActive && e.key === "Enter") {
    // preventDefault: stop the focused button's default click from firing a second time
    if (!dom.resultView.classList.contains("hidden") && !dom.answerPanel.classList.contains("hidden")) {
      e.preventDefault();
      nextStep();
    } else if (!dom.gameoverScreen.classList.contains("hidden")) {
      // If a button (e.g. Main menu) has focus, let it do its own job
      if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
      e.preventDefault();
      startGame();
    } else if (!dom.startScreen.classList.contains("hidden") && document.activeElement === dom.usernameInput) {
      e.preventDefault();
      startGame();
    }
  }
});

// EVENT HANDLER #3: Window resize (refit the map and redraw fog windows from their lat/lng)
window.addEventListener("resize", () => {
  map.invalidateSize();
  if (!dom.fogCanvas.classList.contains("hidden")) {
    fog.resize();
  }
  if (!dom.gameoverScreen.classList.contains("hidden")) {
    missionGlobe.resize();
  }
});

dom.tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectReportTab(btn.dataset.tab));
});

// Start screen: live coordinate read-out of the drifting map centre
map.on("move", () => {
  if (dom.startScreen.classList.contains("hidden")) return;
  const c = map.getCenter();
  dom.menuCoords.textContent = formatLatLng(c.lat, c.lng);
});

// Basemap selector (segmented control; also swaps the menu background map)
dom.modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    dom.modeButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    selectedBasemapKey = btn.dataset.map;
    dom.modeToggle.dataset.active = selectedBasemapKey;
    document.body.dataset.basemap = selectedBasemapKey;

    const nextLayer = BASEMAPS[selectedBasemapKey];
    if (nextLayer && activeTileLayer !== nextLayer) {
      map.removeLayer(activeTileLayer);
      activeTileLayer = nextLayer.addTo(map);
    }
  });
});

// Sound toggle (kept in sync between menu and HUD)
function handleMuteToggle() {
  const isMuted = sfx.toggleMute();
  [dom.muteBtnMenu, dom.muteBtnHud].forEach((b) => {
    b.classList.toggle("muted", isMuted);
    b.setAttribute("aria-pressed", String(isMuted));
  });
}
dom.muteBtnMenu.addEventListener("click", handleMuteToggle);
dom.muteBtnHud.addEventListener("click", handleMuteToggle);

// Light (paper) / dark (anthracite) theme
function syncThemeButtons() {
  const isDark = document.documentElement.dataset.theme === "dark";
  dom.themeButtons.forEach((b) => {
    b.setAttribute("aria-pressed", String(isDark));
    b.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  });
}

function setTheme(theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  try {
    localStorage.setItem("geofog_theme", theme);
  } catch {
    /* ignore */
  }
  readThemeTokens();
  syncThemeButtons();
  // Repaint everything that draws with JS-side colours
  if (!dom.fogCanvas.classList.contains("hidden")) fog.redraw();
  if (!dom.gameoverScreen.classList.contains("hidden") && lastHistory.length) {
    renderPerformanceChart(lastHistory);
  }
  missionGlobe.applyTheme();
}

dom.themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
});
syncThemeButtons();

// POINTER EFFECTS (mouse only; touch devices keep the plain behaviour)
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (finePointer) {
  // Scan lens on the fog: shows the exact area the next scan will reveal
  dom.fogCanvas.addEventListener("mousemove", (e) => {
    if (roundActive) fog.setPointer(e.clientX, e.clientY);
    else fog.clearPointer();
  });
  dom.fogCanvas.addEventListener("mouseleave", () => fog.clearPointer());

  // Survey lens on the start screen: the grid lights up around the cursor
  let lensFrame = null;
  dom.startScreen.addEventListener("mousemove", (e) => {
    if (lensFrame) return;
    lensFrame = requestAnimationFrame(() => {
      dom.startScreen.style.setProperty("--mx", `${e.clientX}px`);
      dom.startScreen.style.setProperty("--my", `${e.clientY}px`);
      lensFrame = null;
    });
  });
  dom.startScreen.addEventListener("mouseleave", () => {
    dom.startScreen.style.setProperty("--mx", "-999px");
    dom.startScreen.style.setProperty("--my", "-999px");
  });
}

// Menu and modal interactions
dom.startBtn.addEventListener("click", startGame);
dom.nextRoundBtn.addEventListener("click", nextStep);
dom.restartBtn.addEventListener("click", startGame);
dom.menuBtn.addEventListener("click", returnToMenu);
dom.usernameInput.addEventListener("input", () => dom.usernameError.classList.add("hidden"));
dom.howtoOpenBtn.addEventListener("click", () => {
  dom.howtoModal.classList.remove("hidden");
  dom.howtoCloseBtn.focus();
});
dom.howtoCloseBtn.addEventListener("click", () => {
  dom.howtoModal.classList.add("hidden");
  dom.howtoOpenBtn.focus();
});
dom.howtoModal.addEventListener("click", (e) => {
  if (e.target === dom.howtoModal) dom.howtoModal.classList.add("hidden");
});
dom.clearLbBtn.addEventListener("click", () => {
  leaderboard.clear();
  renderLeaderboardTable(dom.startLbBody, []);
  dom.startHighscore.textContent = "0";
});
