// KPSS Coğrafya Harita Oyunu - Premium Düello ve Çok Oyunculu Motor (app.js)

// Küresel Oyun Durumu (Game State)
let activeGameMode = 'menu'; // 'solo' | 'vs-ai' | 'pvp' | 'menu'

// Bireysel Sınav İstatistikleri
let gameStats = {
  totalCities: 81,
  completedCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  guessedCities: {}
};

// Düello Modu İstatistikleri (Bot / Online PvP)
let duelState = {
  p1Score: 0,        // Yerel Oyuncu
  p2Score: 0,        // Bot veya Çevrimiçi Rakip
  targetScore: 10,   // Kazanma eşiği
  activeCity: null,  // Aktif soru şehir key
  timerVal: 10,
  timerInterval: null,
  roundActive: false,
  isHost: true,      // PvP'de oda kurucu mu?
  citiesQueue: []    // Karıştırılmış şehir listesi
};

// Düello Süre Ayarı (Varsayılan 10 saniye)
let selectedRoundTime = 10;

// Aktif tahmin edilen şehir
let activeGuessCity = null;

// Yapay Zeka Zamanlayıcısı
let aiGuessTimeout = null;

// PeerJS Bağlantı Elemanları
let peer = null;
let pvpConn = null;
let lobbyRoomCode = '';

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
    osc.frequency.linearRampToValueAtTime(100, now + 0.25);
    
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
});

// UI Event Listeners Kurulumu (Defansif Kod Yapısı)
function setupUIEvents() {
  // Mod Seçim Butonları
  const btnSolo = document.getElementById("btn-mode-solo");
  if (btnSolo) btnSolo.addEventListener("click", startSoloMode);
  
  const btnAI = document.getElementById("btn-mode-ai");
  if (btnAI) btnAI.addEventListener("click", startAIDuelMode);
  
  const btnPVP = document.getElementById("btn-mode-pvp");
  if (btnPVP) btnPVP.addEventListener("click", openPVPLobby);

  // Lobi Giriş Ekranından Geri Dön
  const btnLobbyBack = document.getElementById("btn-lobby-back");
  if (btnLobbyBack) {
    btnLobbyBack.addEventListener("click", () => {
      const pvpLobby = document.getElementById("pvp-lobby-overlay");
      const menuOverlay = document.getElementById("menu-overlay");
      if (pvpLobby) pvpLobby.style.display = "none";
      if (menuOverlay) menuOverlay.style.display = "flex";
    });
  }

  // Ana Menüye Dön (Sol Alttaki Ev Butonu)
  const btnHome = document.getElementById("menu-home-btn");
  if (btnHome) btnHome.addEventListener("click", returnToMainMenu);

  // Sesi Kapat Butonu
  const muteBtn = document.getElementById("mute-toggle-btn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      SoundManager.muted = !SoundManager.muted;
      muteBtn.innerHTML = SoundManager.muted ? '<i class="fas fa-volume-mute"></i>' : '<i class="fas fa-volume-up"></i>';
      muteBtn.classList.toggle("muted", SoundManager.muted);
    });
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

    const savedTheme = localStorage.getItem("kpss-theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeBtn.innerHTML = savedTheme === "light" ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  }

  // Haritayı Sıfırla / Ortala Butonu
  const btnResetZoom = document.getElementById("reset-zoom-btn");
  if (btnResetZoom) btnResetZoom.addEventListener("click", resetZoom);

  // Süre Seçim Butonları (Düello Modları İçin)
  const timeBtns = document.querySelectorAll(".time-opt-btn");
  timeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      timeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedRoundTime = parseInt(btn.getAttribute("data-time")) || 10;
      duelState.timerVal = selectedRoundTime;
    });
  });

  // Haritayı İncele (Minimize) Butonu
  const btnMinimize = document.getElementById("btn-minimize-modal");
  if (btnMinimize) {
    btnMinimize.addEventListener("click", () => {
      document.getElementById("guess-modal").style.display = "none";
      document.getElementById("btn-restore-modal").style.display = "flex";
    });
  }

  // Tahmin Ekranına Dön (Restore) Butonu
  const btnRestore = document.getElementById("btn-restore-modal");
  if (btnRestore) {
    btnRestore.addEventListener("click", () => {
      document.getElementById("btn-restore-modal").style.display = "none";
      document.getElementById("guess-modal").style.display = "flex";
      const guessInput = document.getElementById("guess-input");
      if (guessInput && !guessInput.disabled) {
        guessInput.focus();
      }
    });
  }

  // Tahmin Girdisi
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

  // Gönder ve Pas Geç Butonları
  const btnSubmit = document.getElementById("submit-guess-btn");
  if (btnSubmit) btnSubmit.addEventListener("click", submitGuess);

  const btnPass = document.getElementById("pass-guess-btn");
  if (btnPass) btnPass.addEventListener("click", passGuess);

  // Devam Et Butonu
  const btnContinue = document.getElementById("continue-guess-btn");
  if (btnContinue) {
    btnContinue.addEventListener("click", () => {
      if (activeGameMode === 'solo') {
        closeSoloGuessModal();
      } else {
        closeDuelRoundModal();
      }
    });
  }

  // Yeniden Oyna Butonu
  const btnRestart = document.getElementById("restart-game-btn");
  if (btnRestart) {
    btnRestart.addEventListener("click", () => {
      const victoryModal = document.getElementById("victory-modal");
      if (victoryModal) victoryModal.style.display = "none";
      if (activeGameMode === 'solo') {
        startSoloMode();
      } else if (activeGameMode === 'vs-ai') {
        startAIDuelMode();
      } else if (activeGameMode === 'pvp') {
        if (duelState.isHost) {
          broadcastRestartGame();
        }
      }
    });
  }

  // Lobi: Oda Oluştur Butonu
  const btnLobbyCreate = document.getElementById("btn-lobby-create");
  if (btnLobbyCreate) btnLobbyCreate.addEventListener("click", createPVPRoom);

  // Lobi: Odaya Katıl Butonu
  const btnLobbyJoin = document.getElementById("btn-lobby-join");
  if (btnLobbyJoin) btnLobbyJoin.addEventListener("click", joinPVPRoom);

  // Lobi: Kodu Kopyala Butonu
  const btnCopyCode = document.getElementById("btn-copy-code");
  if (btnCopyCode) {
    btnCopyCode.addEventListener("click", () => {
      const displayCode = document.getElementById("display-room-code");
      if (!displayCode) return;
      const code = displayCode.textContent;
      navigator.clipboard.writeText(code).then(() => {
        btnCopyCode.innerHTML = '<i class="fas fa-check"></i> Kopyalandı';
        setTimeout(() => {
          btnCopyCode.innerHTML = '<i class="fas fa-copy"></i> Kopyala';
        }, 1500);
      });
    });
  }
}

