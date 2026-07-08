// KPSS Coğrafya Harita Oyunu - Ana Oyun Motoru (app.js)

// Küresel Durum Yönetimi (State)
window.isGameMode = false;
let gameStats = {
  totalCities: 81,
  completedCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  guessedCities: {} // cityName -> 'correct' | 'incorrect'
};

// Aktif olarak tahmin edilen şehir
let activeGuessCity = null; 

// Ses Efektleri Sentezleyici (Web Audio API)
const SoundManager = {
  ctx: null,
  muted: false,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  },

  playSuccess() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // 1. Ton (C5)
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.15);

    // 2. Ton (E5) - Gecikmeli
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(659.25, now + 0.08); // E5
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.15, now + 0.08);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.25);
  },

  playError() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now); // Düşük kalın ses
    osc.frequency.linearRampToValueAtTime(100, now + 0.25); // Frekans düşüşü
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  },

  playVictory() {
    if (this.muted) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // Triumphant Fanfare (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.12);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.setValueAtTime(0.15, now + index * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.01, now + index * 0.12 + 0.35);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + index * 0.12);
      osc.stop(now + index * 0.12 + 0.35);
    });
  }
};

// Uygulama Başlangıcı
document.addEventListener("DOMContentLoaded", () => {
  // Haritayı başlat
  initMap();
  
  // Arayüz olay dinleyicilerini bağla
  setupUIEvents();
  
  // Varsayılan olarak Atlas panelini göster
  showPanel("atlas-intro");
});

// UI Event Listeners
function setupUIEvents() {
  // Mod Değiştirme Butonu (Atlas / Oyun)
  const modeBtn = document.getElementById("mode-toggle-btn");
  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      toggleGameMode();
    });
  }

  // Arama Kutusu (Atlas Modunda Arama)
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      handleAtlasSearch(e.target.value);
    });
  }

  // Oyun Tahmin Girdisi
  const guessInput = document.getElementById("guess-input");
  if (guessInput) {
    guessInput.addEventListener("input", (e) => {
      handleGuessInput(e.target.value);
    });
    guessInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        submitGuess();
      }
    });
  }

  // Tahmin Et Butonu
  const submitBtn = document.getElementById("submit-guess-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", submitGuess);
  }

  // Pas Geç Butonu
  const passBtn = document.getElementById("pass-guess-btn");
  if (passBtn) {
    passBtn.addEventListener("click", passGuess);
  }

  // Sesi Kapat Butonu
  const muteBtn = document.getElementById("mute-toggle-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      SoundManager.muted = !SoundManager.muted;
      muteBtn.innerHTML = SoundManager.muted ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
      muteBtn.classList.toggle("muted", SoundManager.muted);
    });
  }

  // Haritayı Sıfırla Butonu
  const resetBtn = document.getElementById("reset-zoom-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      resetZoom();
      if (!window.isGameMode) {
        showPanel("atlas-intro");
      }
    });
  }

  // Yeniden Başlat Butonu
  const restartBtn = document.getElementById("restart-game-btn");
  if (restartBtn) {
    restartBtn.addEventListener("click", resetGame);
  }

  // Tema Değiştirme (Açık/Koyu Mod)
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", newTheme);
      themeBtn.innerHTML = newTheme === "light" ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
      localStorage.setItem("kpss-theme", newTheme);
    });

    // Kayıtlı temayı yükle
    const savedTheme = localStorage.getItem("kpss-theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeBtn.innerHTML = savedTheme === "light" ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  }

  // Atlas Tabları Olay Dinleyicileri
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const tabName = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      document.getElementById(`tab-${tabName}`).classList.add("active");
    });
  });
}

