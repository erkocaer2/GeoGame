/* ==========================================================================
   GEOFOG — GMT 458 Web GIS Assignment 2: GeoGame
   Libraries: Leaflet.js (Esri Basemaps) + HTML5 Canvas + Chart.js
   ========================================================================== */

// 1. AÇIK VERİ SETİ (42 Coğrafi Bölge: 14 Kolay + 14 Orta + 14 Zor — GeoJSON)
const GEOFOG_GEOJSON = {
  type: "FeatureCollection",
  features: [
    // --- KOLAY (14) ---
    { type: "Feature", properties: { id: 1, name: "İtalya Yarımadası", difficulty: "easy", zoom: 6, fact: "Akdeniz'e çizme formunda uzanan, batısında Tiren ve doğusunda Adriyatik Denizi bulunan yarımada." }, geometry: { type: "Point", coordinates: [12.8, 42.3] } },
    { type: "Feature", properties: { id: 2, name: "Japonya Takımadaları", difficulty: "easy", zoom: 6, fact: "Pasifik Ateş Çemberi üzerinde yay şeklinde uzanan Honşu, Hokkaido, Kyuşu ve Şikoku adaları." }, geometry: { type: "Point", coordinates: [138.2, 36.2] } },
    { type: "Feature", properties: { id: 3, name: "Birleşik Krallık & İrlanda", difficulty: "easy", zoom: 6, fact: "Kuzeybatı Avrupa'da Manş Denizi ile anakaradan ayrılan Britanya Adaları." }, geometry: { type: "Point", coordinates: [-2.8, 54.0] } },
    { type: "Feature", properties: { id: 4, name: "Türkiye (Anadolu)", difficulty: "easy", zoom: 6, fact: "Karadeniz, Ege ve Akdeniz ile çevrili, boğazlarla Asya ve Avrupa'yı bağlayan yarımada." }, geometry: { type: "Point", coordinates: [35.0, 39.0] } },
    { type: "Feature", properties: { id: 5, name: "Avustralya Kıtası", difficulty: "easy", zoom: 4, fact: "Hint ve Pasifik okyanusları arasında yer alan dünyanın en küçük kıtası ve en büyük ada ülkesi." }, geometry: { type: "Point", coordinates: [134.0, -25.5] } },
    { type: "Feature", properties: { id: 6, name: "Kıbrıs Adası", difficulty: "easy", zoom: 8, fact: "Doğu Akdeniz'in üçüncü büyük adası; kuzeydoğuya uzanan Karpaz Yarımadası ile tanınır." }, geometry: { type: "Point", coordinates: [33.4, 35.1] } },
    { type: "Feature", properties: { id: 7, name: "İstanbul Boğazı", difficulty: "easy", zoom: 11, fact: "Karadeniz ile Marmara Denizi'ni birleştiren yaklaşık 30 km uzunluğundaki kıvrımlı su yolu." }, geometry: { type: "Point", coordinates: [29.06, 41.12] } },
    { type: "Feature", properties: { id: 8, name: "İzlanda", difficulty: "easy", zoom: 7, fact: "Kuzey Atlantik'te fiyortlarla girintili kıyılara ve geniş buzullara sahip volkanik ada." }, geometry: { type: "Point", coordinates: [-19.0, 64.9] } },
    { type: "Feature", properties: { id: 9, name: "Grönland", difficulty: "easy", zoom: 4, fact: "Arktik ve Atlas okyanusları arasında yer alan, büyük bölümü buz tabakasıyla kaplı dünyanın en büyük adası." }, geometry: { type: "Point", coordinates: [-42.0, 72.0] } },
    { type: "Feature", properties: { id: 10, name: "Hindistan Yarımadası", difficulty: "easy", zoom: 5, fact: "Hint Okyanusu'na üçgen biçiminde uzanan, Umman Denizi ile Bengal Körfezi arasındaki dev alt kıta." }, geometry: { type: "Point", coordinates: [79.0, 21.0] } },
    { type: "Feature", properties: { id: 11, name: "Arap Yarımadası", difficulty: "easy", zoom: 5, fact: "Kızıldeniz ve Basra Körfezi arasında yer alan dünyanın yüzölçümü bakımından en büyük yarımadası." }, geometry: { type: "Point", coordinates: [45.0, 23.5] } },
    { type: "Feature", properties: { id: 12, name: "Karadeniz Havzası", difficulty: "easy", zoom: 6, fact: "Kuzeyinde Kırım, güneyinde Anadolu kıyılarıyla çevrili, boğazlarla Akdeniz'e bağlanan iç deniz." }, geometry: { type: "Point", coordinates: [34.0, 43.2] } },
    { type: "Feature", properties: { id: 13, name: "İber Yarımadası", difficulty: "easy", zoom: 6, fact: "İspanya ve Portekiz'in bulunduğu, Cebelitarık Boğazı ile Afrika'ya yaklaşan güneybatı Avrupa yarımadası." }, geometry: { type: "Point", coordinates: [-4.0, 40.2] } },
    { type: "Feature", properties: { id: 14, name: "Afrika Boynuzu (Somali)", difficulty: "easy", zoom: 6, fact: "Aden Körfezi ile Hint Okyanusu arasında doğuya doğru sivri bir burun oluşturan Doğu Afrika yarımadası." }, geometry: { type: "Point", coordinates: [48.0, 8.5] } },

    // --- ORTA (14) ---
    { type: "Feature", properties: { id: 15, name: "Yunanistan & Ege Adaları", difficulty: "medium", zoom: 7, fact: "Mora Yarımadası ve yüzlerce adasıyla Avrupa'nın en girintili kıyı şeritlerinden biri." }, geometry: { type: "Point", coordinates: [23.8, 38.2] } },
    { type: "Feature", properties: { id: 16, name: "Madagaskar", difficulty: "medium", zoom: 6, fact: "Afrika'nın güneydoğusunda Mozambik Kanalı ile kıtadan ayrılan dünyanın dördüncü büyük adası." }, geometry: { type: "Point", coordinates: [46.8, -19.0] } },
    { type: "Feature", properties: { id: 17, name: "Yeni Zelanda", difficulty: "medium", zoom: 6, fact: "Cook Boğazı ile ayrılan Kuzey ve Güney Adası'ndan oluşan güney yarımküre ada ülkesi." }, geometry: { type: "Point", coordinates: [172.5, -41.5] } },
    { type: "Feature", properties: { id: 18, name: "Küba", difficulty: "medium", zoom: 7, fact: "Meksika Körfezi girişinde doğu-batı ekseninde ince uzun uzanan Karayipler'in en büyük adası." }, geometry: { type: "Point", coordinates: [-79.5, 21.8] } },
    { type: "Feature", properties: { id: 19, name: "Florida Yarımadası (ABD)", difficulty: "medium", zoom: 7, fact: "Atlantik Okyanusu ile Meksika Körfezi arasında güneye uzanan alçak kıyı yarımadası." }, geometry: { type: "Point", coordinates: [-81.8, 27.8] } },
    { type: "Feature", properties: { id: 20, name: "Nil Deltası (Mısır)", difficulty: "medium", zoom: 8, fact: "Nil Nehri'nin Akdeniz'e dökülmeden önce oluşturduğu üçgen biçimli verimli alüvyon ovası." }, geometry: { type: "Point", coordinates: [31.1, 30.8] } },
    { type: "Feature", properties: { id: 21, name: "Çanakkale Boğazı", difficulty: "medium", zoom: 10, fact: "Gelibolu ve Biga yarımadaları arasında Ege ile Marmara'yı bağlayan stratejik boğaz." }, geometry: { type: "Point", coordinates: [26.48, 40.18] } },
    { type: "Feature", properties: { id: 22, name: "Kızıldeniz", difficulty: "medium", zoom: 6, fact: "Afrika ile Arap Yarımadası arasındaki tektonik yarık boyunca uzanan dar deniz." }, geometry: { type: "Point", coordinates: [38.5, 20.5] } },
    { type: "Feature", properties: { id: 23, name: "İskandinavya Yarımadası", difficulty: "medium", zoom: 5, fact: "Norveç ve İsveç'i kapsayan, derin fiyortları ve Baltık kıyılarıyla tanınan kuzey yarımadası." }, geometry: { type: "Point", coordinates: [15.5, 62.5] } },
    { type: "Feature", properties: { id: 24, name: "Kore Yarımadası", difficulty: "medium", zoom: 7, fact: "Sarı Deniz ile Japon Denizi arasında Doğu Asya'dan güneye uzanan yarımada." }, geometry: { type: "Point", coordinates: [127.5, 36.5] } },
    { type: "Feature", properties: { id: 25, name: "Hazar Denizi", difficulty: "medium", zoom: 6, fact: "Asya ve Avrupa sınırında yer alan, yüzölçümü bakımından dünyanın en büyük kapalı su kütlesi." }, geometry: { type: "Point", coordinates: [50.8, 41.8] } },
    { type: "Feature", properties: { id: 26, name: "Van Gölü", difficulty: "medium", zoom: 9, fact: "Nemrut volkanının lavlarıyla kapanarak oluşmuş Türkiye'nin en büyük sodalı gölü." }, geometry: { type: "Point", coordinates: [42.9, 38.6] } },
    { type: "Feature", properties: { id: 27, name: "Marmara Denizi", difficulty: "medium", zoom: 8, fact: "İstanbul ve Çanakkale boğazlarıyla çevrili, Kapıdağ Yarımadası'nı barındıran iç deniz." }, geometry: { type: "Point", coordinates: [28.2, 40.7] } },
    { type: "Feature", properties: { id: 28, name: "Cebelitarık Boğazı", difficulty: "medium", zoom: 9, fact: "Atlas Okyanusu ile Akdeniz'i birleştiren, Avrupa ile Afrika arasındaki en dar deniz geçidi." }, geometry: { type: "Point", coordinates: [-5.5, 36.0] } },

    // --- ZOR (14) ---
    { type: "Feature", properties: { id: 29, name: "Sri Lanka", difficulty: "hard", zoom: 8, fact: "Hindistan'ın güneydoğusunda damla biçimli kıyısıyla dikkat çeken Hint Okyanusu adası." }, geometry: { type: "Point", coordinates: [80.7, 7.8] } },
    { type: "Feature", properties: { id: 30, name: "Sicilya Adası", difficulty: "hard", zoom: 8, fact: "Messina Boğazı ile İtalya anakarasından ayrılan, üçgen formlu Akdeniz'in en büyük adası." }, geometry: { type: "Point", coordinates: [14.1, 37.6] } },
    { type: "Feature", properties: { id: 31, name: "Tayvan", difficulty: "hard", zoom: 8, fact: "Doğu ve Güney Çin denizleri arasında yaprak formunda uzanan dağlık Pasifik adası." }, geometry: { type: "Point", coordinates: [121.0, 23.7] } },
    { type: "Feature", properties: { id: 32, name: "Kırım Yarımadası", difficulty: "hard", zoom: 8, fact: "Karadeniz'in kuzeyinde Azak Denizi'ni çevreleyen elmas biçimli yarımada." }, geometry: { type: "Point", coordinates: [34.1, 45.3] } },
    { type: "Feature", properties: { id: 33, name: "Baja California (Meksika)", difficulty: "hard", zoom: 6, fact: "Pasifik Okyanusu ile Kaliforniya Körfezi arasında 1.200 km boyunca uzanan ince yarımada." }, geometry: { type: "Point", coordinates: [-112.5, 27.5] } },
    { type: "Feature", properties: { id: 34, name: "Girit Adası", difficulty: "hard", zoom: 9, fact: "Ege Denizi'nin güney sınırını oluşturan, doğu-batı yönlü uzun Akdeniz adası." }, geometry: { type: "Point", coordinates: [24.9, 35.2] } },
    { type: "Feature", properties: { id: 35, name: "Sardinya Adası", difficulty: "hard", zoom: 8, fact: "Tiren Denizi'nin batısında yer alan, dikdörtgene yakın kıyı formuna sahip ikinci büyük Akdeniz adası." }, geometry: { type: "Point", coordinates: [9.0, 40.0] } },
    { type: "Feature", properties: { id: 36, name: "Korsika Adası", difficulty: "hard", zoom: 9, fact: "Sardinya'nın hemen kuzeyinde yer alan, sarp dağlık kıyı şeridine sahip Fransız adası." }, geometry: { type: "Point", coordinates: [9.1, 42.1] } },
    { type: "Feature", properties: { id: 37, name: "Tuz Gölü (İç Anadolu)", difficulty: "hard", zoom: 9, fact: "Ankara, Konya ve Aksaray sınırlarında yer alan, mevsimsel su çekilmesiyle şekil değiştiren tektonik göl." }, geometry: { type: "Point", coordinates: [33.4, 38.75] } },
    { type: "Feature", properties: { id: 38, name: "Kamçatka Yarımadası", difficulty: "hard", zoom: 6, fact: "Rusya'nın Uzak Doğu kıyısında Ohotsk Denizi ile Pasifik arasında uzanan volkanik yarımada." }, geometry: { type: "Point", coordinates: [160.0, 56.5] } },
    { type: "Feature", properties: { id: 39, name: "Yukatan Yarımadası", difficulty: "hard", zoom: 7, fact: "Meksika Körfezi ile Karayip Denizi'ni ayıran, kuzey kıyısı kireçtaşı obruklarıyla kaplı yarımada." }, geometry: { type: "Point", coordinates: [-89.0, 19.8] } },
    { type: "Feature", properties: { id: 40, name: "Hürmüz Boğazı", difficulty: "hard", zoom: 8, fact: "Basra Körfezi'ni Umman Körfezi'ne bağlayan, keskin kıvrımıyla dikkat çeken deniz geçidi." }, geometry: { type: "Point", coordinates: [56.3, 26.6] } },
    { type: "Feature", properties: { id: 41, name: "Sina Yarımadası & Süveyş", difficulty: "hard", zoom: 8, fact: "Süveyş ve Akabe körfezleri arasında üçgen formda uzanan, Afrika ile Asya arasındaki kara köprüsü." }, geometry: { type: "Point", coordinates: [33.5, 29.8] } },
    { type: "Feature", properties: { id: 42, name: "Panama Kıstağı", difficulty: "hard", zoom: 8, fact: "Kuzey ve Güney Amerika'yı birleştiren, Karayip Denizi ile Pasifik arasındaki dar kıvrımlı kara parçası." }, geometry: { type: "Point", coordinates: [-79.8, 9.0] } }
  ]
};

