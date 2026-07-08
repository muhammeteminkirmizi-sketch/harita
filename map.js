// KPSS Coğrafya Harita Oyunu - Harita Arayüzü ve Interaktivite (map.js)

let zoomState = { scale: 1, tx: 0, ty: 0 };
let isPanning = false;
let startX = 0, startY = 0;
let panTx = 0, panTy = 0;
let preventClick = false;

// Harita yükleme ve başlatma
function initMap() {
  const mapContainer = document.getElementById("map-svg-container");
  if (!mapContainer) return;
  
  if (typeof trSvgString === "undefined") {
    console.error("trSvgString yüklenemedi!");
    mapContainer.innerHTML = "<p class='error-msg'>Harita verileri yüklenemedi. Lütfen sayfayı yenileyin.</p>";
    return;
  }

  // Parse SVG
  const parser = new DOMParser();
  const svgDoc = parser.parseFromString(trSvgString, "image/svg+xml");
  const svgElement = svgDoc.querySelector("svg");

  if (!svgElement) {
    console.error("SVG ayrıştırılamadı!");
    return;
  }

  // Arayüz sınıflarını ayarla
  svgElement.setAttribute("class", "turkey-map");
  svgElement.setAttribute("viewBox", "0 0 1000 422");
  svgElement.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svgElement.removeAttribute("width");
  svgElement.removeAttribute("height");

  // Zoom ve pan grubu oluştur
  const zoomGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  zoomGroup.setAttribute("id", "map-zoom-group");
  zoomGroup.style.transition = "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)";
  zoomGroup.style.transformOrigin = "0 0";

  // Tüm SVG çocuklarını zoom grubuna taşı
  while (svgElement.firstChild) {
    zoomGroup.appendChild(svgElement.firstChild);
  }
  svgElement.appendChild(zoomGroup);

  // İl yollarını düzenle (Paths)
  const paths = zoomGroup.querySelectorAll("path");
  paths.forEach(path => {
    const name = path.getAttribute("name");
    const regId = provinceToRegion[name];

    path.setAttribute("class", "province-path");
    path.setAttribute("id", `province-${name}`);
    if (regId) {
      path.setAttribute("data-region", regId);
    }

    // Hover (Sadece Atlas / Öğrenme modundayken veya boşta tüm bölgeyi parlatmak için)
    path.addEventListener("mouseenter", () => {
      if (window.isGameMode) return; // Oyun modunda hover bölge parlaması yapma
      if (regId) {
        document.querySelectorAll(`.province-path[data-region="${regId}"]`).forEach(p => {
          p.classList.add("hovered-region");
        });
      }
      path.classList.add("hovered-city");
    });

    path.addEventListener("mouseleave", () => {
      if (regId) {
        document.querySelectorAll(`.province-path[data-region="${regId}"]`).forEach(p => {
          p.classList.remove("hovered-region");
        });
      }
      path.classList.remove("hovered-city");
    });

    // Tıklama Olayı
    path.addEventListener("click", (e) => {
      if (preventClick) return;
      
      // Oyun veya Atlas moduna göre tıklamayı yönlendir
      if (typeof handleCityClick === "function") {
        handleCityClick(name, regId);
      }
    });
  });

  // SVG'yi ekrana enjekte et
  mapContainer.innerHTML = "";
  mapContainer.appendChild(svgElement);

  // Sürükleme ve Zoom Olay Dinleyicileri (Viewport seviyesinde)
  setupPanAndZoom();
}

// Zoom & Pan Kurulumu
function setupPanAndZoom() {
  const viewport = document.querySelector(".map-viewport");
  const zoomGroup = document.getElementById("map-zoom-group");
  if (!viewport || !zoomGroup) return;

  // Mouse ile sürükleme
  viewport.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return; // Sadece sol tık
    startPan(e.clientX, e.clientY);
  });

  // Dokunmatik sürükleme (Mobil)
  viewport.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      startPan(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  function startPan(clientX, clientY) {
    isPanning = false;
    startX = clientX;
    startY = clientY;
    panTx = zoomState.tx;
    panTy = zoomState.ty;

    zoomGroup.style.transition = "none"; // Sürükleme anında yumuşatmayı kapat (anlık tepki için)

    function onPan(e) {
      const currentX = e.clientX || (e.touches && e.touches[0].clientX);
      const currentY = e.clientY || (e.touches && e.touches[0].clientY);
      if (currentX === undefined || currentY === undefined) return;

      const dx = currentX - startX;
      const dy = currentY - startY;

      // Kazara tıklamayı önleme eşiği
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        isPanning = true;
        preventClick = true;
      }

      if (isPanning) {
        zoomState.tx = panTx + dx;
        zoomState.ty = panTy + dy;
        applyTransform();
      }
    }

    function endPan() {
      document.removeEventListener("mousemove", onPan);
      document.removeEventListener("mouseup", endPan);
      document.removeEventListener("touchmove", onPan);
      document.removeEventListener("touchend", endPan);

      zoomGroup.style.transition = "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)"; // Yumuşatmayı geri aç
      
      // Tıklama kilidini kısa bir süre sonra aç
      setTimeout(() => {
        preventClick = false;
      }, 50);
    }

    document.addEventListener("mousemove", onPan);
    document.addEventListener("mouseup", endPan);
    document.addEventListener("touchmove", onPan, { passive: false });
    document.addEventListener("touchend", endPan);
  }

  // Mouse tekerleği ile zoom
  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    const rect = viewport.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let newScale = zoomState.scale;
    if (e.deltaY < 0) {
      newScale *= zoomFactor; // Yakınlaş
    } else {
      newScale /= zoomFactor; // Uzaklaş
    }

    // Limitler
    newScale = Math.max(1, Math.min(newScale, 12));

    // Fare imlecinin olduğu noktaya doğru zoom yap
    const xs = (mouseX - zoomState.tx) / zoomState.scale;
    const ys = (mouseY - zoomState.ty) / zoomState.scale;

    zoomState.scale = newScale;
    zoomState.tx = mouseX - xs * newScale;
    zoomState.ty = mouseY - ys * newScale;

    applyTransform();
  }, { passive: false });
}