// Ana Menüye Dönüş Mantığı
function returnToMainMenu() {
  clearInterval(duelState.timerInterval);
  clearTimeout(aiGuessTimeout);
  
  if (pvpConn) {
    pvpConn.close();
    pvpConn = null;
  }
  if (peer) {
    peer.destroy();
    peer = null;
  }

  activeGameMode = 'menu';
  
  document.querySelectorAll(".province-path").forEach(path => {
    path.className = "province-path";
  });
  document.querySelectorAll(".city-label-text").forEach(el => el.remove());
  resetZoom();

  document.getElementById("duel-hud-panel").style.display = "none";
  document.getElementById("guess-modal").style.display = "none";
  document.getElementById("victory-modal").style.display = "none";
  document.getElementById("pvp-lobby-overlay").style.display = "none";
  document.getElementById("start-hint-banner").style.display = "none";
  document.getElementById("btn-restore-modal").style.display = "none";
  
  document.getElementById("menu-overlay").style.display = "flex";
}

// Şehir Tıklama Olay Yönlendirici (map.js'den çağrılır)
function handleCityClick(cityName, regionId) {
  if (activeGameMode !== 'solo') return;
  if (gameStats.guessedCities[cityName]) return;
  startSoloCityGuess(cityName);
}

// --- 1. BİREYSEL ÇALIŞMA SINAVI (SOLO MODE) MANTIĞI ---
function startSoloMode() {
  activeGameMode = 'solo';
  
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

  document.querySelectorAll(".province-path").forEach(path => {
    path.className = "province-path";
  });
  document.querySelectorAll(".city-label-text").forEach(el => el.remove());

  document.getElementById("menu-overlay").style.display = "none";
  document.getElementById("duel-hud-panel").style.display = "none";
  document.getElementById("start-hint-banner").style.display = "block";
  document.getElementById("solo-stats-row").style.display = "flex";
  document.getElementById("duel-modal-header-label").style.display = "none";
  document.getElementById("btn-restore-modal").style.display = "none";
  
  // Minimize tuşunu solo çalışırken de göstermek haritayı inceleme fırsatı verir
  document.getElementById("btn-minimize-modal").style.display = "flex";
  document.getElementById("pass-guess-btn").style.display = "block";

  updateSoloStatsUI();
  resetZoom();
}

function startSoloCityGuess(cityName) {
  activeGuessCity = cityName;
  zoomToCity(cityName);
  document.getElementById("start-hint-banner").style.display = "none";

  const cityData = getCityData(cityName);
  document.getElementById("modal-city-region").textContent = cityData.region;

  document.getElementById("guess-feedback-section").style.display = "none";
  document.getElementById("guess-input-section").style.display = "block";

  const guessInput = document.getElementById("guess-input");
  guessInput.value = "";
  guessInput.disabled = false;
  closeSuggestions();

  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";
  
  setTimeout(() => {
    guessInput.focus();
  }, 100);
}