// Modlar Arasında Geçiş Yapma
function toggleGameMode() {
  window.isGameMode = !window.isGameMode;
  const modeBtn = document.getElementById("mode-toggle-btn");
  const searchContainer = document.querySelector(".search-container");
  
  // Haritadaki tüm yolların stilini temizle
  document.querySelectorAll(".province-path").forEach(path => {
    path.className = "province-path";
  });
  
  // Bulunan şehir etiketlerini temizle
  document.querySelectorAll(".city-label-text").forEach(el => el.remove());

  resetZoom();

  if (window.isGameMode) {
    // Oyun Moduna Geç
    modeBtn.innerHTML = '<i class="fas fa-graduation-cap"></i> Atlas Modu';
    modeBtn.classList.add("game-mode-active");
    if (searchContainer) searchContainer.style.display = "none";
    
    // Oyunu sıfırla ve başlat
    resetGame();
  } else {
    // Atlas Moduna Geç
    modeBtn.innerHTML = '<i class="fas fa-gamepad"></i> Şehir Bulma Oyunu';
    modeBtn.classList.remove("game-mode-active");
    if (searchContainer) searchContainer.style.display = "flex";
    
    // Atlas görünümünü sıfırla
    showPanel("atlas-intro");
    
    // Şehirleri coğrafi bölgelere göre renklendir
    colorizeMapByRegions();
  }
}

// Haritayı Coğrafi Bölgelere Göre Renklendirme (Atlas Modu)
function colorizeMapByRegions() {
  document.querySelectorAll(".province-path").forEach(path => {
    const regId = path.getAttribute("data-region");
    if (regId) {
      path.classList.add(`region-${regId}`);
    }
  });
}

// Panel Gösterimi (Helper)
function showPanel(panelId) {
  const panels = ["atlas-intro", "atlas-details", "game-play", "game-finished"];
  panels.forEach(p => {
    const el = document.getElementById(p);
    if (el) {
      if (p === panelId) {
        el.style.display = "flex";
        el.classList.add("fade-in");
      } else {
        el.style.display = "none";
        el.classList.remove("fade-in");
      }
    }
  });
}

// Şehir Tıklama Olay Yönlendirici (map.js'den çağrılır)
function handleCityClick(cityName, regionId) {
  if (window.isGameMode) {
    // Oyun modundaysa ve şehir zaten tahmin edilmediyse tahmin paneline al
    if (gameStats.guessedCities[cityName]) {
      // Zaten tahmin edilmişse detaylarını oku
      showCityAtlasDetails(cityName, regionId);
      zoomToCity(cityName);
      return;
    }
    
    startCityGuess(cityName);
  } else {
    // Atlas modundaysa şehir detaylarını yükle ve yakınlaş
    showCityAtlasDetails(cityName, regionId);
    zoomToCity(cityName);
  }
}

// --- ATLAS MODU MANTIĞI ---

// Atlas Arama Kutusu Yönetimi
function handleAtlasSearch(query) {
  const normQuery = turkishNormalize(query);
  const searchSuggestions = document.getElementById("search-suggestions");
  if (!searchSuggestions) return;

  if (normQuery.length < 1) {
    searchSuggestions.style.display = "none";
    return;
  }

  // Aramaya uyan şehirleri bul
  const matches = Object.keys(cityDisplayNames).filter(key => {
    const displayName = cityDisplayNames[key];
    return turkishNormalize(key).includes(normQuery) || turkishNormalize(displayName).includes(normQuery);
  });

  if (matches.length > 0) {
    searchSuggestions.innerHTML = "";
    matches.slice(0, 5).forEach(cityKey => {
      const item = document.createElement("div");
      item.className = "suggestion-item";
      item.textContent = cityDisplayNames[cityKey] || cityKey;
      item.addEventListener("click", () => {
        const regId = provinceToRegion[cityKey];
        showCityAtlasDetails(cityKey, regId);
        zoomToCity(cityKey);
        searchSuggestions.style.display = "none";
        document.getElementById("search-input").value = "";
      });
      searchSuggestions.appendChild(item);
    });
    searchSuggestions.style.display = "block";
  } else {
    searchSuggestions.style.display = "none";
  }
}