function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 2. CLOSURE #1: Taktiksel Web Audio Ses Motoru (Harici dosya gerektirmez)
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

// 3. CLOSURE #2: Liderlik Tablosu Deposu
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
      return localStorage.getItem(USER_KEY) || "";
    },
    setLastUsername(name) {
      localStorage.setItem(USER_KEY, name);
    },
    addEntry({ username, score, accuracy, avgScans }) {
      const entry = { id: Date.now(), username, score, accuracy, avgScans };
      const list = [...load(), entry]
        .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
        .slice(0, 10);
      localStorage.setItem(LB_KEY, JSON.stringify(list));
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
      localStorage.removeItem(LB_KEY);
    }
  };
}

// 4. CLOSURE #3: Oyun Motoru (Durum + Tekrar Önleyici Deste + Puanlama)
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
      if (currentRound < 3) return { tier: "easy", label: "KOLAY", duration: 25, maxScans: 5, radius: 135 };
      if (currentRound < 7) return { tier: "medium", label: "ORTA", duration: 20, maxScans: 4, radius: 112 };
      return { tier: "hard", label: "ZOR", duration: 15, maxScans: 3, radius: 94 };
    },

    recordAnswer({ isCorrect, timeSpent, duration, scansUsed, maxScans, featureName }) {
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

// 5. CLOSURE #4: Tam Opak & Smooth Animasyonlu Sis Kontrolcüsü
function createFogController(canvas, leafletMap) {
  const ctx = canvas.getContext("2d");
  let holes = [];
  let maxScans = 5;
  let radius = 120;
  let animFrameId = null;

  function drawTacticalGrid() {
    ctx.strokeStyle = "rgba(230, 34, 68, 0.055)";
    ctx.lineWidth = 1;
    const step = 56;
    for (let x = 0; x < canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function renderFrame(now = performance.now()) {
    let needsMoreFrames = false;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // %100 Opak Antrasit Sis
    ctx.fillStyle = "#0f1116";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawTacticalGrid();

    holes.forEach((hole) => {
      const elapsed = now - hole.createdAt;
      const t = Math.min(1, elapsed / 440);
      const eased = 1 - Math.pow(1 - t, 3);
      const currentR = Math.max(8, hole.targetR * eased);
      if (t < 1) needsMoreFrames = true;

      const pt = leafletMap.latLngToContainerPoint(hole.latlng);

      // 5 duraklı yumuşak sis geçişi
      ctx.globalCompositeOperation = "destination-out";
      const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, currentR);
      grad.addColorStop(0.0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.38, "rgba(0, 0, 0, 0.96)");
      grad.addColorStop(0.64, "rgba(0, 0, 0, 0.5)");
      grad.addColorStop(0.84, "rgba(0, 0, 0, 0.14)");
      grad.addColorStop(1.0, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, currentR, 0, Math.PI * 2);
      ctx.fill();

      // Sönerek kaybolan kırmızı radar halkası
      const pulseT = Math.min(1, elapsed / 600);
      if (pulseT < 1) {
        needsMoreFrames = true;
        ctx.globalCompositeOperation = "source-over";
        const pulseR = hole.targetR * (0.28 + 0.74 * pulseT);
        const alpha = (1 - pulseT) * 0.65;
        ctx.strokeStyle = `rgba(255, 56, 92, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    if (needsMoreFrames) {
      animFrameId = requestAnimationFrame(renderFrame);
    } else {
      animFrameId = null;
    }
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
    punchAt(clientX, clientY) {
      if (holes.length >= maxScans) return null;
      const latlng = leafletMap.containerPointToLatLng([clientX, clientY]);
      holes.push({ latlng, targetR: radius, createdAt: performance.now() });
      if (!animFrameId) animFrameId = requestAnimationFrame(renderFrame);
      if (holes.length >= maxScans) canvas.classList.add("depleted");
      return { latlng, used: holes.length, remaining: maxScans - holes.length };
    },
    reveal() {
      canvas.classList.add("revealed");
    },
    getUsedCount() {
      return holes.length;
    }
  };
}

// 6. CLOSURE #5: Geri Sayım Zamanlayıcısı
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

// 7. HARİTA KURULUMU (API Anahtarı İstemeyen Esri Katmanları)
const BASEMAPS = {
  terrain: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri &mdash; USGS, Esri, TANA, DeLorme, NPS", maxZoom: 13 }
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

// Açılış ekranında arka plan haritasının yavaşça kayması (canlı oyun atmosferi)
let menuDriftInterval = null;
function startMenuDrift() {
  stopMenuDrift();
  map.setView([38.5, 25.0], 5, { animate: false });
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

// 8. DOM REFERANSLARI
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
  usernameInput: document.getElementById("username-input"),
  usernameError: document.getElementById("username-error"),
  modeButtons: document.querySelectorAll(".mode-btn"),
  startHighscore: document.getElementById("start-highscore"),
  startBtn: document.getElementById("start-btn"),
  startLbBody: document.getElementById("start-leaderboard-body"),
  clearLbBtn: document.getElementById("clear-lb-btn"),
  howtoModal: document.getElementById("howto-modal"),
  howtoOpenBtn: document.getElementById("howto-open-btn"),
  howtoCloseBtn: document.getElementById("howto-close-btn"),
  muteBtnMenu: document.getElementById("mute-btn-menu"),
  muteBtnHud: document.getElementById("mute-btn-hud"),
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

// Örnekleri Oluştur
const sfx = createSoundFX();
const leaderboard = createLeaderboardStore();
const game = createGameEngine();
const fog = createFogController(dom.fogCanvas, map);
const timer = createRoundTimer();

let activeMarker = null;
let roundActive = false;
let resultsChart = null;
let bannerTimeout = null;

// Başlangıç Ayarları
dom.usernameInput.value = leaderboard.getLastUsername();
renderLeaderboardTable(dom.startLbBody, leaderboard.getTop());
dom.startHighscore.textContent = leaderboard.getHighScore();
startMenuDrift();

// 9. DOM YARDIMCILARI (SVG Canlar + Liderlik Tablosu)
function renderLives(current, max) {
  dom.lives.innerHTML = "";
  for (let i = 0; i < max; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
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
    td.textContent = "Henüz kayıtlı skor yok. İlk skoru sen yaz.";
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
    tdAcc.textContent = `%${item.accuracy}`;

    const tdScore = document.createElement("td");
    tdScore.className = "score-cell";
    tdScore.textContent = item.score;

    tr.append(tdRank, tdName, tdAcc, tdScore);
    tbody.appendChild(tr);
  });
}

function showRoundBanner(roundNum, totalRounds, diffLabel) {
  if (bannerTimeout) clearTimeout(bannerTimeout);
  dom.roundBannerSub.textContent = `TUR ${String(roundNum).padStart(2, "0")} / ${totalRounds}`;
  dom.roundBannerTitle.textContent = `${diffLabel} SEVİYE`;
  dom.roundBanner.classList.add("hidden");
  void dom.roundBanner.offsetWidth;
  dom.roundBanner.classList.remove("hidden");

  bannerTimeout = setTimeout(() => {
    dom.roundBanner.classList.add("hidden");
  }, 1200);
}

// 10. OYUN AKIŞI
function startGame() {
  // Oyun zaten sürüyorsa tekrar başlatma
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
  dom.hudPlayer.textContent = username.toUpperCase();

  dom.startScreen.classList.add("hidden");
  dom.gameoverScreen.classList.add("hidden");
  dom.fogCanvas.classList.remove("hidden");
  dom.hud.classList.remove("hidden");

  loadRound();
}

function loadRound() {
  if (activeMarker) {
    map.removeLayer(activeMarker);
    activeMarker = null;
  }

  const feature = game.getCurrentFeature();
  const state = game.getState();
  const config = game.getRoundConfig();
  const [lng, lat] = feature.geometry.coordinates;

  roundActive = true;

  // Önce %100 opak sisi kapat, sonra konumu ortala
  fog.reset(config.maxScans, config.radius);
  map.setView([lat, lng], feature.properties.zoom, { animate: false });
  map.panBy([0, 48], { animate: false });

  showRoundBanner(state.currentRound, state.totalRounds, config.label);

  // HUD Güncelle
  dom.round.textContent = `${String(state.currentRound).padStart(2, "0")}/${state.totalRounds}`;
  dom.difficulty.textContent = config.label;
  dom.score.textContent = state.score;
  dom.streak.textContent = `x${Math.min(2.0, 1 + state.streak * 0.2).toFixed(1)}`;
  renderLives(state.lives, state.maxLives);
  renderScanPips(config.maxScans, 0);

  // Orta Paneli Şık Moduna Al
  dom.resultView.classList.add("hidden");
  dom.optionsView.classList.remove("hidden");
  dom.answerPanel.classList.remove("hidden");
  dom.signalBadge.className = "signal-badge";
  dom.signalBadge.textContent = `Sisi kazımak için haritaya tıkla (${config.maxScans} tarama hakkı)`;

  // 4 Şık Oluştur (çeldiriciler zorluğa göre mekânsal olarak seçilir)
  const distractors = pickDistractors(feature, config.tier);
  const choices = fisherYatesShuffle([feature, ...distractors]);
  renderOptions(choices, feature.properties.id);

  timer.start(
    config.duration,
    (remaining) => {
      const pct = (remaining / config.duration) * 100;
      dom.timerBar.style.width = `${pct}%`;
      dom.timerText.textContent = `${remaining.toFixed(1)}s`;
      dom.timerBar.style.background =
        pct < 30 ? "#ff385c" : "linear-gradient(90deg, #e62244, #ff5c77)";
    },
    (duration) => {
      handleAnswer(null, feature, duration, config);
    }
  );
}

// Çeldirici seçimi: kolay turda uzak bölgeler, zor turda hedefe en yakın bölgeler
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
    btn.innerHTML = `<span class="key-num">${index + 1}</span><span>${choice.properties.name}</span>`;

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

  const earned = game.recordAnswer({
    isCorrect,
    timeSpent,
    duration: config.duration,
    scansUsed,
    maxScans: config.maxScans,
    featureName: feature.properties.name
  });

  // Haritada gerçek merkezi işaretle
  const [lng, lat] = feature.geometry.coordinates;
  activeMarker = L.circleMarker([lat, lng], {
    radius: 10,
    color: isCorrect ? "#22c55e" : "#ff385c",
    fillColor: isCorrect ? "#22c55e" : "#ff385c",
    fillOpacity: 0.45,
    weight: 3
  }).addTo(map);

  const state = game.getState();
  dom.score.textContent = state.score;
  dom.streak.textContent = `x${Math.min(2.0, 1 + state.streak * 0.2).toFixed(1)}`;
  renderLives(state.lives, state.maxLives);

  // Orta Paneli Doğrudan Sonuç + Sonraki Tur Moduna Çevir
  dom.feedbackStatus.textContent = isCorrect
    ? "DOĞRU TESPİT"
    : selectedBtn
    ? "YANLIŞ TAHMİN"
    : "SÜRE DOLDU";
  dom.feedbackStatus.className = `status-stamp ${isCorrect ? "ok" : "fail"}`;

  dom.feedbackPoints.textContent = isCorrect ? `+${earned} PUAN` : "-1 CAN";
  dom.feedbackPoints.className = `points-stamp mono ${isCorrect ? "ok" : ""}`;

  dom.feedbackTitle.textContent = feature.properties.name;
  dom.feedbackFact.textContent = feature.properties.fact;

  if (!isCorrect && selectedBtn) {
    dom.feedbackChoice.textContent = `Senin seçimin: ${selectedBtn.dataset.name}`;
    dom.feedbackChoice.classList.remove("hidden");
  } else {
    dom.feedbackChoice.classList.add("hidden");
  }

  dom.feedbackMeta.textContent = `TARAMA: ${scansUsed}/${config.maxScans}  //  KONUM: ${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
  dom.nextBtnLabel.textContent = game.hasNextRound() ? "SONRAKİ TUR" : "RAPORU GÖR";

  dom.optionsView.classList.add("hidden");
  dom.resultView.classList.remove("hidden");
}

function nextStep() {
  // Tur aktifken veya sonuç paneli kapalıyken ilerleme yapma (çift tetiklenmeyi önler)
  if (roundActive || dom.resultView.classList.contains("hidden")) return;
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

  const bestScore = leaderboard.getHighScore();
  dom.startHighscore.textContent = bestScore;
  renderLeaderboardTable(dom.startLbBody, list);
  renderLeaderboardTable(dom.endLbBody, list, entryId);

  dom.gameoverTitle.textContent =
    state.lives > 0 ? "KEŞİF GÖREVİ TAMAMLANDI" : "CANLAR TÜKENDİ";
  dom.gameoverPlayer.textContent = `OPERATÖR: ${state.playerName.toUpperCase()}`;
  dom.finalScore.textContent = state.score;
  dom.finalHighscore.textContent = bestScore;
  dom.finalAccuracy.textContent = `%${accuracy}`;
  dom.finalAvgscans.textContent = avgScans;

  renderPerformanceChart(state.history);
}

function returnToMenu() {
  dom.gameoverScreen.classList.add("hidden");
  dom.startScreen.classList.remove("hidden");
  renderLeaderboardTable(dom.startLbBody, leaderboard.getTop());
  dom.startHighscore.textContent = leaderboard.getHighScore();
  startMenuDrift();
}

// 11. BONUS KÜTÜPHANE: Chart.js Performans Grafiği
function renderPerformanceChart(history) {
  if (resultsChart) resultsChart.destroy();

  resultsChart = new Chart(dom.chartCanvas, {
    type: "bar",
    data: {
      labels: history.map((h) => `T${h.round}`),
      datasets: [
        {
          label: "Kazanılan Puan",
          data: history.map((h) => h.earned),
          backgroundColor: history.map((h) =>
            h.isCorrect ? "rgba(230, 34, 68, 0.82)" : "rgba(100, 116, 139, 0.4)"
          ),
          borderRadius: 2,
          yAxisID: "y"
        },
        {
          label: "Kullanılan Tarama",
          data: history.map((h) => h.scansUsed),
          type: "line",
          borderColor: "#38bdf8",
          backgroundColor: "#38bdf8",
          tension: 0.3,
          yAxisID: "y1"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#cbd5e1", font: { family: "JetBrains Mono", size: 11 } } }
      },
      scales: {
        x: { ticks: { color: "#949ba8" }, grid: { color: "rgba(255,255,255,0.05)" } },
        y: {
          position: "left",
          ticks: { color: "#ff385c" },
          grid: { color: "rgba(255,255,255,0.05)" }
        },
        y1: {
          position: "right",
          min: 0,
          max: 5,
          ticks: { stepSize: 1, color: "#38bdf8" },
          grid: { drawOnChartArea: false }
        }
      }
    }
  });
}

// 12. EVENT HANDLER'LAR
// EVENT HANDLER #1: Sis Canvas Tıklama (Smooth Kazıma + Jeodezik Sinyal Ölçümü)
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

  if (distKm < threshold * 0.45) {
    dom.signalBadge.className = "signal-badge hot";
    dom.signalBadge.textContent = `Sinyal GÜÇLÜ — Merkeze çok yakınsın (${result.remaining} hak kaldı)`;
  } else if (distKm < threshold) {
    dom.signalBadge.className = "signal-badge warm";
    dom.signalBadge.textContent = `Sinyal ORTA — Bölge çevresindesin (${result.remaining} hak kaldı)`;
  } else {
    dom.signalBadge.className = "signal-badge cold";
    dom.signalBadge.textContent = `Sinyal ZAYIF — Başka bir noktayı tara (${result.remaining} hak kaldı)`;
  }
});

// EVENT HANDLER #2: Klavye Kısayolları (1-4 Şık, Enter Sonraki Tur, Esc Modal Kapat)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !dom.howtoModal.classList.contains("hidden")) {
    dom.howtoModal.classList.add("hidden");
    return;
  }

  if (roundActive && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btn = dom.optionsGrid.children[idx];
    if (btn && !btn.disabled) btn.click();
  } else if (!roundActive && e.key === "Enter") {
    // preventDefault: odaktaki butonun varsayılan click'i ikinci kez tetiklenmesin
    if (!dom.resultView.classList.contains("hidden") && !dom.answerPanel.classList.contains("hidden")) {
      e.preventDefault();
      nextStep();
    } else if (!dom.gameoverScreen.classList.contains("hidden")) {
      // Odakta bir buton varsa (ör. ANA MENÜ) onun kendi davranışı çalışsın
      if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
      e.preventDefault();
      startGame();
    } else if (!dom.startScreen.classList.contains("hidden") && document.activeElement === dom.usernameInput) {
      e.preventDefault();
      startGame();
    }
  }
});

// EVENT HANDLER #3: Pencere Yeniden Boyutlandırma (Harita + LatLng Deliklerini Yeniden Çizer)
window.addEventListener("resize", () => {
  map.invalidateSize();
  if (!dom.fogCanvas.classList.contains("hidden")) {
    fog.resize();
  }
});

// Altlık Harita Seçici (Açılışta arka plan haritasını da anında değiştirir)
dom.modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    dom.modeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedBasemapKey = btn.dataset.map;

    const nextLayer = BASEMAPS[selectedBasemapKey];
    if (nextLayer && activeTileLayer !== nextLayer) {
      map.removeLayer(activeTileLayer);
      activeTileLayer = nextLayer.addTo(map);
    }
  });
});