function updateSoloStatsUI() {
  document.getElementById("modal-stat-score").textContent = gameStats.score;
  document.getElementById("modal-stat-progress").textContent = `${gameStats.completedCount} / ${gameStats.totalCities}`;
  document.getElementById("modal-stat-correct").textContent = gameStats.correctCount;
  document.getElementById("modal-stat-streak").textContent = gameStats.streak;
}

function closeSoloGuessModal() {
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "none";
  activeGuessCity = null;
  resetZoom();

  if (gameStats.completedCount === gameStats.totalCities) {
    finishSoloGame();
  } else {
    document.getElementById("start-hint-banner").style.display = "block";
  }
}

function finishSoloGame() {
  document.getElementById("start-hint-banner").style.display = "none";
  document.getElementById("btn-restore-modal").style.display = "none";
  
  document.getElementById("stat-r-score").style.display = "flex";
  document.getElementById("stat-r-streak").style.display = "flex";
  document.getElementById("victory-header-title").textContent = "Harita Başarıyla Tamamlandı!";
  
  document.getElementById("result-score").textContent = gameStats.score;
  document.getElementById("result-correct").textContent = gameStats.correctCount;
  document.getElementById("result-incorrect").textContent = gameStats.incorrectCount;
  document.getElementById("result-streak").textContent = gameStats.maxStreak;

  const msgEl = document.getElementById("result-message");
  const ratio = gameStats.correctCount / gameStats.totalCities;
  
  if (ratio >= 0.95) {
    msgEl.innerHTML = `<span class="victory-gold"><i class="fas fa-trophy"></i> Efsanevi Başarı!</span><br>KPSS Coğrafya'da 81 ilin neredeyse tamamını eksiksiz bildiniz. Sınavda başarılar!`;
  } else if (ratio >= 0.8) {
    msgEl.innerHTML = `<span class="victory-silver"><i class="fas fa-medal"></i> Harika Sonuç!</span><br>Haritaya oldukça hakimsiniz. Tebrik ederiz!`;
  } else if (ratio >= 0.5) {
    msgEl.innerHTML = `<span class="victory-bronze"><i class="fas fa-thumbs-up"></i> Güzel Çaba!</span><br>Yarıdan fazlasını doğru bildiniz. Kendinizi geliştirmek için tekrar oynayabilirsiniz.`;
  } else {
    msgEl.innerHTML = `<i class="fas fa-book-reader"></i> Biraz Daha Pratik Lazım<br>Harita bilginizi geliştirmek için tekrar oynamanızı tavsiye ederiz!`;
  }

  document.getElementById("victory-modal").style.display = "flex";
  SoundManager.playVictory();
  triggerConfetti();
}

// --- 2. ORTAK DÜELLO MODU ÇATI YAPISI ---
function initDuelQueue() {
  const allCityKeys = Object.keys(cityDisplayNames);
  duelState.citiesQueue = allCityKeys.sort(() => Math.random() - 0.5);
  duelState.currentRound = 0;
}

function resetDuelScores() {
  duelState.p1Score = 0;
  duelState.p2Score = 0;
  updateDuelScoreUI();
}

function updateDuelScoreUI() {
  document.getElementById("duel-score-p1").textContent = duelState.p1Score;
  document.getElementById("duel-score-p2").textContent = duelState.p2Score;
}

function startDuelRound(cityName) {
  duelState.activeCity = cityName;
  activeGuessCity = cityName;
  duelState.roundActive = true;
  duelState.timerVal = selectedRoundTime; // Seçilen süreyi ata

  zoomToCity(cityName);

  document.getElementById("duel-timer-text").textContent = selectedRoundTime;
  setTimerCircleProgress(100);

  const cityData = getCityData(cityName);
  document.getElementById("modal-city-region").textContent = cityData.region;

  document.getElementById("pass-guess-btn").style.display = "none";
  document.getElementById("btn-minimize-modal").style.display = "flex"; // Düelloda da küçültme aktif
  
  document.getElementById("solo-stats-row").style.display = "none";
  document.getElementById("duel-modal-header-label").style.display = "flex";

  document.getElementById("guess-feedback-section").style.display = "none";
  document.getElementById("guess-input-section").style.display = "block";

  const guessInput = document.getElementById("guess-input");
  guessInput.value = "";
  guessInput.disabled = false;
  closeSuggestions();

  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";
  setTimeout(() => guessInput.focus(), 100);

  clearInterval(duelState.timerInterval);
  duelState.timerInterval = setInterval(() => {
    duelState.timerVal--;
    document.getElementById("duel-timer-text").textContent = duelState.timerVal;
    
    const percent = (duelState.timerVal / selectedRoundTime) * 100;
    setTimerCircleProgress(percent);

    if (duelState.timerVal <= 0) {
      clearInterval(duelState.timerInterval);
      handleDuelRoundTimeout();
    }
  }, 1000);
}