// Şehir Detaylarını Panelde Gösterme (Atlas & Oyun Sonu)
function showCityAtlasDetails(cityName, regionId) {
  const cityData = getCityData(cityName);
  if (!cityData) return;

  showPanel("atlas-details");
  
  // Şehir Başlıkları
  document.getElementById("atlas-city-title").textContent = cityData.name;
  document.getElementById("atlas-city-subtitle").textContent = `${cityData.region} - KPSS Coğrafya Atlası`;

  // Genel Açıklama ve Sınav Notu
  document.getElementById("atlas-city-desc").textContent = cityData.desc;
  
  // Kalın vurguları HTML strong yapısına çevir
  const formattedNote = cityData.kpssNote.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  document.getElementById("atlas-city-note").innerHTML = formattedNote;

  // İlgili bölge detaylarını tablara doldur
  const regionData = geographyData.regions[regionId];
  if (regionData) {
    fillRegionTabDetails(regionData);
  }
}

// Bölge Bilgilerini Tab Panellerine Yerleştirme
function fillRegionTabDetails(regData) {
  // 1. İklim & Bitki Örtüsü
  document.getElementById("climate-title").textContent = regData.climate.title;
  document.getElementById("climate-desc").textContent = regData.climate.description;
  document.getElementById("climate-veg").textContent = regData.climate.vegetation;
  document.getElementById("climate-rain").textContent = regData.climate.rainfall;

  // Yağış Grafiği
  const barChart = document.getElementById("bar-chart");
  if (barChart) {
    barChart.innerHTML = "";
    const maxVal = Math.max(...regData.climate.chartData);
    regData.climate.chartData.forEach(val => {
      const bar = document.createElement("div");
      bar.className = "chart-bar";
      const heightPercent = (val / maxVal) * 100;
      bar.style.height = `${heightPercent}%`;
      bar.innerHTML = `<div class="chart-bar-tooltip">${val} mm</div>`;
      barChart.appendChild(bar);
    });
  }

  // 2. Toprak Tipleri
  const soilContainer = document.getElementById("soil-list");
  if (soilContainer) {
    soilContainer.innerHTML = "";
    regData.soil.types.forEach(s => {
      const card = document.createElement("div");
      card.className = "info-item-card";
      card.innerHTML = `
        <div class="card-header-badge">
          <span class="badge-title">${s.name}</span>
          <span class="badge-subtitle">${s.location}</span>
        </div>
        <p class="card-desc">${s.desc}</p>
      `;
      soilContainer.appendChild(card);
    });
  }

  // 3. Yer Şekilleri (Dağlar, Ovalar, Platolar)
  const mtContainer = document.getElementById("mountains-list");
  if (mtContainer) {
    mtContainer.innerHTML = regData.landforms.mountains.map(m => `<span class="badge-item mountain">${m}</span>`).join("");
  }
  const plContainer = document.getElementById("plains-list");
  if (plContainer) {
    plContainer.innerHTML = regData.landforms.plains.map(p => `<span class="badge-item plain">${p}</span>`).join("");
  }
  const ptContainer = document.getElementById("plateaus-list");
  if (ptContainer) {
    ptContainer.innerHTML = regData.landforms.plateaus.map(pl => `<span class="badge-item plateau">${pl}</span>`).join("");
  }

  // 4. Akarsu & Göller
  const rivContainer = document.getElementById("rivers-list");
  if (rivContainer) {
    rivContainer.innerHTML = regData.water.rivers.map(r => `<span class="badge-item river">${r}</span>`).join("");
  }
  const lakeContainer = document.getElementById("lakes-list");
  if (lakeContainer) {
    lakeContainer.innerHTML = "";
    regData.water.lakes.forEach(l => {
      const card = document.createElement("div");
      card.className = "info-item-card";
      card.style.borderLeftColor = "var(--accent-cyan)";
      card.innerHTML = `
        <div class="card-header-badge">
          <span class="badge-title" style="color:var(--accent-cyan)">${l.name}</span>
          <span class="badge-subtitle" style="background:rgba(0,242,254,0.1);color:var(--accent-cyan)">${l.type}</span>
        </div>
      `;
      lakeContainer.appendChild(card);
    });
  }

  // 5. Madenler & Enerji
  const minContainer = document.getElementById("minerals-list");
  if (minContainer) {
    minContainer.innerHTML = "";
    if (regData.minerals && regData.minerals.length > 0) {
      regData.minerals.forEach(m => {
        const card = document.createElement("div");
        card.className = "info-item-card";
        card.style.borderLeftColor = "var(--accent-purple)";
        card.innerHTML = `
          <div class="card-header-badge">
            <span class="badge-title" style="color:var(--accent-purple)"><i class="fas fa-gem"></i> ${m.name}</span>
            <span class="badge-subtitle" style="background:rgba(127,0,255,0.1);color:var(--accent-purple)">${m.location}</span>
          </div>
          <p class="card-desc">${m.desc}</p>
        `;
        minContainer.appendChild(card);
      });
    } else {
      minContainer.innerHTML = "<p class='card-desc'>Bu bölgede KPSS müfredatına dahil öncelikli maden yatağı bulunmamaktadır.</p>";
    }
  }

  // 6. KPSS Notları
  const noteContainer = document.getElementById("hotnotes-list");
  if (noteContainer) {
    noteContainer.innerHTML = "";
    regData.kpssHotNotes.forEach(note => {
      const card = document.createElement("div");
      card.className = "hot-note-box";
      
      const formattedNote = note.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      card.innerHTML = `
        <i class="fas fa-fire hot-note-icon"></i>
        <p class="hot-note-text">${formattedNote}</p>
      `;
      noteContainer.appendChild(card);
    });
  }
}