// Ses Aç/Kapat Senkronizasyonu
function handleMuteToggle() {
  const isMuted = sfx.toggleMute();
  dom.muteBtnMenu.classList.toggle("muted", isMuted);
  dom.muteBtnHud.classList.toggle("muted", isMuted);
}
dom.muteBtnMenu.addEventListener("click", handleMuteToggle);
dom.muteBtnHud.addEventListener("click", handleMuteToggle);

// Menü ve Modal Etkileşimleri
dom.startBtn.addEventListener("click", startGame);
dom.nextRoundBtn.addEventListener("click", nextStep);
dom.restartBtn.addEventListener("click", startGame);
dom.menuBtn.addEventListener("click", returnToMenu);
dom.usernameInput.addEventListener("input", () => dom.usernameError.classList.add("hidden"));
dom.howtoOpenBtn.addEventListener("click", () => dom.howtoModal.classList.remove("hidden"));
dom.howtoCloseBtn.addEventListener("click", () => dom.howtoModal.classList.add("hidden"));
dom.howtoModal.addEventListener("click", (e) => {
  if (e.target === dom.howtoModal) dom.howtoModal.classList.add("hidden");
});
dom.clearLbBtn.addEventListener("click", () => {
  leaderboard.clear();
  renderLeaderboardTable(dom.startLbBody, []);
  dom.startHighscore.textContent = "0";
});