function setTimerCircleProgress(percent) {
  const fill = document.getElementById("timer-progress");
  if (fill) {
    fill.style.strokeDasharray = `100, 100`;
    fill.style.strokeDashoffset = 100 - percent;
  }
}

function handleDuelRoundTimeout() {
  if (!duelState.roundActive) return;
  duelState.roundActive = false;
  clearInterval(duelState.timerInterval);

  // Küçültme açıksa modalı geri aç
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";

  const guessInput = document.getElementById("guess-input");
  guessInput.disabled = true;
  document.getElementById("guess-input-section").style.display = "none";

  const cleanName = cityDisplayNames[duelState.activeCity] || duelState.activeCity;
  SoundManager.playError();

  const path = document.getElementById(`province-${duelState.activeCity}`);
  if (path) {
    const regId = provinceToRegion[duelState.activeCity];
    path.className = `province-path incorrect-guess region-${regId}`;
    if (typeof addCityLabel === "function") {
      addCityLabel(duelState.activeCity);
    }
  }

  const feedbackBox = document.getElementById("game-feedback-box");
  feedbackBox.className = "feedback-box incorrect";
  document.getElementById("feedback-title").innerHTML = `<i class="fas fa-hourglass-end"></i> Zaman Doldu!`;
  document.getElementById("feedback-desc").innerHTML = `Kimse süre içinde bilemedi. Doğru Cevap: <strong>${cleanName}</strong>`;

  fillFeedbackExtraCard(duelState.activeCity);
  document.getElementById("guess-feedback-section").style.display = "block";

  if (activeGameMode === 'pvp' && duelState.isHost) {
    broadcastRoundResult('none', cleanName);
  }
}

function handleDuelCorrectGuess(winner) {
  if (!duelState.roundActive) return;
  duelState.roundActive = false;
  clearInterval(duelState.timerInterval);

  // Küçültme açıksa modalı geri aç
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";

  const guessInput = document.getElementById("guess-input");
  guessInput.disabled = true;
  document.getElementById("guess-input-section").style.display = "none";

  const cleanName = cityDisplayNames[duelState.activeCity] || duelState.activeCity;

  const path = document.getElementById(`province-${duelState.activeCity}`);
  if (path) {
    const regId = provinceToRegion[duelState.activeCity];
    if (winner === 'p1') {
      path.className = `province-path correct-guess region-${regId}`;
      SoundManager.playSuccess();
    } else {
      path.className = `province-path incorrect-guess region-${regId}`;
      SoundManager.playError();
    }
    if (typeof addCityLabel === "function") {
      addCityLabel(duelState.activeCity);
    }
  }

  if (winner === 'p1') {
    duelState.p1Score++;
  } else {
    duelState.p2Score++;
  }
  updateDuelScoreUI();

  const feedbackBox = document.getElementById("game-feedback-box");
  if (winner === 'p1') {
    feedbackBox.className = "feedback-box correct";
    document.getElementById("feedback-title").innerHTML = `<i class="fas fa-check-circle"></i> Tebrikler!`;
    document.getElementById("feedback-desc").innerHTML = `Şehri ilk siz buldunuz: <strong>${cleanName}</strong> (+1 Puan)`;
  } else {
    feedbackBox.className = "feedback-box incorrect";
    document.getElementById("feedback-title").innerHTML = `<i class="fas fa-times-circle"></i> Rakip Kazandı!`;
    const opponentName = activeGameMode === 'vs-ai' ? 'Yapay Zeka' : 'Rakibiniz';
    document.getElementById("feedback-desc").innerHTML = `${opponentName} şehri daha hızlı buldu: <strong>${cleanName}</strong>`;
  }

  fillFeedbackExtraCard(duelState.activeCity);
  document.getElementById("guess-feedback-section").style.display = "block";

  if (activeGameMode === 'pvp' && duelState.isHost) {
    broadcastRoundResult(winner, cleanName);
  }
}

function fillFeedbackExtraCard(cityName) {
  const cityData = getCityData(cityName);
  if (cityData) {
    document.getElementById("extra-city-name").textContent = cityData.name;
    document.getElementById("extra-city-desc").textContent = cityData.desc;
    const formattedNote = cityData.kpssNote.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    document.getElementById("extra-city-note").innerHTML = formattedNote;
  }
}