// --- OYUN MODU MANTIĞI ---

// Yeni Oyunu Sıfırlama
function resetGame() {
  gameStats = {
    totalCities: 81,
    completedCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    guessedCities: {}
  };
  
  activeGuessCity = null;

  // Haritayı tamamen temizle (tüm renklendirmeleri sil)
  document.querySelectorAll(".province-path").forEach(path => {
    path.className = "province-path";
  });
  
  // Bulunan şehir etiketlerini temizle
  document.querySelectorAll(".city-label-text").forEach(el => el.remove());

  // Arayüz istatistiklerini güncelle
  updateGameStatsUI();

  // Harita zoomunu sıfırla
  resetZoom();

  // Giriş/Soru panelini aç
  showPanel("game-play");

  // İlk aşamada kullanıcıdan haritada bir şehre tıklamasını iste
  setGameQuestionPrompt(null);
}

// Soru Durumunu Güncelleme
function setGameQuestionPrompt(cityName) {
  const promptBox = document.getElementById("game-question-box");
  const guessInputContainer = document.querySelector(".guess-input-container");
  const feedbackBox = document.getElementById("game-feedback-box");
  const guessInput = document.getElementById("guess-input");

  if (feedbackBox) feedbackBox.style.display = "none";
  if (guessInput) {
    guessInput.value = "";
    guessInput.disabled = false;
  }
  closeSuggestions();

  if (cityName) {
    // Tahmin Edilecek Aktif Şehir Var
    activeGuessCity = cityName;
    promptBox.innerHTML = `Haritada odaklanılan şehrin adı nedir?<br><strong class="highlight-q">Bura Nere?</strong>`;
    if (guessInputContainer) guessInputContainer.style.display = "flex";
    if (guessInput) guessInput.focus();
  } else {
    // Boşta, haritadan tıklama bekleniyor
    activeGuessCity = null;
    promptBox.innerHTML = `<i class="fas fa-mouse-pointer pulsing-icon"></i> Oyuna başlamak için haritadan gri renkteki <strong class="highlight-q">herhangi bir şehre tıklayın!</strong>`;
    if (guessInputContainer) guessInputContainer.style.display = "none";
  }
}

// Şehir Tahmin Aşamasını Başlatma (Şehre tıklanınca)
function startCityGuess(cityName) {
  // Eğer bu şehir zaten çözüldüyse işlem yapma
  if (gameStats.guessedCities[cityName]) return;

  // Haritada bu şehre odaklan
  zoomToCity(cityName);

  // Bu şehri soru olarak belirle
  setGameQuestionPrompt(cityName);
}

