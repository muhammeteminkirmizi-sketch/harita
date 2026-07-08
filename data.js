// KPSS Coğrafya Harita Oyunu - Veri ve Eşleştirme Katmanı

// İl - Bölge Eşleştirmesi (KPSS müfredatına göre)
const provinceToRegion = {
  // Marmara Bölgesi
  "Edirne": "marmara", "Kirklareli": "marmara", "Tekirdag": "marmara", "Istanbul": "marmara",
  "Kocaeli": "marmara", "Yalova": "marmara", "Sakarya": "marmara", "Bilecik": "marmara",
  "Bursa": "marmara", "Balikesir": "marmara", "Çanakkale": "marmara",

  // Ege Bölgesi
  "Izmir": "ege", "Manisa": "ege", "Aydin": "ege", "Mugla": "ege",
  "Denizli": "ege", "Usak": "ege", "Afyonkarahisar": "ege", "Kütahya": "ege",

  // Akdeniz Bölgesi
  "Antalya": "akdeniz", "Isparta": "akdeniz", "Burdur": "akdeniz", "Mersin": "akdeniz",
  "Adana": "akdeniz", "Osmaniye": "akdeniz", "Hatay": "akdeniz", "K. Maras": "akdeniz",

  // İç Anadolu Bölgesi
  "Ankara": "icanadolu", "Konya": "icanadolu", "Karaman": "icanadolu", "Aksaray": "icanadolu",
  "Nigde": "icanadolu", "Nevsehir": "icanadolu", "Kirsehir": "icanadolu", "Kinkkale": "icanadolu",
  "Çankiri": "icanadolu", "Eskisehir": "icanadolu", "Yozgat": "icanadolu", "Sivas": "icanadolu",
  "Kayseri": "icanadolu",

  // Karadeniz Bölgesi
  "Bolu": "karadeniz", "Duzce": "karadeniz", "Zinguldak": "karadeniz", "Karabük": "karadeniz",
  "Bartın": "karadeniz", "Kastamonu": "karadeniz", "Sinop": "karadeniz", "Samsun": "karadeniz",
  "Amasya": "karadeniz", "Çorum": "karadeniz", "Tokat": "karadeniz", "Ordu": "karadeniz",
  "Giresun": "karadeniz", "Trabzon": "karadeniz", "Rize": "karadeniz", "Artvin": "karadeniz",
  "Gümüshane": "karadeniz", "Bayburt": "karadeniz",
  "Düzce": "karadeniz", // SVG path has "Düzce", geog has "Duzce"

  // Doğu Anadolu Bölgesi
  "Malatya": "doguanadolu", "Elazig": "doguanadolu", "Tunceli": "doguanadolu", "Erzincan": "doguanadolu",
  "Bingöl": "doguanadolu", "Mus": "doguanadolu", "Bitlis": "doguanadolu", "Van": "doguanadolu",
  "Hakkari": "doguanadolu", "Sirnak": "doguanadolu", "Erzurum": "doguanadolu", "Kars": "doguanadolu",
  "Ardahan": "doguanadolu", "Agri": "doguanadolu", "Iğdir": "doguanadolu",

  // Güneydoğu Anadolu Bölgesi
  "Gaziantep": "guneydoguanadolu", "Kilis": "guneydoguanadolu", "Sanliurfa": "guneydoguanadolu",
  "Adiyaman": "guneydoguanadolu", "Diyarbakir": "guneydoguanadolu", "Mardin": "guneydoguanadolu",
  "Batman": "guneydoguanadolu", "Siirt": "guneydoguanadolu"
};