// Düello Turunu Kapatma & Sıfırlama
function closeDuelRoundModal() {
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "none";
  activeGuessCity = null;
  resetZoom();

  if (duelState.p1Score >= duelState.targetScore) {
    finishDuelGame('p1');
  } else if (duelState.p2Score >= duelState.targetScore) {
    finishDuelGame('p2');
  } else {
    if (activeGameMode === 'vs-ai') {
      duelState.currentRound++;
      const nextCity = duelState.citiesQueue[duelState.currentRound];
      setTimeout(() => {
        startDuelRound(nextCity);
        triggerAIOpponentGuess(nextCity);
      }, 500);
    } else if (activeGameMode === 'pvp') {
      if (duelState.isHost) {
        duelState.currentRound++;
        const nextCity = duelState.citiesQueue[duelState.currentRound];
        setTimeout(() => {
          startDuelRound(nextCity);
          sendPVPMessage({ type: 'NEW_ROUND', city: nextCity });
        }, 500);
      }
    }
  }
}

function finishDuelGame(winner) {
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "none";
  clearInterval(duelState.timerInterval);

  document.getElementById("stat-r-score").style.display = "none";
  document.getElementById("stat-r-streak").style.display = "none";

  document.getElementById("result-correct").textContent = duelState.p1Score;
  document.getElementById("result-incorrect").textContent = duelState.p2Score;

  const titleEl = document.getElementById("victory-header-title");
  const msgEl = document.getElementById("result-message");

  if (winner === 'p1') {
    titleEl.textContent = "Zafer Sizin!";
    msgEl.innerHTML = `<span class="victory-gold"><i class="fas fa-trophy"></i> Muazzam Zafer!</span><br>Rakibinizi ${duelState.p1Score} - ${duelState.p2Score} skorla yenerek haritayı fethettiniz!`;
    SoundManager.playVictory();
    triggerConfetti();
  } else {
    titleEl.textContent = "Kaybettiniz!";
    msgEl.innerHTML = `<span class="victory-bronze"><i class="fas fa-robot"></i> Yapay Zeka Kazandı</span><br>Rakibiniz düelloyu ${duelState.p2Score} - ${duelState.p1Score} skorla kazandı. Daha hızlı yazmayı deneyin!`;
    SoundManager.playError();
  }

  document.getElementById("victory-modal").style.display = "flex";

  if (activeGameMode === 'pvp' && duelState.isHost) {
    sendPVPMessage({ type: 'GAME_OVER', winner: winner });
  }
}

// --- 2.A YAPAY ZEKA DÜELLOSU MANTIĞI ---
function startAIDuelMode() {
  activeGameMode = 'vs-ai';
  
  document.querySelectorAll(".province-path").forEach(path => {
    path.className = "province-path";
  });
  document.querySelectorAll(".city-label-text").forEach(el => el.remove());

  document.getElementById("menu-overlay").style.display = "none";
  document.getElementById("start-hint-banner").style.display = "none";
  document.getElementById("btn-restore-modal").style.display = "none";
  
  document.getElementById("duel-p2-name").textContent = "Yapay Zeka (Bot)";
  document.getElementById("duel-hud-panel").style.display = "flex";

  resetDuelScores();
  initDuelQueue();
  resetZoom();

  const firstCity = duelState.citiesQueue[0];
  startDuelRound(firstCity);
  triggerAIOpponentGuess(firstCity);
}

function triggerAIOpponentGuess(cityName) {
  clearTimeout(aiGuessTimeout);
  // Bot 10 saniye üzerinden orantılı sürelerde tahmin yapar
  const delayFactor = selectedRoundTime / 10;
  const delay = (3500 + Math.random() * 5500) * delayFactor;
  const isCorrectGuess = Math.random() < 0.75;

  aiGuessTimeout = setTimeout(() => {
    if (!duelState.roundActive) return;
    if (isCorrectGuess) {
      handleDuelCorrectGuess('p2');
    }
  }, delay);
}

// --- 3. ÇEVRİMİÇİ CANLI DÜELLO (P2P MULTIPLAYER) ---
function openPVPLobby() {
  document.getElementById("menu-overlay").style.display = "none";
  document.getElementById("pvp-lobby-overlay").style.display = "flex";
  
  document.getElementById("lobby-room-code-display").style.display = "none";
  document.getElementById("lobby-status-msg").textContent = "Bağlantı kurulması bekleniyor...";
  document.getElementById("lobby-status-msg").style.display = "none";
}