// Transformu SVG grubuna uygula
function applyTransform() {
  const zoomGroup = document.getElementById("map-zoom-group");
  const resetBtn = document.getElementById("reset-zoom-btn");
  if (!zoomGroup) return;

  // Sınır kontrolleri (Eğer scale = 1 ise merkeze sabitle)
  if (zoomState.scale <= 1.05) {
    zoomState.scale = 1;
    zoomState.tx = 0;
    zoomState.ty = 0;
    if (resetBtn) resetBtn.classList.remove("visible");
  } else {
    if (resetBtn) resetBtn.classList.add("visible");
  }

  zoomGroup.style.transform = `translate(${zoomState.tx}px, ${zoomState.ty}px) scale(${zoomState.scale})`;
}

// Belirli bir şehre odaklanma ve yakınlaşma (Zoom To Province)
function zoomToCity(cityName) {
  const path = document.getElementById(`province-${cityName}`);
  const zoomGroup = document.getElementById("map-zoom-group");
  if (!path || !zoomGroup) return;

  // Aktif sınıflarını düzenle
  document.querySelectorAll(".province-path").forEach(p => p.classList.remove("active-focus"));
  path.classList.add("active-focus");

  const bbox = path.getBBox();
  const svgWidth = 1000;
  const svgHeight = 422;
  const padding = 120; // Odaklanırken çevreyi de görecek boşluk

  // Ölçek faktörünü hesapla (Küçük şehirler için aşırı yakınlaşmayı engellemek için sınırlı)
  let scale = Math.min((svgWidth - padding * 2) / bbox.width, (svgHeight - padding * 2) / bbox.height);
  scale = Math.max(1.8, Math.min(scale, 6.5)); // Min zoom 1.8x, Max zoom 6.5x

  // Şehri tam ortalayacak şekilde kaydırma hesapla
  const tx = svgWidth / 2 - (bbox.x + bbox.width / 2) * scale;
  const ty = svgHeight / 2 - (bbox.y + bbox.height / 2) * scale;

  zoomState.scale = scale;
  zoomState.tx = tx;
  zoomState.ty = ty;

  applyTransform();
}

// Haritayı orijinal boyutuna sıfırlama
function resetZoom() {
  document.querySelectorAll(".province-path").forEach(p => p.classList.remove("active-focus"));
  zoomState.scale = 1;
  zoomState.tx = 0;
  zoomState.ty = 0;
  applyTransform();
}

// Haritaya bulunan şehrin ismini ekleme
function addCityLabel(cityName) {
  const path = document.getElementById(`province-${cityName}`);
  const zoomGroup = document.getElementById("map-zoom-group");
  if (!path || !zoomGroup) return;

  // Zaten etiket eklenmişse tekrar ekleme
  if (document.getElementById(`label-${cityName}`)) return;

  const bbox = path.getBBox();
  const centerX = bbox.x + bbox.width / 2;
  const centerY = bbox.y + bbox.height / 2;

  // Küçük yerleşme düzeltmeleri (çakışmaları azaltmak için)
  let offsetX = 0;
  let offsetY = 0;

  if (cityName === "Istanbul") { offsetX = -10; offsetY = -5; }
  else if (cityName === "Kirklareli") { offsetY = -5; }
  else if (cityName === "Mugla") { offsetX = -5; }

  const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
  text.setAttribute("id", `label-${cityName}`);
  text.setAttribute("x", centerX + offsetX);
  text.setAttribute("y", centerY + offsetY);
  text.setAttribute("class", "city-label-text");
  
  const displayName = cityDisplayNames[cityName] || cityName;
  text.textContent = displayName;

  zoomGroup.appendChild(text);
}