// Şehirlerin Doğru Türkçe Gösterim İsimleri (SVG name -> Görünüm)
const cityDisplayNames = {
  "Tekirdag": "Tekirdağ",
  "Istanbul": "İstanbul",
  "Balikesir": "Balıkesir",
  "Izmir": "İzmir",
  "Aydin": "Aydın",
  "Mugla": "Muğla",
  "Usak": "Uşak",
  "Kütahya": "Kütahya",
  "K. Maras": "Kahramanmaraş",
  "Nigde": "Niğde",
  "Nevsehir": "Nevşehir",
  "Kirsehir": "Kırşehir",
  "Kinkkale": "Kırıkkale",
  "Çankiri": "Çankırı",
  "Eskisehir": "Eskişehir",
  "Zinguldak": "Zonguldak",
  "Karabük": "Karabük",
  "Gümüshane": "Gümüşhane",
  "Elazig": "Elazığ",
  "Bingöl": "Bingöl",
  "Sirnak": "Şırnak",
  "Agri": "Ağrı",
  "Igdir": "Iğdır",
  "Iğdir": "Iğdır",
  "Diyarbakir": "Diyarbakır",
  "Sanliurfa": "Şanlıurfa",
  "Adiyaman": "Adıyaman",
  "Afyonkarahisar": "Afyonkarahisar",
  "Duzce": "Düzce",
  "Düzce": "Düzce",
  "Mus": "Muş",
  "Tunceli": "Tunceli",
  "Siirt": "Siirt",
  "Tokat": "Tokat",
  "Çorum": "Çorum",
  "Yozgat": "Yozgat",
  "Sivas": "Sivas",
  "Nevsehir": "Nevşehir",
  "Osmaniye": "Osmaniye",
  "Adana": "Adana",
  "Mersin": "Mersin",
  "Burdur": "Burdur",
  "Isparta": "Isparta",
  "Antalya": "Antalya",
  "Denizli": "Denizli",
  "Manisa": "Manisa",
  "Bursa": "Bursa",
  "Yalova": "Yalova",
  "Kocaeli": "Kocaeli",
  "Sakarya": "Sakarya",
  "Bilecik": "Bilecik",
  "Çanakkale": "Çanakkale",
  "Edirne": "Edirne",
  "Kirklareli": "Kırklareli",
  "Kars": "Kars",
  "Ardahan": "Ardahan",
  "Artvin": "Artvin",
  "Rize": "Rize",
  "Trabzon": "Trabzon",
  "Bayburt": "Bayburt",
  "Erzurum": "Erzurum",
  "Erzincan": "Erzincan",
  "Giresun": "Giresun",
  "Ordu": "Ordu",
  "Sivas": "Sivas",
  "Kayseri": "Kayseri",
  "Samsun": "Samsun",
  "Sinop": "Sinop",
  "Amasya": "Amasya",
  "Kastamonu": "Kastamonu",
  "Bartın": "Bartın",
  "Zonguldak": "Zonguldak"
};

// Türkçe Karakterleri Normalleştirme Fonksiyonu (Arama ve Eşleşme için)
function turkishNormalize(str) {
  if (!str) return "";
  let val = str.toString().trim();
  
  // Türkçe karakter dönüştürme tablosu
  const map = {
    'Ç': 'c', 'ç': 'c',
    'Ğ': 'g', 'ğ': 'g',
    'I': 'i', 'ı': 'i',
    'İ': 'i', 'i': 'i',
    'Ö': 'o', 'ö': 'o',
    'Ş': 's', 'ş': 's',
    'Ü': 'u', 'ü': 'u',
    'Â': 'a', 'â': 'a',
    'î': 'i', 'î': 'i'
  };
  
  // Teker teker değiştir
  for (let key in map) {
    val = val.replace(new RegExp(key, 'g'), map[key]);
  }
  
  return val.toLowerCase();
}

// Şehir Verisini Güvenli Arama Fonksiyonu (Farklı isimlendirmeleri tolere eder)
function getCityData(svgName) {
  if (!geographyData || !geographyData.cities) return null;
  
  // 1. Doğrudan Eşleşme
  let data = geographyData.cities[svgName];
  if (data) return data;
  
  // 2. Düzce / Duzce toleransı
  if (svgName === "Düzce") {
    data = geographyData.cities["Duzce"];
    if (data) return data;
  }
  if (svgName === "Duzce") {
    data = geographyData.cities["Düzce"];
    if (data) return data;
  }
  
  // 3. Normalleştirerek Arama
  const normSvg = turkishNormalize(svgName);
  for (let key in geographyData.cities) {
    if (turkishNormalize(key) === normSvg || turkishNormalize(geographyData.cities[key].name) === normSvg) {
      return geographyData.cities[key];
    }
  }
  
  // 4. Bulunamadıysa varsayılan nesne döndür
  const cleanName = cityDisplayNames[svgName] || svgName;
  const regId = provinceToRegion[svgName] || "turkiye";
  const regName = geographyData.regions[regId] ? geographyData.regions[regId].name : "Türkiye";
  
  return {
    name: cleanName,
    region: regName,
    desc: `Bu şehrimiz ${regName} genel iklim ve coğrafi özelliklerini taşımaktadır. Bölgeye ait detaylı toprak ve yer şekilleri bilgileri için çalışma sekmelerini inceleyebilirsiniz.`,
    kpssNote: `${cleanName} ili, bağlı olduğu bölgenin genel tarım ve iklim karakteristiklerine sahiptir.`
  };
}