function generateRandomRoomCode() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function createPVPRoom() {
  lobbyRoomCode = generateRandomRoomCode();
  
  const statusMsg = document.getElementById("lobby-status-msg");
  statusMsg.style.display = "block";
  statusMsg.textContent = "PeerJS sunucusuna bağlanılıyor...";

  const peerId = `kpss-cografya-room-${lobbyRoomCode}`;
  
  if (peer) peer.destroy();
  
  peer = new Peer(peerId);

  peer.on('open', (id) => {
    statusMsg.textContent = "Oda kuruldu! Oyuncu bekleniyor...";
    document.getElementById("display-room-code").textContent = lobbyRoomCode;
    document.getElementById("lobby-room-code-display").style.display = "flex";
  });

  peer.on('connection', (conn) => {
    pvpConn = conn;
    setupPVPConnection();
  });

  peer.on('error', (err) => {
    console.error("PeerJS Hatası: ", err);
    statusMsg.textContent = "Oda oluşturulamadı. Farklı bir kod deneyin.";
  });
}

function joinPVPRoom() {
  const codeInput = document.getElementById("input-lobby-code").value.trim();
  const statusMsg = document.getElementById("lobby-status-msg");
  
  if (codeInput.length !== 4) {
    alert("Lütfen 4 haneli geçerli bir oda kodu girin.");
    return;
  }

  statusMsg.style.display = "block";
  statusMsg.textContent = "Odaya bağlanılıyor...";

  const clientPeerId = `kpss-client-${Math.floor(Math.random() * 100000)}`;
  
  if (peer) peer.destroy();
  
  peer = new Peer(clientPeerId);

  peer.on('open', (id) => {
    const targetPeerId = `kpss-cografya-room-${codeInput}`;
    pvpConn = peer.connect(targetPeerId);

    pvpConn.on('open', () => {
      duelState.isHost = false;
      setupPVPConnection();
    });

    pvpConn.on('error', (err) => {
      statusMsg.textContent = "Bağlantı hatası! Kodun doğruluğundan emin olun.";
    });
  });

  peer.on('error', (err) => {
    statusMsg.textContent = "Lobiye bağlanılamadı. Tekrar deneyin.";
  });
}

function setupPVPConnection() {
  activeGameMode = 'pvp';
  
  const statusMsg = document.getElementById("lobby-status-msg");
  statusMsg.textContent = "Oyuncu bağlandı! Oyun başlatılıyor...";

  pvpConn.on('data', (data) => {
    handleIncomingPVPMessage(data);
  });

  pvpConn.on('close', () => {
    alert("Rakibinizin bağlantısı koptu.");
    returnToMainMenu();
  });

  setTimeout(() => {
    document.getElementById("pvp-lobby-overlay").style.display = "none";
    document.getElementById("menu-overlay").style.display = "none";
    
    document.getElementById("duel-hud-panel").style.display = "flex";
    if (duelState.isHost) {
      document.getElementById("duel-p2-name").textContent = "Oyuncu 2 (Misafir)";
    } else {
      document.getElementById("duel-p2-name").textContent = "Oyuncu 1 (Host)";
    }

    resetDuelScores();
    resetZoom();

    if (duelState.isHost) {
      initDuelQueue();
      // Host, Client'a başlangıç zamanı ayarını da iletir
      sendPVPMessage({ type: 'START_GAME', roundTime: selectedRoundTime });
      
      const firstCity = duelState.citiesQueue[0];
      setTimeout(() => {
        startDuelRound(firstCity);
        sendPVPMessage({ type: 'NEW_ROUND', city: firstCity });
      }, 800);
    }
  }, 1200);
}

function sendPVPMessage(msg) {
  if (pvpConn && pvpConn.open) {
    pvpConn.send(msg);
  }
}

function handleIncomingPVPMessage(data) {
  switch (data.type) {
    case 'START_GAME':
      duelState.isHost = false;
      selectedRoundTime = data.roundTime || 10;
      duelState.timerVal = selectedRoundTime;
      resetDuelScores();
      break;

    case 'NEW_ROUND':
      startDuelRound(data.city);
      break;

    case 'ROUND_OVER':
      let clientSideWinner = 'none';
      if (data.winner === 'p1') {
        clientSideWinner = 'p2';
      } else if (data.winner === 'p2') {
        clientSideWinner = 'p1';
      }

      duelState.p1Score = data.scores.clientScore;
      duelState.p2Score = data.scores.hostScore;
      updateDuelScoreUI();
      
      showClientRoundFeedback(clientSideWinner, data.correctName);
      break;

    case 'CLIENT_GUESS':
      if (duelState.isHost && duelState.roundActive) {
        if (data.isCorrect) {
          handleDuelCorrectGuess('p2');
        }
      }
      break;

    case 'GAME_OVER':
      const finalWinner = data.winner === 'p2' ? 'p1' : 'p2';
      finishDuelGame(finalWinner);
      break;

    case 'RESTART_GAME':
      document.getElementById("victory-modal").style.display = "none";
      resetDuelScores();
      resetZoom();
      if (duelState.isHost) {
        initDuelQueue();
        const firstCity = duelState.citiesQueue[0];
        startDuelRound(firstCity);
        sendPVPMessage({ type: 'NEW_ROUND', city: firstCity });
      }
      break;
  }
}