// Tahmin Girdisi Yazılırken Otomatik Tamamlama (Suggestions)
function handleGuessInput(value) {
  const normVal = turkishNormalize(value);
  const suggestionContainer = document.getElementById("guess-suggestions");
  if (!suggestionContainer) return;

  if (normVal.length < 1) {
    suggestionContainer.style.display = "none";
    return;
  }

  // Hâlâ tahmin edilmemiş şehirlerden arama yap
  const allCities = Object.keys(cityDisplayNames);
  const remainingMatches = allCities.filter(key => {
    const dispName = cityDisplayNames[key];
    return (turkishNormalize(key).startsWith(normVal) || turkishNormalize(dispName).startsWith(normVal));
  });

  if (remainingMatches.length > 0) {
    suggestionContainer.innerHTML = "";
    remainingMatches.slice(0, 5).forEach(cityKey => {
      const item = document.createElement("div");
      item.className = "suggestion-item";
      item.textContent = cityDisplayNames[cityKey] || cityKey;
      item.addEventListener("click", () => {
        document.getElementById("guess-input").value = cityDisplayNames[cityKey];
        suggestionContainer.style.display = "none";
        submitGuess(); // Otomatik olarak gönder
      });
      suggestionContainer.appendChild(item);
    });
    suggestionContainer.style.display = "block";
  } else {
    suggestionContainer.style.display = "none";
  }
}

// Öneriler Kutusunu Kapatma
function closeSuggestions() {
  const container = document.getElementById("guess-suggestions");
  if (container) container.style.display = "none";
}