function broadcastRoundResult(winner, correctName) {
  sendPVPMessage({
    type: 'ROUND_OVER',
    winner: winner,
    correctName: correctName,
    scores: {
      hostScore: duelState.p1Score,
      clientScore: duelState.p2Score
    }
  });
}

function showClientRoundFeedback(clientWinner, correctCityName) {
  duelState.roundActive = false;
  clearInterval(duelState.timerInterval);

  // Küçültme açıksa modalı geri aç
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";

  const guessInput = document.getElementById("guess-input");
  guessInput.disabled = true;
  document.getElementById("guess-input-section").style.display = "none";

  const path = document.getElementById(`province-${duelState.activeCity}`);
  if (path) {
    const regId = provinceToRegion[duelState.activeCity];
    if (clientWinner === 'p1') {
      path.className = `province-path correct-guess region-${regId}`;
      SoundManager.playSuccess();
    } else {
      path.className = `province-path incorrect-guess region-${regId}`;
      SoundManager.playError();
    }
    if (typeof addCityLabel === "function") {
      addCityLabel(duelState.activeCity);
    }
  }

  const feedbackBox = document.getElementById("game-feedback-box");
  if (clientWinner === 'p1') {
    feedbackBox.className = "feedback-box correct";
    document.getElementById("feedback-title").innerHTML = `<i class="fas fa-check-circle"></i> Tebrikler!`;
    document.getElementById("feedback-desc").innerHTML = `Şehri ilk siz buldunuz: <strong>${correctCityName}</strong> (+1 Puan)`;
  } else if (clientWinner === 'p2') {
    feedbackBox.className = "feedback-box incorrect";
    document.getElementById("feedback-title").innerHTML = `<i class="fas fa-times-circle"></i> Rakip Kazandı!`;
    document.getElementById("feedback-desc").innerHTML = `Rakibiniz şehri daha hızlı buldu: <strong>${correctCityName}</strong>`;
  } else {
    feedbackBox.className = "feedback-box incorrect";
    document.getElementById("feedback-title").innerHTML = `<i class="fas fa-hourglass-end"></i> Zaman Doldu!`;
    document.getElementById("feedback-desc").innerHTML = `Kimse süre içinde doğru tahmin yapamadı. Cevap: <strong>${correctCityName}</strong>`;
  }

  fillFeedbackExtraCard(duelState.activeCity);
  document.getElementById("guess-feedback-section").style.display = "block";
}

function broadcastRestartGame() {
  sendPVPMessage({ type: 'RESTART_GAME' });
  document.getElementById("victory-modal").style.display = "none";
  resetDuelScores();
  resetZoom();
  
  initDuelQueue();
  const firstCity = duelState.citiesQueue[0];
  setTimeout(() => {
    startDuelRound(firstCity);
    sendPVPMessage({ type: 'NEW_ROUND', city: firstCity });
  }, 500);
}

// --- 4. TAHMİN DEĞERLENDİRME VE INPUT YÖNETİMİ ---
function handleGuessInput(value) {
  const normVal = turkishNormalize(value);
  const suggestionContainer = document.getElementById("guess-suggestions");
  if (!suggestionContainer) return;

  if (normVal.length < 1) {
    suggestionContainer.style.display = "none";
    return;
  }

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
        submitGuess();
      });
      suggestionContainer.appendChild(item);
    });
    suggestionContainer.style.display = "block";
  } else {
    suggestionContainer.style.display = "none";
  }
}

function closeSuggestions() {
  const container = document.getElementById("guess-suggestions");
  if (container) container.style.display = "none";
}

function submitGuess() {
  if (!activeGuessCity) return;

  const guessInput = document.getElementById("guess-input");
  const userGuess = guessInput.value.trim();
  if (userGuess.length === 0) return;

  closeSuggestions();

  const correctNames = [
    activeGuessCity, 
    cityDisplayNames[activeGuessCity] || activeGuessCity
  ];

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

  if (activeGameMode === 'solo') {
    evaluateSoloGuess(isCorrect);
  } else if (activeGameMode === 'vs-ai') {
    if (isCorrect && duelState.roundActive) {
      handleDuelCorrectGuess('p1');
    }
  } else if (activeGameMode === 'pvp') {
    if (duelState.roundActive) {
      if (duelState.isHost) {
        if (isCorrect) {
          handleDuelCorrectGuess('p1');
        }
      } else {
        sendPVPMessage({
          type: 'CLIENT_GUESS',
          isCorrect: isCorrect
        });
        if (isCorrect) {
          guessInput.disabled = true;
          document.getElementById("guess-input-section").style.display = "none";
        }
      }
    }
  }
}

function evaluateSoloGuess(isCorrect) {
  const guessInput = document.getElementById("guess-input");
  const path = document.getElementById(`province-${activeGuessCity}`);
  const feedbackBox = document.getElementById("game-feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDesc = document.getElementById("feedback-desc");

  guessInput.disabled = true;
  document.getElementById("guess-input-section").style.display = "none";

  const cleanCorrectName = cityDisplayNames[activeGuessCity] || activeGuessCity;

  // Küçültme açıksa modalı geri aç
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";

  if (isCorrect) {
    SoundManager.playSuccess();
    if (path) {
      const regId = provinceToRegion[activeGuessCity];
      path.className = `province-path correct-guess region-${regId}`;
    }
    if (typeof addCityLabel === "function") {
      addCityLabel(activeGuessCity);
    }

    gameStats.correctCount++;
    gameStats.streak++;
    gameStats.maxStreak = Math.max(gameStats.maxStreak, gameStats.streak);
    gameStats.score += 10 + (gameStats.streak > 1 ? Math.min(gameStats.streak * 2, 20) : 0);
    gameStats.guessedCities[activeGuessCity] = 'correct';

    feedbackBox.className = "feedback-box correct";
    feedbackTitle.innerHTML = `<i class="fas fa-check-circle"></i> Doğru!`;
    feedbackDesc.textContent = `Tebrikler, burasının ${cleanCorrectName} olduğunu doğru bildiniz!`;
  } else {
    SoundManager.playError();
    if (path) {
      const regId = provinceToRegion[activeGuessCity];
      path.className = `province-path incorrect-guess region-${regId}`;
    }
    const viewport = document.querySelector(".map-viewport");
    if (viewport) {
      viewport.classList.add("shake-effect");
      setTimeout(() => viewport.classList.remove("shake-effect"), 500);
    }
    if (typeof addCityLabel === "function") {
      addCityLabel(activeGuessCity);
    }

    gameStats.incorrectCount++;
    gameStats.streak = 0;
    gameStats.guessedCities[activeGuessCity] = 'incorrect';

    feedbackBox.className = "feedback-box incorrect";
    feedbackTitle.innerHTML = `<i class="fas fa-times-circle"></i> Yanlış!`;
    feedbackDesc.innerHTML = `Bilemediniz. Doğru Cevap: <strong>${cleanCorrectName}</strong>`;
  }

  fillFeedbackExtraCard(activeGuessCity);
  document.getElementById("guess-feedback-section").style.display = "block";

  gameStats.completedCount = gameStats.correctCount + gameStats.incorrectCount;
  updateSoloStatsUI();

  setTimeout(() => {
    document.getElementById("continue-guess-btn").focus();
  }, 100);
}

function passGuess() {
  if (activeGameMode !== 'solo') return;

  closeSuggestions();

  // Küçültme açıksa modalı geri aç
  document.getElementById("btn-restore-modal").style.display = "none";
  document.getElementById("guess-modal").style.display = "flex";

  const guessInput = document.getElementById("guess-input");
  const path = document.getElementById(`province-${activeGuessCity}`);
  const feedbackBox = document.getElementById("game-feedback-box");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDesc = document.getElementById("feedback-desc");

  guessInput.disabled = true;
  document.getElementById("guess-input-section").style.display = "none";

  const cleanCorrectName = cityDisplayNames[activeGuessCity] || activeGuessCity;

  SoundManager.playError();
  if (path) {
    const regId = provinceToRegion[activeGuessCity];
    path.className = `province-path incorrect-guess region-${regId}`;
  }
  if (typeof addCityLabel === "function") {
    addCityLabel(activeGuessCity);
  }

  gameStats.incorrectCount++;
  gameStats.streak = 0;
  gameStats.guessedCities[activeGuessCity] = 'incorrect';

  feedbackBox.className = "feedback-box incorrect";
  feedbackTitle.innerHTML = `<i class="fas fa-chevron-circle-right"></i> Pas Geçildi`;
  feedbackDesc.innerHTML = `Bu şehri atladınız. Doğru cevap: <strong>${cleanCorrectName}</strong>`;

  fillFeedbackExtraCard(activeGuessCity);
  document.getElementById("guess-feedback-section").style.display = "block";

  gameStats.completedCount = gameStats.correctCount + gameStats.incorrectCount;
  updateSoloStatsUI();

  setTimeout(() => {
    document.getElementById("continue-guess-btn").focus();
  }, 100);
}

// Konfeti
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
    
    const duration = Math.random() * 3 + 2;
    confetti.style.animation = `fall ${duration}s linear forwards`;
    
    container.appendChild(confetti);
    
    setTimeout(() => {
      confetti.remove();
    }, duration * 1000);
  }
}