// Tahmini Gönderme (Validate)
function submitGuess() {
  if (!activeGuessCity) return;

  const guessInput = document.getElementById("guess-input");
  const userGuess = guessInput.value.trim();
  if (userGuess.length === 0) return;

  closeSuggestions();

  // Doğru cevap kontrolleri (Hem key hem de display name normalizasyonunu kontrol et)
  const correctNames = [
    activeGuessCity, 
    cityDisplayNames[activeGuessCity] || activeGuessCity
  ];

  // Düzce / Duzce gibi bazı özel toleranslar
  if (activeGuessCity === "Duzce" || activeGuessCity === "Düzce") {
    correctNames.push("Duzce", "Düzce");
  }
  if (activeGuessCity === "Zinguldak" || activeGuessCity === "Zonguldak") {
    correctNames.push("Zinguldak", "Zonguldak");
  }
  if (activeGuessCity === "Kinkkale" || activeGuessCity === "Kırıkkale") {
    correctNames.push("Kinkkale", "Kırıkkale");
  }
  if (activeGuessCity === "K. Maras" || activeGuessCity === "Kahramanmaraş") {
    correctNames.push("K. Maras", "Kahramanmaraş", "k.maras");
  }

  const normalizedUserGuess = turkishNormalize(userGuess);
  const isCorrect = correctNames.some(name => turkishNormalize(name) === normalizedUserGuess);

  const path = document.getElementById(`province-${activeGuessCity}`);
  const feedbackBox = document.getElementById("game-feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDesc = document.getElementById("feedback-desc");
  const guessInputContainer = document.querySelector(".guess-input-container");

  // Kullanıcı girdisini devre dışı bırak
  guessInput.disabled = true;
  if (guessInputContainer) guessInputContainer.style.display = "none";

  const cleanCorrectName = cityDisplayNames[activeGuessCity] || activeGuessCity;

  if (isCorrect) {
    // DOĞRU CEVAP
    SoundManager.playSuccess();
    if (path) {
      path.className = "province-path correct-guess";
    }
    
    // Şehir ismini haritada göster
    if (typeof addCityLabel === "function") {
      addCityLabel(activeGuessCity);
    }

    gameStats.correctCount++;
    gameStats.streak++;
    gameStats.maxStreak = Math.max(gameStats.maxStreak, gameStats.streak);
    gameStats.score += 10 + (gameStats.streak > 1 ? Math.min(gameStats.streak * 2, 20) : 0); // Streak bonus
    gameStats.guessedCities[activeGuessCity] = 'correct';

    if (feedbackBox) {
      feedbackBox.className = "feedback-box correct";
      feedbackTitle.innerHTML = `<i class="fas fa-check-circle"></i> Doğru!`;
      feedbackDesc.textContent = `Tebrikler, burasının ${cleanCorrectName} olduğunu doğru bildiniz!`;
    }
  } else {
    // YANLIŞ CEVAP
    SoundManager.playError();
    if (path) {
      path.className = "province-path incorrect-guess";
    }
    
    // Şehir ismini haritada göster
    if (typeof addCityLabel === "function") {
      addCityLabel(activeGuessCity);
    }

    // Ekranı sallamak için viewport'a class ekle
    const viewport = document.querySelector(".map-viewport");
    if (viewport) {
      viewport.classList.add("shake-effect");
      setTimeout(() => viewport.classList.remove("shake-effect"), 500);
    }

    gameStats.incorrectCount++;
    gameStats.streak = 0; // Streak sıfırlandı
    gameStats.guessedCities[activeGuessCity] = 'incorrect';

    if (feedbackBox) {
      feedbackBox.className = "feedback-box incorrect";
      feedbackTitle.innerHTML = `<i class="fas fa-times-circle"></i> Yanlış!`;
      feedbackDesc.innerHTML = `Bilemediniz. Doğru Cevap: <strong>${cleanCorrectName}</strong>`;
    }
  }

  // Coğrafi bilgi kartını da göster (Geri bildirim kutusunun altında ek bilgi)
  const cityData = getCityData(activeGuessCity);
  const extraInfo = document.getElementById("feedback-extra-info");
  if (extraInfo && cityData) {
    const formattedNote = cityData.kpssNote.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    extraInfo.innerHTML = `
      <div class="feedback-card-info">
        <h5>${cityData.name} - ${cityData.region}</h5>
        <p>${cityData.desc}</p>
        <div class="note"><i class="fas fa-fire"></i> ${formattedNote}</div>
      </div>
    `;
    extraInfo.style.display = "block";
  } else if (extraInfo) {
    extraInfo.style.display = "none";
  }

  if (feedbackBox) feedbackBox.style.display = "block";

  // İstatistikleri güncelle
  gameStats.completedCount = gameStats.correctCount + gameStats.incorrectCount;
  updateGameStatsUI();

  // Oyunu bitirme kontrolü
  if (gameStats.completedCount === gameStats.totalCities) {
    setTimeout(() => {
      finishGame();
    }, 3000);
  }
}

// Pas Geçme Mantığı
function passGuess() {
  if (!activeGuessCity) return;
  
  const path = document.getElementById(`province-${activeGuessCity}`);
  const cleanCorrectName = cityDisplayNames[activeGuessCity] || activeGuessCity;

  // Pas geçilen şehri yanlış sayıyoruz ama haritada işaretleyip doğru cevabını gösteriyoruz
  SoundManager.playError();
  if (path) {
    path.className = "province-path incorrect-guess";
  }
  
  // Şehir ismini haritada göster
  if (typeof addCityLabel === "function") {
    addCityLabel(activeGuessCity);
  }

  gameStats.incorrectCount++;
  gameStats.streak = 0;
  gameStats.guessedCities[activeGuessCity] = 'incorrect';

  const feedbackBox = document.getElementById("game-feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDesc = document.getElementById("feedback-desc");
  const guessInputContainer = document.querySelector(".guess-input-container");
  const guessInput = document.getElementById("guess-input");

  if (guessInput) guessInput.disabled = true;
  if (guessInputContainer) guessInputContainer.style.display = "none";

  if (feedbackBox) {
    feedbackBox.className = "feedback-box incorrect";
    feedbackTitle.innerHTML = `<i class="fas fa-chevron-circle-right"></i> Pas Geçildi`;
    feedbackDesc.innerHTML = `Bu şehri atladınız. Doğru cevap: <strong>${cleanCorrectName}</strong>`;
  }

  const cityData = getCityData(activeGuessCity);
  const extraInfo = document.getElementById("feedback-extra-info");
  if (extraInfo && cityData) {
    const formattedNote = cityData.kpssNote.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    extraInfo.innerHTML = `
      <div class="feedback-card-info">
        <h5>${cityData.name} - ${cityData.region}</h5>
        <p>${cityData.desc}</p>
        <div class="note"><i class="fas fa-fire"></i> ${formattedNote}</div>
      </div>
    `;
    extraInfo.style.display = "block";
  }

  if (feedbackBox) feedbackBox.style.display = "block";

  gameStats.completedCount = gameStats.correctCount + gameStats.incorrectCount;
  updateGameStatsUI();

  if (gameStats.completedCount === gameStats.totalCities) {
    setTimeout(() => {
      finishGame();
    }, 3000);
  }
}

// İstatistik Arayüzünü Güncelleme
function updateGameStatsUI() {
  document.getElementById("stat-score").textContent = gameStats.score;
  document.getElementById("stat-progress").textContent = `${gameStats.completedCount} / ${gameStats.totalCities}`;
  document.getElementById("stat-correct").textContent = gameStats.correctCount;
  document.getElementById("stat-streak").textContent = gameStats.streak;

  const bar = document.getElementById("game-progress-bar-fill");
  if (bar) {
    const percent = (gameStats.completedCount / gameStats.totalCities) * 100;
    bar.style.width = `${percent}%`;
  }
}

// Oyunu Bitirme Aşaması
function finishGame() {
  showPanel("game-finished");
  SoundManager.playVictory();

  // Konfeti patlat (Basit CSS/JS konfeti)
  triggerConfetti();

  document.getElementById("result-score").textContent = gameStats.score;
  document.getElementById("result-correct").textContent = gameStats.correctCount;
  document.getElementById("result-incorrect").textContent = gameStats.incorrectCount;
  document.getElementById("result-streak").textContent = gameStats.maxStreak;

  // Başarı durumuna göre mesaj ver
  const msgEl = document.getElementById("result-message");
  const ratio = gameStats.correctCount / gameStats.totalCities;
  
  if (ratio >= 0.95) {
    msgEl.innerHTML = `<span class="victory-gold"><i class="fas fa-trophy"></i> Efsanevi Başarı!</span><br>KPSS Coğrafya'da 81 ilin neredeyse tamamını eksiksiz bildiniz. Sınavda başarılar!`;
  } else if (ratio >= 0.8) {
    msgEl.innerHTML = `<span class="victory-silver"><i class="fas fa-medal"></i> Harika Sonuç!</span><br>Haritaya oldukça hakimsiniz. Küçük detayları tekrar ederek 18'de 18 yapabilirsiniz!`;
  } else if (ratio >= 0.5) {
    msgEl.innerHTML = `<span class="victory-bronze"><i class="fas fa-thumbs-up"></i> Güzel Çaba!</span><br>Yarıdan fazlasını doğru bildiniz. Eksik kalan iller için Atlas modunu kullanarak çalışabilirsiniz.`;
  } else {
    msgEl.innerHTML = `<i class="fas fa-book-reader"></i> Biraz Daha Pratik Lazım<br>Harita bilginizi geliştirmek için Atlas Modu'nu açıp şehirleri inceleyin ve tekrar deneyin!`;
  }

  // Skoru localStorage'a kaydet
  const highScore = localStorage.getItem("kpss-highscore") || 0;
  if (gameStats.score > highScore) {
    localStorage.setItem("kpss-highscore", gameStats.score);
    const newRecord = document.createElement("div");
    newRecord.className = "new-record-badge fade-in";
    newRecord.innerHTML = `<i class="fas fa-fire"></i> Yeni Kişisel Rekor!`;
    msgEl.appendChild(newRecord);
  }
}

// Basit Konfeti Efekti (WebGL ya da ağır kütüphane bağımlılığı olmadan saf JS)
function triggerConfetti() {
  const container = document.body;
  const colors = ['#00f2fe', '#4facfe', '#39ff14', '#ff007f', '#ffd700', '#7f00ff'];
  
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = `${Math.random() * 8 + 5}px`;
    confetti.style.height = `${Math.random() * 15 + 8}px`;
    confetti.style.top = `-${Math.random() * 20}px`;
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // Rastgele animasyon süreleri
    const duration = Math.random() * 3 + 2;
    confetti.style.animation = `fall ${duration}s linear forwards`;
    
    container.appendChild(confetti);
    
    // Temizle
    setTimeout(() => {
      confetti.remove();
    }, duration * 1000);
  }
}
