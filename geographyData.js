const geographyData = {
  regions: {
    marmara: {
      id: "marmara",
      name: "Marmara Bölgesi",
      subTitle: "Sanayi, Nüfus ve Geçiş İkliminin Merkezi",
      climate: {
        title: "Geçiş İklimi",
        description: "Marmara Bölgesi tek bir iklim tipinin değil, üç farklı iklimin (Akdeniz, Karadeniz ve Karasal) etkisi altında bir geçiş bölgesidir. Kuzeyde Karadeniz, güneyde Akdeniz, Ergene Havzası'nda ise Karasal iklim görülür.",
        vegetation: "Maki, Orman ve Bozkır (Çeşitlilik en fazla)",
        rainfall: "En fazla yağışı Kış (Akdeniz etkisi) ve Sonbahar (Karadeniz etkisi) mevsimlerinde alır. Yıllık yağış miktarı ortalama 600-700 mm'dir.",
        chartData: [50, 45, 40, 35, 25, 15, 10, 15, 30, 45, 55, 60]
      },
      soil: {
        types: [
          { name: "Vertisol (Dönen Toprak / Taş Doğuran)", location: "Ergene Havzası", desc: "Killi ve kireçli topraklardır. Kurak mevsimde çatlar, yağışla birlikte şişerek alttaki toprağı üste çıkarır. Ayçiçeği tarımına çok uygundur." },
          { name: "Kahverengi Orman Toprağı", location: "Yıldız Dağları, G. Marmara'nın nemli yamaçları", desc: "Humus bakımından zengin, verimli topraklardır. Genellikle orman örtüsü altında gelişir." },
          { name: "Kahverengi Bozkır Toprağı", location: "Ergene Havzası (iç kesimler)", desc: "Karasal iklimin ve step bitki örtüsünün etkisiyle oluşmuş, organik maddece zayıf topraklardır." }
        ]
      },
      landforms: {
        description: "Ortalama yükseltisi en az olan, fiziki haritada en fazla yeşil rengin kullanıldığı bölgedir. Sade yer şekillerine sahiptir.",
        mountains: ["Yıldız Dağları (Kıvrım)", "Biga Dağları (Kıvrım)", "Samanlı Dağları (Kıvrım)", "Uludağ (Batolit - İç Püskürük/Volkanik yapı)"],
        plains: ["Ergene Ovası (Tektonik)", "Bursa Ovası (Tektonik)", "Balıkesir Ovası (Tektonik)"],
        plateaus: ["Çatalca-Kocaeli Platosu (Aşınım Düzlüğü Platosu - Türkiye'nin en alçak platosu, sanayi ve nüfusun en yoğun olduğu yerdir)"]
      },
      water: {
        rivers: ["Susurluk (G. Marmara'nın suyunu taşır)", "Meriç (Kaynağını Bulgaristan'dan alır, Ergene kolu ile birleşir, sınır oluşturur)"],
        lakes: [
          { name: "Sapanca, İznik, Ulubat, Manyas (Kuş Gölü)", type: "Tektonik Göller" },
          { name: "Büyük Çekmece, Küçük Çekmece, Terkos (Durusu)", type: "Kıyı Set Gölleri (Lagün)" }
        ]
      },
      minerals: [
        { name: "Bor", location: "Balıkesir (Bigadiç), Bandırma Fabrikası", desc: "Dünyanın en zengin rezervleri Türkiye'dedir. Bandırma Boraks Fabrikası liman/ulaşım avantajıyla kurulmuştur." },
        { name: "Doğalgaz", location: "Kırklareli (Hamitabat), Tekirdağ (Hayrabolu)", desc: "Hamitabat ve Ambarlı (İstanbul) doğalgaz santralleri burada yer alır." },
        { name: "Volfram (Tungsten)", location: "Bursa (Uludağ)", desc: "Erime noktası çok yüksek bir madendir. Savunma sanayisinde kullanılır." },
        { name: "Mermer", location: "Balıkesir (Marmara Adası)", desc: "Türkiye'nin ihracatta en çok gelir elde ettiği maden grubudur." }
      ],
      kpssHotNotes: [
        "**Ergene Havzası Tuzağı:** Yer şekilleri çok sade olmasına rağmen, karasal iklim and kuraklık nedeniyle nüfusu seyrektir. Tarımda sulama problemi vardır.",
        "**Uludağ Volkanizması:** Uludağ aktif bir volkan dağı değildir. Yer kabuğunun altında soğuyan magmanın (batolit) dış etkenlerle yüzeye çıkmasıyla oluşmuş bir iç püskürük kütledir.",
        "**Yıldız Dağları Yöresi:** Marmara'nın en dağlık ve nemli yerlerinden biridir. Ulaşım yollarına sapa kaldığı için nüfusu seyrektir.",
        "**Tarım Çeşitliliği:** Üç farklı iklim görüldüğü için tarım ürün çeşitliliği oldukça fazladır (Zeytin, Ayçiçeği, Çeltik, Buğday vb.)."
      ]
    },
    ege: {
      id: "ege",
      name: "Ege Bölgesi",
      subTitle: "Kırıklı Dağların ve Verimli Grabenlerin Diyarı",
      climate: {
        title: "Akdeniz İklimi",
        description: "Dağlar kıyıya dik uzandığı için Akdeniz iklimi iç kesimlere kadar (150-200 km) sokulabilir. Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır.",
        vegetation: "Maki ve tahrip edildiği yerlerde Garig. İç kesimlerde Bozkır, yükseklerde Çam ormanları.",
        rainfall: "En fazla yağışı Kışın alır. Cephesel yağışlar yaygındır.",
        chartData: [80, 65, 55, 40, 20, 5, 2, 5, 15, 40, 60, 85]
      },
      soil: {
        types: [
          { name: "Alüvyal Topraklar", location: "Graben Ovaları (Bakırçay, Gediz, K. ve B. Menderes)", desc: "Akarsuların taşıdığı malzemelerle oluşan, mineralce zengin, katmansız (azonal) çok verimli topraklardır." },
          { name: "Terra Rossa (Kırmızı Akdeniz Toprağı)", location: "Güney Ege, Muğla çevresi", desc: "Kalker (kireçtaşı) üzerinde oluşan, demir oksit fazlalığı nedeniyle kırmızı renkli topraklardır." }
        ]
      },
      landforms: {
        description: "Tektonik hareketler sonucu kırılmış bir yapıya sahiptir. Horst (yüksekte kalan dağlar) ve Graben (çöküntü ovaları) sistemi hakimdir. Dağlar kıyıya dik uzanır (Menteşe Yöresi hariç).",
        mountains: ["Horst Dağları (Kırık): Madra, Yunt, Bozdağlar, Aydın Dağları", "Menteşe Dağları (Kıyıya paralel uzanan kırıklı yapı)"],
        plains: ["Graben Ovaları: Bakırçay, Gediz, Küçük Menderes, Büyük Menderes", "Delta Ovaları: Balat (B. Menderes), Selçuk (K. Menderes), Menemen (Gediz), Dikili (Bakırçay)"],
        plateaus: ["Yazılıkaya Platosu (İç Ege'de lav örtülü/yatay duruşlu geçiş platosu)"]
      },
      water: {
        rivers: ["Bakırçay, Gediz, Küçük Menderes, Büyük Menderes (Hepsi bol menderes çizer, yatak eğimleri azdır)", "Dalaman Çayı (Menteşe'de, rafting yapılır)"],
        lakes: [
          { name: "Bafa (Çamiçi) Gölü, Köyceğiz Gölü", type: "Alüvyal Set Gölleri" }
        ]
      },
      minerals: [
        { name: "Linyit", location: "Manisa (Soma), Kütahya (Tunçbilek, Seyitömer), Muğla (Yatağan)", desc: "Tamamı linyitle çalışan büyük termik santrallerdir. Türkiye'de en yaygın santral türlerindendir." },
        { name: "Jeotermal", location: "Denizli (Sarayköy), Aydın (Germencik), Manisa", desc: "Fay hatlarına bağlı sıcak su buhar enerjisidir. İlk jeotermal santral Sarayköy'de kurulmuştur." },
        { name: "Bor", location: "Kütahya (Emet), Eskişehir (Kırka - Seyitgazi)", desc: "Kırka ve Emet tesisleri hammaddeye yakınlık sebebiyle kurulmuştur." },
        { name: "Mermer", location: "Afyonkarahisar, Denizli", desc: "Bölgenin en önemli ihracat madenlerindendir." },
        { name: "Krom", location: "Muğla (Fethiye, Köyceğiz, Dalaman)", desc: "Muğla yataklarından çıkarılan kromlar Antalya ve Elazığ tesislerinde işlenir." },
        { name: "Boksit", location: "Muğla (Milas)", desc: "Alüminyum hammaddesidir, Konya Seydişehir'e gönderilir." },
        { name: "Petrol (Rafineri)", location: "İzmir (Aliağa)", desc: "Ulaşım, tüketim pazarı ve boru hatlarına yakınlık amacıyla kurulmuş dev petrol rafinerisidir." }
      ],
      kpssHotNotes: [
        "**Menteşe Yöresi İstisnası:** Ege Bölgesi'nde dağların kıyıya paralel uzandığı tek yer Menteşe Yöresidir (Muğla). Bu yüzden en çok yağış alan ama engebeden dolayı en seyrek nüfuslu yeridir.",
        "**Kırıklı Yapı:** Deprem riski, sıcak su kaynakları (jeotermal) ve fay hatlarının en yoğun olduğu bölgedir. Sarayköy (Denizli) ve Germencik (Aydın) ilk jeotermal santrallerdir.",
        "**Menderes Çizimi:** Ege akarsuları yatak eğimleri az olduğu için menderesler (büklümler) çizer. Bu durum akarsuyun boyunun uzamasına, aşındırma gücünün azalmasına neden olur."
      ]
    },
    akdeniz: {
      id: "akdeniz",
      name: "Akdeniz Bölgesi",
      subTitle: "Karstik Şekillerin ve Toroslar'ın Ülkesi",
      climate: {
        title: "Tipik Akdeniz İklimi",
        description: "Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır. Don olayı ve kar yağışı kıyı şeridinde çok nadirdir. Mikroklimatik olarak Anamur'da muz yetişir.",
        vegetation: "Maki (Zeytin, Keçiboynuzu, Defne, Zakkum vb.) ve Kızılçam ormanları. Yükseklerde Sedir ve Ardıç.",
        rainfall: "En fazla yağışı Kışın alır. Yağışlar çoğunlukla cephesel (frontal) ve orografiktir (yamaç yağışı).",
        chartData: [120, 95, 75, 50, 25, 5, 2, 5, 20, 55, 85, 130]
      },
      soil: {
        types: [
          { name: "Terra Rossa (Kırmızı Akdeniz Toprağı)", location: "Kıyı kesimi, karstik alanlar", desc: "Kireçtaşı üzerinde gelişir. Kireç yönünden zengin ancak organik maddece zayıftır. Gübreleme ile verimli hale getirilir." },
          { name: "Alüvyal Topraklar", location: "Çukurova, Silifke Ovaları", desc: "Akarsuların biriktirdiği çok verimli, tarımsal değeri yüksek topraklardır." }
        ]
      },
      landforms: {
        description: "Kıvrımlı Toros dağ sırası kıyıya paralel uzanır. Karstik aşınım (lapya, dolin, uvala, polye, mağara) ve birikim (traverten) şekilleri çok yaygındır.",
        mountains: ["Batı Toroslar (Bey Dağları, Geyik Dağları - Kıvrım)", "Orta Toroslar (Bolkarlar, Aladağlar, Tahtalı Dağları - Kıvrım)", "Nur (Amanos) Dağları (Kırık Dağ - Akdeniz'in tek kırık dağıdır)"],
        plains: ["Çukurova (Türkiye'nin en büyük delta ovası)", "Silifke Ovası (Delta)", "Karstik Ovalar (TAKKE: Tefenni, Acıpayam, Korkuteli, Kestel, Elmalı)"],
        plateaus: ["Teke Platosu, Taşeli Platosu (Karstik aşınım platoları - Nüfus en seyrek yerlerdir)"]
      },
      water: {
        rivers: ["Göksu (Mavi Tünel projesi ile Konya Ovası'na su taşıyan Ermenek ve Gezende barajlarını barındırır)", "Manavgat (Üzerindeki Oymapınar Barajı, Seydişehir Alüminyum Fabrikası'nı besler)", "Seyhan ve Ceyhan (Çukurova'yı besleyen ve elektrik üreten nehirlerdir)", "Aksu, Dalaman (Karstik beslenmeli)"],
        lakes: [
          { name: "Göller Yöresi (Beyşehir, Eğirdir, Kovada)", type: "Tektonik-Karstik (Karma) Göller" },
          { name: "Salda, Suğla, Avlan", type: "Karstik Göller" }
        ]
      },
      minerals: [
        { name: "Boksit (Alüminyum)", location: "Antalya (Akseki)", desc: "Seydişehir Alüminyum Tesisleri'ni besleyen ana yataklardandır." },
        { name: "Krom", location: "Adana (Aladağ). Antalya Ferro-Krom Fabrikası", desc: "Paslanmaz çelik yapımında kullanılır. Antalya tesisleri ulaşım/liman kolaylığı sebebiyle kurulmuştur." },
        { name: "Barit", location: "Antalya (Alanya, Gazipaşa), Kahramanmaraş (Elbistan)", desc: "Petrol ve doğalgaz sondaj kuyularında ağırlıklandırma çamuru olarak kullanılır." },
        { name: "Demir (İşleme)", location: "İskenderun Demir-Çelik (İsdemir)", desc: "Karabük ve Ereğli'den sonraki en önemli demir-çelik tesisimizdir. Kurulma sebebi tamamen ulaşım ve limandır." }
      ],
      kpssHotNotes: [
        "**Teke ve Taşeli Platoları:** Karstik yapı suları yer altına sızdırdığı için yüzey suları azdır ve toprak verimsizdir. Bu nedenle Akdeniz iklimine rağmen nüfus çok seyrektir (Kıl keçisi yetiştiriciliği yaygındır).",
        "**Amanoslar (Nur Dağları) İstisnası:** Akdeniz'deki Toroslar kıvrımlı iklim kuşağındayken, Nur Dağları kırıklı yapıda oluşmuştur. Dağlar arasındaki Graben ise Amik Ovası'dır.",
        "**Karstik Akarsular:** Manavgat ve Aksu nehirleri yazın kuraklığa rağmen karstik yeraltı kaynakları (voklüz) ile beslendikleri için su seviyelerini korurlar."
      ]
    },
    icanadolu: {
      id: "icanadolu",
      name: "İç Anadolu Bölgesi",
      subTitle: "Tahıl Ambarı ve Türkiye'nin Kalbi",
      climate: {
        title: "Ilıman Karasal İklim (Step / Bozkır)",
        description: "Yazlar sıcak ve kurak, kışlar soğuk ve kar yağışlıdır. Etrafı dağlarla çevrili olduğu için denizel etkiler içeri giremez.",
        vegetation: "İlkbaharda yeşeren, yazın sararan Bozkır (Step). Ağaçların kesilmesiyle oluşan Antropojen Bozkır yaygındır.",
        rainfall: "En az yağış alan bölgemizdir (Yıllık 300-400 mm). En fazla yağışı İlkbaharda konveksiyonel (Kırkikindi) yağışları şeklinde alır.",
        chartData: [40, 35, 45, 55, 60, 30, 10, 8, 15, 30, 38, 45]
      },
      soil: {
        types: [
          { name: "Kahverengi ve Kestane Renkli Bozkır Toprağı", location: "Bölge geneli", desc: "Karasal iklim alanlarında görülür. Yağış azlığından dolayı kireç oranı yüksektir. Tahıl tarımına (buğday, arpa) uygundur." },
          { name: "Halomorfik (Tuzlu) Topraklar", location: "Tuz Gölü çevresi", desc: "Tuz ve kireç oranı aşırı yüksek, tarıma elverişsiz topraklardır." }
        ]
      },
      landforms: {
        description: "Ortalama yükseltisi 1000 metre civarında olan, geniş düzlüklerin, platoların ve genç volkanik dağların yer aldığı bölgedir.",
        mountains: ["Volkanik Dağlar (Güneybatı-Kuzeydoğu doğrultulu): Erciyes, Melendiz, Hasan Dağı, Karacadağ, Karadağ", "Kıvrım Dağları: Tecer, Sündiken, Hınzır Dağları"],
        plains: ["Konya Ovası (Eski göl tabanı - en büyük tektonik ova)", "Develi, Kayseri, Aksaray Ovaları"],
        plateaus: ["Haymana, Cihanbeyli, Obruk, Obruk, Bozok, Uzunyayla (Yatay duruşlu / Tabaka düzlüğü platoları)"]
      },
      water: {
        rivers: ["Kızılırmak (Üzerinde Hirfanlı, Kapulukaya, Kesikköprü barajları bulunur. KOP projesine destek verir)", "Sakarya (Üzerinde Sarıyar/Hasan Polatkan ve Gökçekaya barajları bulunur. En çok bölge gezen ve sanayi kirliliği en yüksek nehirdir)", "Porsuk Çayı"],
        lakes: [
          { name: "Tuz Gölü", type: "Tektonik Göl (Türkiye'nin en sığ gölü, yazın alanı buharlaşma nedeniyle çok daralır)" },
          { name: "Akşehir, Eber, Seyfe Gölleri", type: "Tektonik Göller" }
        ]
      },
      minerals: [
        { name: "Demir", location: "Sivas (Divriği) - Çıkarım", desc: "Sivas Demir-Çelik Fabrikası hammaddeye yakınlık sebebiyle kurulmuştur." },
        { name: "Petrol (Rafineri)", location: "Kırıkkale (Orta Anadolu Rafinerisi)", desc: "Ulaşım, tüketim pazarı ve boru hatlarına yakınlık amacıyla kurulmuştur." },
        { name: "Boksit", location: "Konya (Seydişehir) - Çıkarım & İşleme", desc: "Seydişehir Alüminyum Tesisleri Türkiye'nin tek alüminyum fabrikasıdır. Oymapınar Barajı'ndan elektrik alır." },
        { name: "Linyit", location: "Ankara (Çayırhan) Santrali", desc: "Çayırhan termik santrali linyitle çalışır." },
        { name: "Volfram (Tungsten)", location: "Kırıkkale (Çelebi)", desc: "Bursa'dan sonraki önemli yataklardandır." }
      ],
      kpssHotNotes: [
        "**Rüzgar Erozyonu:** Bitki örtüsü cılız ve yer şekilleri sade olduğu için rüzgar erozyonunun en şiddetli olduğu bölgedir (Özellikle Karapınar çevresi).",
        "**Volkanik Dağlar Hattı:** İç Anadolu'daki volkanik dağlar tek bir kırık hattı (fay hattı) boyunca sıralanmıştır. Magma bu zayıf hattan kolayca yüzeye çıkmıştır.",
        "**Nadas Alanları:** Yağış yetersizliği ve sulama imkanlarının azlığı nedeniyle nadasa bırakılan toprak oranının en yüksek olduğu bölgedir (GAP ile G. Doğu'da nadas azaldığı için İç Anadolu 1. sıradadır)."
      ]
    },
    karadeniz: {
      id: "karadeniz",
      name: "Karadeniz Bölgesi",
      subTitle: "Gür Ormanların ve Her Mevsim Yağışın Bölgesi",
      climate: {
        title: "Karadeniz İklimi (Ilıman Okyanusal)",
        description: "Her mevsim yağışlıdır. Yazlar serin, kışlar kıyıda ılık geçer. Nem ve bulutluluk en yüksek, güneşlenme süresi en az olan bölgedir.",
        vegetation: "Gür Ormanlar (Geniş yapraklı ve iğne yapraklı karma ormanlar), yüksek kesimlerde Alpin Çayırlar.",
        rainfall: "En fazla yağışı Sonbahar mevsiminde alır. Yağışlar yamaç (orografik) yağışı şeklindedir. Rize en çok yağış alan şehirdir.",
        chartData: [85, 75, 70, 60, 55, 65, 70, 80, 110, 140, 130, 100]
      },
      soil: {
        types: [
          { name: "Kahverengi Orman Toprağı", location: "Kıyı kuşağı ve nemli yamaçlar", desc: "Humus yönünden zengin, asidik, verimli topraklardır. Çay ve fındık tarımına çok uygundur." },
          { name: "Podzol Topraklar (Kül Rengi)", location: "Batı Karadeniz'in yüksek kesimleri", desc: "Soğuk ve nemli iklimde, iğne yapraklı ormanlar altında oluşan, aşırı yıkanmış ve mineralce fakir topraklardır." },
          { name: "Lateritleşmiş Topraklar", location: "Doğu Karadeniz (Rize çevresi)", desc: "Aşırı yağış ve yıkanma nedeniyle besin maddeleri kaybolmuş, demir oksit birikmiş kırmızımsı verimsiz topraklardır." }
        ]
      },
      landforms: {
        description: "Dağlar kıyıya paralel uzanır. Boyuna kıyı tipi görülür. Doğu ve Batı Karadeniz dağlık ve engebeliyken, Orta Karadeniz daha alçak ve sadedir.",
        mountains: ["Doğu Karadeniz Dağları: Kaçkarlar (Buzul şekilleri var), Giresun Dağları", "Orta Karadeniz: Can Dağları (Yükseltisi az)", "Batı Karadeniz: Küre (Kastamonu - Karstik), Ilgaz, Bolu, Köroğlu Dağları"],
        plains: ["Bafra Ovası (Kızılırmak oluşturur - Delta)", "Çarşamba Ovası (Yeşilırmak oluşturur - Delta)", "Tosya, Boyabat, Suluova (Tektonik oluk ovaları)"],
        plateaus: ["Perşembe Platosu (Ordu - Türkiye'nin aşınım düzlüğü platosudur, menderes çizer)"]
      },
      water: {
        rivers: ["Kızılırmak (Samsun'dan dökülürken Altınkaya ve Derbent barajlarını barındırır, Bafra Deltası'nı oluşturur)", "Yeşilırmak (Üzerinde Almus, Hasan Uğurlu, Suat Uğurlu, Kılıçkaya barajları bulunur. Çarşamba Deltası'nı oluşturur, taşkın riski taşır)", "Çoruh Nehri (Üzerinde Yusufeli -Türkiye'nin en yüksek barajı- ve Deriner, Borçka, Muratlı barajları bulunur. En hızlı akan nehirdir)"],
        lakes: [
          { name: "Tortum, Sera, Abant, Yedigöller, Borçka Karagöl", type: "Heyelan Set Gölleri (Bölgenin en karakteristik göl tipidir)" }
        ]
      },
      minerals: [
        { name: "Taşkömürü", location: "Zonguldak, Bartın, Karabük", desc: "Çatalağzı Termik Santrali elektrik üretir. Karabük (Kardemir) ve Ereğli (Erdemir) demir-çelik fabrikaları buradadır (Taşkömürüne / Enerjiye yakınlık)." },
        { name: "Bakır", location: "Artvin (Murgul), Kastamonu (Küre), Rize (Çayeli) - Çıkarım", desc: "Murgul'daki tesis hammaddeye yakındır. Samsun Bakır İşletmeleri ise Samsun'da bakır çıkmamasına rağmen ulaşım/liman imkanıyla kurulmuştur." },
        { name: "Doğalgaz", location: "Düzce (Akçakoca), Sakarya Gaz Sahası (Filyos açıkları)", desc: "Karadeniz'den çıkarılan yerli doğalgazımız Filyos limanı üzerinden şebekeye bağlanmaktadır." }
      ],
      kpssHotNotes: [
        "**Heyelan Riski:** Kil yapısı, yüksek eğim ve bol yağış nedeniyle heyelan (toprak kayması) riskinin en yüksek olduğu bölgedir. Türkiye'deki heyelanların %60'ından fazlası burada gerçekleşir.",
        "**Orta Karadeniz Farkı:** Can Dağları'nın yükseltisi azdır ve geride yer alır. Bu nedenle Orta Karadeniz'de (Samsun) ulaşım kolaydır, hinterland geniştir, tarım ve sanayi gelişmiştir.",
        "**Kıyı Seti - Doğal Liman:** Sinop limanı Türkiye'nin tek doğal limanıdır ancak arkasındaki Küre Dağları ulaşımı engellediği için (hinterlandı dar) gelişememiştir."
      ]
    },
    doguanadolu: {
      id: "doguanadolu",
      name: "Doğu Anadolu Bölgesi",
      subTitle: "Yüksek Zirvelerin ve Sert Karasalın Coğrafyası",
      climate: {
        title: "Sert Karasal İklim",
        description: "Ortalama yükseltisi en fazla olan bölgedir (2200m). Kışlar çok soğuk, uzun ve kar yağışlıdır. Donlu gün sayısı en fazladır.",
        vegetation: "Alpin çayırlar (Erzurum-Kars'ta yaz yağışlarıyla yeşeren uzun boylu otlar) ve Bozkır. Yer yer sarıçam ormanları.",
        rainfall: "En fazla yağışı Yazın (konveksiyonel olarak) alır. Bu durum çayırların yazın yeşil kalmasını sağlar.",
        chartData: [20, 25, 35, 55, 80, 95, 75, 45, 30, 25, 22, 18]
      },
      soil: {
        types: [
          { name: "Çernozyom (Kara Topraklar)", location: "Erzurum-Kars-Ardahan Platosu", desc: "Dünyanın en verimli zonal toprağıdır. Üzerindeki gür çayır örtüsünün çürümesiyle humusça çok zengindir. Ancak iklim sertliğinden dolayı tarıma değil büyükbaş hayvancılığa yarar." },
          { name: "Kahverengi Bozkır Toprağı", location: "Alçak havzalar (Malatya, Elazığ vb.)", desc: "Yağışın azaldığı çöküntü ovalarında görülen organik maddece fakir topraklardır." }
        ]
      },
      landforms: {
        description: "Yükseltinin ve engebenin en fazla olduğu bölgedir. Tektonik çöküntü olukları ve volkanik dağlar geniş yer kaplar.",
        mountains: ["Volkanik Dağlar (KD-GB uzantılı): Büyük Ağrı (5137m - En yüksek), Küçük Ağrı, Tendürek, Süphan, Nemrut (Aktif kaldera)", "Kıvrım Dağları: Munzur (Mercan), Palandöken, Maden, Karasu-Aras Dağları"],
        plains: ["Tektonik Çöküntü Ovaları: Iğdır, Malatya, Elazığ, Muş, Pasinler, Erzincan ovaları"],
        plateaus: ["Erzurum-Kars-Ardahan Platoları (Lav / Volkanik platolar - En yüksek platolarımızdır)"]
      },
      water: {
        rivers: ["Fırat Nehri (Keban ve Karakaya barajları bu bölgededir. Türkiye'nin su potansiyeli ve hidroelektrik enerji üretimi en yüksek akarsuyudur)", "Dicle Nehri (Ilısu -Veysel Eroğlu- ve Kralkızı barajları bulunur. Ilısu barajının altında kalan tarihi Hasankeyf ilçesi meşhurdur)", "Karasu, Aras ve Kura (Hazar Denizi kapalı havzasına dökülürler)"],
        lakes: [
          { name: "Van Gölü", type: "Volkanik Set + Tektonik (Karma) Göl - Sodalıdır, Türkiye'nin en büyük gölüdür. İnci kefali yaşar." },
          { name: "Çıldır Gölü (Volkanik set), Nemrut Kaldera Gölü (Krater gölü)", type: "Volkanik Kökenli Göller" }
        ]
      },
      minerals: [
        { name: "Demir", location: "Malatya (Hekimhan, Hasançelebi)", desc: "Türkiye'nin en önemli demir cevheri çıkarma alanlarındandır. Karabük ve İskenderun'daki fabrikaları besler." },
        { name: "Krom", location: "Elazığ (Guleman) - Çıkarım. Elazığ Ferro-Krom Tesisleri", desc: "Ferro-krom fabrikası hammaddeye yakınlık sebebiyle Elazığ'da kurulmuştur." },
        { name: "Bakır", location: "Elazığ (Maden) - Çıkarım & İşleme", desc: "Hammaddeye yakın kurulmuş tarihi bir maden işletmesidir." },
        { name: "Linyit", location: "Kahramanmaraş (Afşin-Elbistan)", desc: "Türkiye'nin en büyük linyit rezervi buradadır. Tamamı linyitle çalışan dev termik santraller yer alır." },
        { name: "Mermer", location: "Elazığ (Vişne Mermeri)", desc: "Nadir bulunan vişne mermeri bu bölgeden tüm dünyaya ihraç edilir." }
      ],
      kpssHotNotes: [
        "**Iğdır Ovası Mikrokliması:** Çevresindeki yüksek dağlara göre çukurda (fön rüzgarları etkisiyle) yer aldığı için burada pamuk yetiştirilebilir. Doğu Anadolu'nun en önemli mikroklima alanıdır.",
        "**Enerji Potansiyeli:** Akarsuların yatak eğimi ve akış hızı çok fazla olduğundan hidroelektrik enerji potansiyeli en yüksek bölgedir. Keban, Karakaya barajları buradadır.",
        "**Nemrut Kalderası:** Bitlis sınırlarında yer alan Nemrut Dağı zirvesinde Türkiye'nin en büyük krater gölü (Nemrut Gölü) yer alır. En son 1441 yılında faaliyet göstermiştir."
      ]
    },
    guneydoguanadolu: {
      id: "guneydoguanadolu",
      name: "Güneydoğu Anadolu Bölgesi",
      subTitle: "Kuraklığın, Düzlüklerin ve GAP'ın Bölgesi",
      climate: {
        title: "Karasal İklim (Akdeniz Geçişli)",
        description: "Yaz sıcaklıkları ve buharlaşma şiddeti en yüksek olan bölgedir. Batısında (Antep çevresi) Akdeniz iklim etkisi görülür, zeytin yetişir.",
        vegetation: "Karakteristik olarak Step (Bozkır). Orman oranı en az olan bölgemizdir (%1).",
        rainfall: "En fazla yağışı Kış ve İlkbahar aylarında alır. Yaz aylarında ise neredeyse hiç yağış düşmez ve aşırı kuraktır.",
        chartData: [75, 65, 55, 45, 20, 2, 0, 1, 5, 25, 50, 70]
      },
      soil: {
        types: [
          { name: "Kahverengi Bozkır Toprağı", location: "Şanlıurfa, Mardin ovaları", desc: "Yaz kuraklığı nedeniyle kireç ve tuz birikimi fazladır. GAP sulamasıyla tarımsal verimi artmıştır." },
          { name: "Regosoller / Kumlu Topraklar", location: "Volkanik alanlar (Karacadağ etekleri)", desc: "Kumluk oranı yüksek, süzek topraklardır. Bağcılığa uygundur." }
        ]
      },
      landforms: {
        description: "Ortalama yükseltisi az, yer şekilleri oldukça sadedir. Geniş platolar ve ovalardan oluşur. Engebeli alan neredeyse yoktur.",
        mountains: ["Karacadağ (Kalkan biçimli yayvan volkan - lavlar çok akışkan olduğu için dik koni değil, kalkan şeklinde yayılmıştır)"],
        plains: ["Harran (Altınbaşak) Ovası, Ceylanpınar Ovası, Suruç Ovası, Birecik Ovası (Hepsi büyük tarım ovalarıdır)"],
        plateaus: ["Gaziantep Platosu, Şanlıurfa Platosu (Aşınım düzlüğü / Tabaka düzlüğü platolarıdır)"]
      },
      water: {
        rivers: ["Fırat Nehri (Üzerinde en büyük yapay gölümüz olan Atatürk Barajı ve Birecik, Karkamış barajları bulunur. GAP'ın can damarıdır)", "Dicle Nehri (Ilısu Barajı bu bölge ile Doğu Anadolu sınırındadır, Batman ve Dicle barajlarıyla bölge tarımını sular)"],
        lakes: [
          { name: "Doğal Göl Yok!", type: "Bölgede hiçbir doğal göl bulunmaz. Yüksek buharlaşma ve yer şekillerinin çanaklaşmaması nedenidir." },
          { name: "Atatürk, Karakaya, Ilısu, Devegeçidi", type: "Baraj Gölleri (Yapay Göller)" }
        ]
      },
      minerals: [
        { name: "Petrol", location: "Batman (Raman, Garzan), Adıyaman, Siirt, Diyarbakır", desc: "Batman Rafinerisi hammaddeye yakınlığı sebebiyle kurulmuş tek rafinerimizdir." },
        { name: "Fosfat", location: "Mardin (Mazıdağı) - Çıkarım & İşleme", desc: "Yapay gübre sanayisinde kullanılır. Rezervlerimiz yetersiz olduğundan Fas ve Tunus'tan ithal ederiz." },
        { name: "Bakır", location: "Diyarbakır (Ergani)", desc: "Ergani bakır yatakları bölgenin önemli hammadde kaynaklarındandır." }
      ],
      kpssHotNotes: [
        "**Doğal Göl Yokluğu:** Güneydoğu Anadolu, doğal gölü bulunmayan tek coğrafi bölgedir. Sebebi aşırı yaz buharlaşması ve yer şekillerinin düz olması nedeniyle su toplayacak çukurlukların olmamasıdır.",
        "**Karacadağ Volkanı:** Türkiye'deki diğer volkanlar dik koni şeklindeyken, Karacadağ bazaltik lavlarının çok akışkan olması nedeniyle kalkan biçiminde çok geniş alana yayılmış yayvan bir volkandır.",
        "**GAP Devrimi:** GAP (Güneydoğu Anadolu Projesi) öncesinde kuraklık nedeniyle verim düşüktü. Projeden sonra Şanlıurfa, Türkiye pamuk üretiminde Ege'yi geçerek 1. sıraya yerleşmiştir."
      ]
    }
  },

  // Şehir Bazlı KPSS Coğrafya Bilgi Kartları
  cities: {
    "Adana": {
      name: "Adana",
      region: "Akdeniz Bölgesi",
      desc: "Türkiye'nin en büyük delta ovası olan Çukurova buradadır. Soya fasulyesi, yer fıstığı, mısır, pamuk ve narenciye üretimi çok yüksektir.",
      kpssNote: "Tarıma dayalı sanayi (tekstil, gıda) çok gelişmiştir. Aladağlar'da buzul şekilleri bulunur."
    },
    "Adiyaman": {
      name: "Adıyaman",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Kommagene Krallığı'na ait dev heykellerin bulunduğu Nemrut Dağı buradadır (Bu dağ anti- toros uzantısıdır, volkanik olan Doğu Anadolu'daki Nemrut ile karıştırılmamalıdır). Önemli oranda petrol çıkarımı yapılır.",
      kpssNote: "Atatürk Barajı'na kıyısı vardır."
    },
    "Afyonkarahisar": {
      name: "Afyonkarahisar",
      region: "Ege Bölgesi",
      desc: "Yolların kavşak noktasıdır (Ulaşım/Jeopolitik konum). Haşhaş ve keten üretiminde devlet kontrolünde öncüdür.",
      kpssNote: "Mermer yatakları ve termal turizm gelişmiştir. Büyükbaş hayvancılık ve gıda (sucuk) sektörü güçlüdür."
    },
    "Agri": {
      name: "Ağrı",
      region: "Doğu Anadolu Bölgesi",
      desc: "Türkiye'nin en yüksek noktası olan Ağrı Dağı (5137 m, Volkanik dağ) buradadır. Doğubayazıt ilçesindeki İshak Paşa Sarayı (dünyanın ilk kalorifer sistemli sarayı) mimari turizmde çok sorulur.",
      kpssNote: "Meteor çukuru bulunur."
    },
    "Aksaray": {
      name: "Aksaray",
      region: "İç Anadolu Bölgesi",
      desc: "Tuz Gölü'nün güney kıyısındadır. Hasan Dağı volkanik kütlesi buradadır.",
      kpssNote: "Ihlara Vadisi (Kanyon vadi / akarsu aşınımı) turizm açısından çok önemlidir. Tarım ve hayvancılık yaygındır."
    },
    "Amasya": {
      name: "Amasya",
      region: "Karadeniz Bölgesi",
      desc: "Yeşilırmak vadisinde kurulmuştur. Misket elması ile coğrafi işaretlidir.",
      kpssNote: "İç kesimde kaldığı için Karadeniz ikliminden ziyade karasallık ağır basar. Boraboy heyelan seti gölü bulunur."
    },
    "Ankara": {
      name: "Ankara",
      region: "İç Anadolu Bölgesi",
      desc: "Türkiye'nin başkentidir, idari fonksiyonu nüfusunu belirler. Tiftik Keçisi (Ankara Keçisi) üretim merkezidir.",
      kpssNote: "Haymana Platosu buradadır. Sanayi ve eğitim fonksiyonu yüksektir."
    },
    "Antalya": {
      name: "Antalya",
      region: "Akdeniz Bölgesi",
      desc: "Seracılık, turfanda sebzecilik ve deniz turizminde Türkiye lideridir. Kıyı tipi falezlidir (yalıyar).",
      kpssNote: "Teke Platosu karstik, taşlık ve engebeli olduğundan seyrek nüfusludur. Karain ve Damlataş mağaraları önemlidir."
    },
    "Ardahan": {
      name: "Ardahan",
      region: "Doğu Anadolu Bölgesi",
      desc: "Çıldır Gölü kışın tamamen buz tutar ve üzerinde atlı kızaklar işletilir (Tektonik-Lav seti gölüdür). Mera hayvancılığı hakimdir.",
      kpssNote: "Gürcistan'a açılan Aktaş ve Türközü kapıları bulunur."
    },
    "Artvin": {
      name: "Artvin",
      region: "Karadeniz Bölgesi",
      desc: "Çoruh Nehri üzerindeki en yüksek barajlara (Yusufeli, Deriner) ev sahipliği yapar. Murgul ilçesinde Bakır yatakları bulunur ve işlenir.",
      kpssNote: "Zeytin mikrokliması vardır."
    },
    "Aydin": {
      name: "Aydın",
      region: "Ege Bölgesi",
      desc: "İncir üretiminde Türkiye 1. sırasındadır.",
      kpssNote: "Büyük Menderes grabenindedir. Germencik ilçesinde Jeotermal enerji üretimi çok yoğundur. Zeytin ve pamuk üretimi de çok yüksektir."
    },
    "Balikesir": {
      name: "Balıkesir",
      region: "Marmara Bölgesi",
      desc: "Hem Marmara hem Ege Denizi'ne kıyısı olan iki ilden biridir. Bor mineralleri (Bigadiç, Sultançayırı) yatakları çok zengindir.",
      kpssNote: "Zeytincilik ve kümes hayvancılığı gelişmiştir."
    },
    "Bartın": {
      name: "Bartın",
      region: "Karadeniz Bölgesi",
      desc: "Üzerinde taşımacılık (tomruk vb.) yapılabilen tek akarsuyumuz olan Bartın Çayı buradadır. Amasra ilçesi turistik ve limanlı kıyı özelliğindedir.",
      kpssNote: ""
    },
    "Batman": {
      name: "Batman",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Türkiye'de Petrolün ilk çıkarıldığı (Raman Dağı, 1940) ve ilk işlendiği (Batman Rafinerisi) yerdir. Tam bir maden/sanayi şehridir.",
      kpssNote: "Ilısu Barajı gölü altında kalan tarihi Hasankeyf buradadır."
    },
    "Bayburt": {
      name: "Bayburt",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'nin nüfusu en az olan illerindendir. Sert karasal iklim etkilidir.",
      kpssNote: "Kop Geçidi ile Erzurum'a bağlanır. Çoruh Nehri'nin doğuş yatağıdır."
    },
    "Bilecik": {
      name: "Bilecik",
      region: "Marmara Bölgesi",
      desc: "Marmara, Ege, Karadeniz ve İç Anadolu iklim bölgelerinin kesişimindedir. Seramik ve porselen sanayisi ile mermer yatakları çok meşhurdur.",
      kpssNote: ""
    },
    "Bingöl": {
      name: "Bingöl",
      region: "Doğu Anadolu Bölgesi",
      desc: "Solhan ilçesindeki Yüzen Adalar doğal oluşumu KPSS genel kültür ve coğrafya sorularında popülerdir. DAF ve KAF kesişim noktasında yer aldığından deprem riski çok yüksektir.",
      kpssNote: ""
    },
    "Bitlis": {
      name: "Bitlis",
      region: "Doğu Anadolu Bölgesi",
      desc: "Nemrut Kalderası (Türkiye'nin en büyük volkanik krater gölü) buradadır. Ahlat Selçuklu Mezarlığı turizm tarihi sorularında sıkça gelir.",
      kpssNote: "Tütün ve arıcılık yaygındır."
    },
    "Bolu": {
      name: "Bolu",
      region: "Karadeniz Bölgesi",
      desc: "Kümes hayvancılığı (tavukçuluk) sektöründe Türkiye liderlerindendir. Abant, Yedigöller ve Gölcük gibi Heyelan Set Gölleri KPSS'de sıkça sorulur.",
      kpssNote: "Orman ve kerestecilik gelişmiştir."
    },
    "Burdur": {
      name: "Burdur",
      region: "Akdeniz Bölgesi",
      desc: "Karstik ve tektonik gölleriyle ünlüdür. Türkiye'nin Maldivleri olarak bilinen magnezyum zengini Salda Gölü buradadır.",
      kpssNote: "Hayvancılık ve mermer işleme sanayisi gelişmiştir."
    },
    "Bursa": {
      name: "Bursa",
      region: "Marmara Bölgesi",
      desc: "Güney Marmara'nın en büyük merkezidir. Otomotiv, tekstil ve gıda endüstrisi devidir.",
      kpssNote: "Uludağ kış turizminin Türkiye'deki ilk ve en büyük merkezidir. Gemlik zeytini coğrafi işaretlidir."
    },
    "Denizli": {
      name: "Denizli",
      region: "Ege Bölgesi",
      desc: "Tekstil, dokuma ve mermer sanayisinde dünya çapında gelişmiştir. Sarayköy'de Türkiye'nin ilk jeotermal santrali kurulmuştur.",
      kpssNote: "Pamukkale Travertenleri (Karstik birikim) turizm sorularının vazgeçilmezidir."
    },
    "Diyarbakir": {
      name: "Diyarbakır",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Türkiye'nin en yayvan, akışkan lavlı volkanı olan Karacadağ Kalkan Volkanı buradadır. Son yıllarda ipekböcekçiliğinde (Kulp ilçesi) Türkiye lideridir.",
      kpssNote: "Hevsel Bahçeleri ve Diyarbakır Surları UNESCO Dünya Mirası listesindedir. Malabadi Köprüsü ünlüdür."
    },
    "Duzce": {
      name: "Düzce",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'nin en genç ilidir (81. il).",
      kpssNote: "Sanayi, kerestecilik, tütün ve fındık tarımı yaygındır. Depremselliği yüksek bir tektonik ova üzerindedir."
    },
    "Edirne": {
      name: "Edirne",
      region: "Marmara Bölgesi",
      desc: "Yunanistan sınırındaki Meriç Nehri buradadır. Pirinç (Çeltik) üretiminde Türkiye 1.",
      kpssNote: "sırasındadır. Ergene Havzası'nda yer aldığı için Marmara'nın en sert karasal iklimine sahiptir."
    },
    "Elazig": {
      name: "Elazığ",
      region: "Doğu Anadolu Bölgesi",
      desc: "Türkiye'de maden çeşitliliği ve rezervi en zengin olan ildir. Maden ilçesinde bakır, Guleman'da krom çıkarılır.",
      kpssNote: "Keban Barajı buradadır. Hazar Gölü tektonik oluşumludur."
    },
    "Erzincan": {
      name: "Erzincan",
      region: "Doğu Anadolu Bölgesi",
      desc: "Kuzey Anadolu Fay Hattı (KAF) üzerinde yer alır, depremselliği çok yüksektir. Tulum peyniri ünlüdür.",
      kpssNote: "Girlevik Şelalesi bulunur. Kemaliye Karanlık Kanyonu doğa turizmine uygundur."
    },
    "Erzurum": {
      name: "Erzurum",
      region: "Doğu Anadolu Bölgesi",
      desc: "Palandöken Dağı kış turizm merkezidir. Erzurum-Kars Platosu yaz yağışları alır, büyükbaş mera hayvancılığı yaygındır.",
      kpssNote: "Çernozyom topraklar bulunur. Tortum heyelan set gölü ve şelalesi buradadır."
    },
    "Eskisehir": {
      name: "Eskişehir",
      region: "İç Anadolu Bölgesi",
      desc: "Lületaşı dünyada ticari olarak sadece burada çıkarılır. Demiryolu kavşağı konumundadır.",
      kpssNote: "Porselen, havacılık, lokomotif sanayisi gelişmiştir. Frig Vadisi turistik önem taşır."
    },
    "Gaziantep": {
      name: "Gaziantep",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Bölgenin sanayi, ticaret, ihracat ve gastronomi turizmi merkezidir. Antep fıstığı üretiminde liderdir.",
      kpssNote: "Tekstil ve makine halısı sanayisinde dünya devidir. Zeugma Mozaik Müzesi turizmde sorulur. Yer şekilleri düzdür."
    },
    "Giresun": {
      name: "Giresun",
      region: "Karadeniz Bölgesi",
      desc: "Fındık tarımı ve sanayisinin merkezidir. Kümbet ve Bektaş yaylaları ile yayla turizmi gelişmiştir.",
      kpssNote: "Aksu çayı deltasındadır."
    },
    "Gümüshane": {
      name: "Gümüşhane",
      region: "Karadeniz Bölgesi",
      desc: "Dağların arkasında kaldığı için iklimi sert karasaldır. Pestil ve köme üretimi yaygındır.",
      kpssNote: "Zengin metalik maden yatakları (altın, gümüş, kurşun, çinko) barındırır. Karaca Mağarası buradadır."
    },
    "Hakkari": {
      name: "Hakkari",
      region: "Doğu Anadolu Bölgesi",
      desc: "Türkiye'nin en dağlık, en engebeli ve ulaşımı en zor yeridir (Hakkari Bölümü). Nüfus yoğunluğu en düşük illerdendir.",
      kpssNote: "Cilo (Buzul) Dağı'nda güncel sirk buzulları bulunur. Arıcılık yaygındır. Irak ve İran ile sınır kapıları vardır."
    },
    "Hatay": {
      name: "Hatay",
      region: "Akdeniz Bölgesi",
      desc: "Amik Ovası (Tektonik graben) önemli tarım alanıdır. İskenderun Demir-Çelik Fabrikası liman ve ulaşım avantajından ötürü buraya kurulmuştur.",
      kpssNote: "Türkiye'nin en güney ucudur (Topraktutan Köyü). Amanos dağları kıyıya dik uzanan kırıklı dağdır."
    },
    "Isparta": {
      name: "Isparta",
      region: "Akdeniz Bölgesi",
      desc: "Göller Yöresi'ndedir. Gül, lavanta ve elma üretiminde Türkiye'de öncüdür.",
      kpssNote: "Kovada ve Eğirdir gölleri buradadır. Davraz Dağı kış turizm merkezidir."
    },
    "Istanbul": {
      name: "İstanbul",
      region: "Marmara Bölgesi",
      desc: "Nüfus miktarı ve yoğunluğu, sanayi payı, ticaret ve enerji tüketiminde Türkiye birincisidir. Kıyı tipi Ria'dır.",
      kpssNote: "Çatalca-Kocaeli Platosu üzerinde yer alır. En çok göç alan ve veren şehirdir."
    },
    "Izmir": {
      name: "İzmir",
      region: "Ege Bölgesi",
      desc: "Bölgenin sosyo-ekonomik lideridir. Türkiye'nin en büyük ihracat limanlarındandır (hinterlandı çok geniştir).",
      kpssNote: "Aliağa Petrol Rafinerisi buradadır. Çamaltı Tuzlası'nda deniz tuzu üretilir. Efes ve Bergama turizmde ön plandadır."
    },
    "Iğdir": {
      name: "Iğdır",
      region: "Doğu Anadolu Bölgesi",
      desc: "Çevresine göre çukurda kaldığı (çöküntü ovası) için Doğu Anadolu'nun en sıcak yeridir. Pamuk yetiştirilen mikroklima alanıdır.",
      kpssNote: "Aras Nehri ovaya hayat verir. Ermenistan, Nahçıvan ve İran'a yakın/sınırdır."
    },
    "K. Maras": {
      name: "Kahramanmaraş",
      region: "Akdeniz Bölgesi",
      desc: "Akdeniz ile Karasal iklim geçiş kuşağındadır. Afşin-Elbistan havzası Türkiye'nin en büyük Linyit rezerv alanıdır ve büyük termik santraller barındırır.",
      kpssNote: "Tekstil, metal mutfak eşyası ve dondurma sektörü gelişmiştir."
    },
    "Karabük": {
      name: "Karabük",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'nin ilk demir-çelik fabrikası (Kardemir) buradadır. Kuruluş sebebi hammaddeye değil, Zonguldak'taki taşkömürüne (enerji kaynağına yakınlık) dayanır.",
      kpssNote: "Safranbolu evleri ünlüdür."
    },
    "Karaman": {
      name: "Karaman",
      region: "İç Anadolu Bölgesi",
      desc: "Küçükbaş hayvancılık, bisküvi, çikolata ve gıda sanayisi çok gelişmiştir. Karadağ volkanik kütlesi buradadır.",
      kpssNote: "Koyun varlığı yüksektir."
    },
    "Kars": {
      name: "Kars",
      region: "Doğu Anadolu Bölgesi",
      desc: "Sarıkamış kış turizmi gelişmiştir. Yaz yağışları nedeniyle gür otlaklar ve büyükbaş hayvancılık hakimdir.",
      kpssNote: "Kaşar peyniri ve bal üretimi ünlüdür. Ani Harabeleri turizmde sorulur. Kuyucuk Gölü sulak alanıdır."
    },
    "Kastamonu": {
      name: "Kastamonu",
      region: "Karadeniz Bölgesi",
      desc: "Küre Dağları'nda çok zengin Bakır yatakları vardır. Taşköprü sarımsağı tescillidir.",
      kpssNote: "Ilgaz Geçidi ile İç Anadolu'ya bağlanır. Orman varlığı çok zengindir."
    },
    "Kayseri": {
      name: "Kayseri",
      region: "İç Anadolu Bölgesi",
      desc: "Bölgenin en gelişmiş sanayi (mobilya, tekstil, çelik kapı, gıda) illerindendir. Erciyes Dağı volkaniktir ve kış turizminin lokomotiflerindendir.",
      kpssNote: "Pastırma ve mantısı coğrafi işaretlidir."
    },
    "Kilis": {
      name: "Kilis",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Suriye sınırında yer alan, Türkiye'nin yüzölçümü ve nüfus bakımından küçük illerindendir. Zeytincilik ve bağcılık (üzüm) çok gelişmiştir.",
      kpssNote: "Akdeniz ikliminin etkileri bariz hissedilir."
    },
    "Kinkkale": {
      name: "Kırıkkale",
      region: "İç Anadolu Bölgesi",
      desc: "Orta Anadolu Petrol Rafinerisi buradadır (petrol boru hattıyla Ceyhan'dan gelir). Makine Kimya Enstitüsü (MKE) silah fabrikaları nedeniyle ağır sanayi ve savunma sanayisi şehridir.",
      kpssNote: ""
    },
    "Kirklareli": {
      name: "Kırklareli",
      region: "Marmara Bölgesi",
      desc: "Yıldız Dağları bölümündedir. Dağlık, engebeli ve ormanlık olduğu için Marmara'nın aksine seyrek nüfusludur.",
      kpssNote: "Hamitabat'ta Doğalgaz çıkarılır ve elektrik üretilir."
    },
    "Kirsehir": {
      name: "Kırşehir",
      region: "İç Anadolu Bölgesi",
      desc: "Karasal iklim hakimdir. Göçmen kuşların uğrak yeri olan Seyfe Gölü (Ramsar alanı adayı koruma alanı) buradadır.",
      kpssNote: "Petlas lastik fabrikası önemli bir sanayi tesisidir."
    },
    "Kocaeli": {
      name: "Kocaeli",
      region: "Marmara Bölgesi",
      desc: "Yüzölçümüne oranla sanayi yoğunluğu en yüksek olan şehirdir. İPRAŞ Petrol Rafinerisi buradadır.",
      kpssNote: "Otomotiv, kimya, kağıt ve metalurji sanayisinin kalbidir. Hinterlandı çok geniştir."
    },
    "Konya": {
      name: "Konya",
      region: "İç Anadolu Bölgesi",
      desc: "Türkiye'nin yüzölçümü en büyük ilidir. \"Tahıl Ambarı\" olarak bilinir.",
      kpssNote: "Karapınar çevresi rüzgar erozyonunun en şiddetli olduğu yerdir. Karstik tabandan ötürü Obruk oluşumu yaygındır. KOP (Konya Ovası Projesi) sulama yatırımı sürer. Şeker pancarı ve tuz üretiminde (Tuz Gölü) öncüdür."
    },
    "Kütahya": {
      name: "Kütahya",
      region: "Ege Bölgesi",
      desc: "İç Batı Anadolu bölümündedir, iklimi karasaldır. Linyit (Seyitömer, Tunçbilek) ve Bor (Emet) rezervleri dünya çapında zengindir.",
      kpssNote: "Çini ve seramik sanayisinin merkezidir."
    },
    "Malatya": {
      name: "Malatya",
      region: "Doğu Anadolu Bölgesi",
      desc: "Yukarı Fırat bölümündedir. Dünya kuru kayısı üretiminin başkentidir.",
      kpssNote: "Bölgenin sanayisi en gelişmiş, en çok göç alan, nüfusu yoğun illerindendir. Karakaya Barajı buradadır."
    },
    "Manisa": {
      name: "Manisa",
      region: "Ege Bölgesi",
      desc: "Gediz Grabeni üzerindedir. Kurutulmuş çekirdeksiz üzüm (Sultaniye) üretiminde Türkiye ve dünya lideridir.",
      kpssNote: "Soma'da zengin linyit yatakları ve termik santral vardır. Türkiye'nin en genç volkanik sahası Kula Volkanları buradadır."
    },
    "Mardin": {
      name: "Mardin",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "\"Mardin Eşiği\" adı verilen eski sert kütle (paleozoik) üzerinde kuruludur. Mesken yapısında Taş Evler mimarisi hakimdir (Kültür turizmi gelişmiştir).",
      kpssNote: "Mazıdağı ilçesinde Türkiye'nin en önemli Fosfat yatakları bulunur. Güneydoğu'nun engebeli tek alanlarındandır."
    },
    "Mersin": {
      name: "Mersin",
      region: "Akdeniz Bölgesi",
      desc: "Taşeli Platosu karstik ve engebeli yapısından dolayı seyrek nüfusludur. Anamur ilçesinde Muz mikrokliması vardır.",
      kpssNote: "Kıyı tipi kalanklıdır. Türkiye'nin ilk nükleer güç santrali (Akkuyu Nükleer Santrali) buradadır. Mersin Limanı hinterlandı geniştir."
    },
    "Mugla": {
      name: "Muğla",
      region: "Ege Bölgesi",
      desc: "Menteşe Yöresi dağlıktır. Ege'nin en çok yağış alan yeri olmasına rağmen engebeli yapısından dolayı seyrek nüfusludur.",
      kpssNote: "Arıcılıkta (Çam balı) ve mermer ihracatında zirvededir. Kıyı turizmi çok gelişmiştir."
    },
    "Mus": {
      name: "Muş",
      region: "Doğu Anadolu Bölgesi",
      desc: "Muş Ovası büyük bir tektonik çöküntü ovasıdır ve tarım alanıdır. Lale üretimi coğrafi işaretlidir.",
      kpssNote: "Hayvancılık ana geçim kaynağıdır."
    },
    "Nevsehir": {
      name: "Nevşehir",
      region: "İç Anadolu Bölgesi",
      desc: "Erciyes ve Hasan dağlarının tüfleriyle oluşan Peri Bacaları (Volkanik aşınım şekli) ile Kapadokya turizminin merkezidir. Doğal kaya oyma depolarda patates ve Akdeniz narenciyesi saklanır (doğal soğuk hava deposu).",
      kpssNote: ""
    },
    "Nigde": {
      name: "Niğde",
      region: "İç Anadolu Bölgesi",
      desc: "Melendiz Dağı eteklerindedir. Patates üretiminde Türkiye'nin en önemli merkezlerindendir.",
      kpssNote: "Elma üretimi de gelişmiştir. Aladağlar dağcılık turizmine hizmet eder."
    },
    "Ordu": {
      name: "Ordu",
      region: "Karadeniz Bölgesi",
      desc: "Fındık ve arıcılıkta (bal üretimi) Türkiye zirvesindedir. Denize dolgu yapılarak inşa edilen ilk havalimanına (Ordu-Giresun) sahiptir.",
      kpssNote: ""
    },
    "Osmaniye": {
      name: "Osmaniye",
      region: "Akdeniz Bölgesi",
      desc: "Yer fıstığı üretimiyle Türkiye'de özdeşleşmiştir. Çukurova'nın doğu uzantısında verimli topraklara sahiptir.",
      kpssNote: "Demir-çelik yan sanayisi gelişmektedir. Ulaşım aksında Belen Geçidi'ne yakındır."
    },
    "Rize": {
      name: "Rize",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'nin en çok yağış alan ilidir. Çay ve kivi üretiminde 1.",
      kpssNote: "sıradadır. Kaçkar Dağlarında buzul şekilleri görülür. Föhn rüzgarlarından dolayı Turunçgil mikrokliması gelişmiştir."
    },
    "Sakarya": {
      name: "Sakarya",
      region: "Marmara Bölgesi",
      desc: "Otomotiv, vagon ve savunma sanayisi gelişmiştir. Adapazarı Ovası verimli bir tektonik ovadır; mısır ve patates üretimi yaygındır.",
      kpssNote: "Sapanca Gölü (tektonik) buradadır."
    },
    "Samsun": {
      name: "Samsun",
      region: "Karadeniz Bölgesi",
      desc: "Orta Karadeniz'in en gelişmiş ilidir. Canik Dağları alçak ve geride olduğu için hinterlandı en geniş Karadeniz şehridir.",
      kpssNote: "Bafra ve Çarşamba delta ovaları buradadır."
    },
    "Sanliurfa": {
      name: "Şanlıurfa",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "GAP'ın merkezidir. Atatürk Barajı buradadır.",
      kpssNote: "Sulama kanalları sayesinde Pamuk üretiminde Adana'yı açık ara geçerek Türkiye 1.si olmuştur. Harran Ovası ve konik kubbeli evleri, Göbeklitepe ve Karahantepe arkeolojik inanç turizminde dünya merkezidir."
    },
    "Siirt": {
      name: "Siirt",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Botan Çayı ve Türkiye'nin en derin kanyonlarından olan Botan Vadisi buradadır. Bıttım sabunu, Siirt battaniyesi ve Pervari balı tescillidir.",
      kpssNote: "Karasal iklim etkindir."
    },
    "Sinop": {
      name: "Sinop",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'nin en kuzey noktasıdır (İnceburun). Karadeniz'in tek doğal limanıdır ancak hinterlandı dar (Küre Dağları engeli) olduğu için gelişememiştir.",
      kpssNote: "Yaşlı nüfus oranı çok yüksektir."
    },
    "Sirnak": {
      name: "Şırnak",
      region: "Güneydoğu Anadolu Bölgesi",
      desc: "Cudi Dağı buradadır. En önemli coğrafi özelliği, zengin Asfaltit (katı petrol) yataklarına sahip olması ve Silopi Termik Santrali'ni beslemesidir.",
      kpssNote: "Irak'a açılan en işlek sınır kapımız olan Habur Sınır Kapısı buradadır."
    },
    "Sivas": {
      name: "Sivas",
      region: "İç Anadolu Bölgesi",
      desc: "Yukarı Kızılırmak bölümündedir. İç Anadolu'nun en dağlık, en soğuk ve en geniş yüzölçümlü ilidir.",
      kpssNote: "Divriği ilçesinde çok zengin Demir yatakları vardır. Kangal köpeği ve balıklı kaplıcası ünlüdür."
    },
    "Tekirdag": {
      name: "Tekirdağ",
      region: "Marmara Bölgesi",
      desc: "Ergene Bölümü'ndedir. Ayçiçeği ve kanola üretiminde Türkiye'de zirveye oynar.",
      kpssNote: "Asyaport, Türkiye'nin en büyük konteyner limanlarındandır. Tarıma dayalı sanayi gelişmiştir."
    },
    "Tokat": {
      name: "Tokat",
      region: "Karadeniz Bölgesi",
      desc: "Niksar, Erbaa ve Turhal ovaları çok önemli tektonik tarım alanlarıdır. Asma yaprağı ve tütün üretimi yaygındır.",
      kpssNote: "Ballıca Mağarası (karstik yapı) turizmde sorulur."
    },
    "Trabzon": {
      name: "Trabzon",
      region: "Karadeniz Bölgesi",
      desc: "Doğu Karadeniz Bölümünün en yoğun nüfuslu ilidir. Dağınık yerleşmenin en tipik örneğidir.",
      kpssNote: "Zigana Geçidi ile iç kesimlere bağlanır. Fındık üretimi önemlidir."
    },
    "Tunceli": {
      name: "Tunceli",
      region: "Doğu Anadolu Bölgesi",
      desc: "Munzur Vadisi Milli Parkı buradadır. Türkiye'nin nüfus miktarı ve nüfus yoğunluğu en düşük olan illeri arasındadır.",
      kpssNote: "Dağlık, engebeli ve el değmemiş bir doğaya sahiptir. Ovacık ovası lokal tarım alanıdır."
    },
    "Usak": {
      name: "Uşak",
      region: "Ege Bölgesi",
      desc: "Türkiye'nin ilk şeker fabrikası (Nuri Şeker) buradadır. Battaniye, yünlü tekstil ve tekstil geri dönüşüm sanayisi gelişmiştir.",
      kpssNote: "Ulubey Kanyonu dünyanın en uzun ikinci kanyonudur."
    },
    "Van": {
      name: "Van",
      region: "Doğu Anadolu Bölgesi",
      desc: "Türkiye'nin en büyük gölü olan Van Gölü buradadır (Karma oluşumlu: Tektonik + Volkanik set). Suyu sodalıdır, sadece İnci Kefali yaşar.",
      kpssNote: "Akdamar Kilisesi inanç turizminde sorulur. Van kedisi tescillidir. Türkiye'nin en büyük güneş enerjisi potansiyeline sahip illerindendir."
    },
    "Yalova": {
      name: "Yalova",
      region: "Marmara Bölgesi",
      desc: "Türkiye'nin yüzölçümü en küçük olan ilidir. Seracılık, süs bitkileri yetiştiriciliği ve termal kaplıca turizmi çok gelişmiştir.",
      kpssNote: ""
    },
    "Yozgat": {
      name: "Yozgat",
      region: "İç Anadolu Bölgesi",
      desc: "Türkiye'nin ilk milli parkı olan Yozgat Çamlığı Milli Parkı buradadır. Bozok Platosu üzerindedir.",
      kpssNote: "Yeşil mercimek ve nohut üretimi yaygındır."
    },
    "Zinguldak": {
      name: "Zonguldak",
      region: "Karadeniz Bölgesi",
      desc: "Türkiye'de Taşkömürü yataklarının tamamına yakını buradadır. Taşkömürü ile çalışan tek termik santralimiz olan Çatalağzı Termik Santrali buradadır.",
      kpssNote: "Demircilik ve ağır sanayi hakimdir."
    },
    "Çanakkale": {
      name: "Çanakkale",
      region: "Marmara Bölgesi",
      desc: "Boğaz çevresi Ria kıyı tipidir. Biga Yarımadası dağlık ve ana ulaşım hatlarına sapa kaldığı için seyrek nüfusludur.",
      kpssNote: "Kaz Dağları önemli endemik alanlardandır. Çanakkale Boğazı köprüsü jeopolitik önemini artırmıştır."
    },
    "Çankiri": {
      name: "Çankırı",
      region: "İç Anadolu Bölgesi",
      desc: "Çok zengin Kaya Tuzu mağaraları ve yatakları bulunur. Milli Mücadele dönemindeki \"İstiklal Yolu\" güzergahındadır.",
      kpssNote: "Ilgaz Dağları kış turizmine uygundur."
    },
    "Çorum": {
      name: "Çorum",
      region: "Karadeniz Bölgesi",
      desc: "İç kesim Karadeniz karakterindedir. Nohut ve leblebi üretiminde öncüdür.",
      kpssNote: "Hitit başkenti Hattuşaş ve Alacahöyük arkeolojik turizm sorularında gelir."
    }
  },

  // KPSS coğrafya quiz soruları
  quiz: [
    {
      id: 1,
      question: "Haritada gösterilen Ergene Havzası'nda yer şekillerinin sade olmasına rağmen nüfusun seyrek olmasının temel sebebi aşağıdakilerden hangisidir?",
      options: [
        "Topraklarının verimsiz olması",
        "İklimin karasallaşması ve kış kuraklığı",
        "Su kaynaklarının yetersiz olması",
        "Ulaşım yollarının dışında kalması"
      ],
      answer: 1,
      regionId: "marmara",
      explanation: "Ergene Havzası yer şekilleri sade (düz) olmasına rağmen, deniz etkisinden uzak kaldığı için karasal iklim hakimdir. Kışlar soğuk, yazlar kurak geçer. Bu olumsuz iklim koşulları nüfusun seyrek olmasına yol açar."
    },
    {
      id: 2,
      question: "Aşağıdakilerden hangisi Ege Bölgesi'nde dağların kıyıya paralel uzandığı, bu nedenle bölgenin en çok yağış alan ama en engebeli ve seyrek nüfuslu olan yeridir?",
      options: [
        "Bozdağlar Yöresi",
        "Menteşe Yöresi",
        "Edremit Körfezi",
        "Madra Dağı Çevresi"
      ],
      answer: 1,
      regionId: "ege",
      explanation: "Ege Bölgesi'nde genel olarak dağlar kıyıya dik uzanırken, Muğla çevresindeki Menteşe Yöresinde dağlar kıyıya paralel uzanır. Bu durum nemli havanın yamaç boyunca yükselerek bol yağış bırakmasına (orografik) sebep olur, ancak engebe nedeniyle nüfus seyrektir."
    },
    {
      id: 3,
      question: "Akdeniz Bölgesi'nde geniş yer kaplayan, kalker (kireçtaşı) üzerinde gelişen ve demir oksit fazlalığı nedeniyle kırmızı renkli olan zonal toprak tipi aşağıdakilerden hangisidir?",
      options: [
        "Podzol Topraklar",
        "Vertisol Topraklar",
        "Terra Rossa",
        "Çernozyom"
      ],
      answer: 2,
      regionId: "akdeniz",
      explanation: "Terra Rossa toprakları Akdeniz iklim bölgesinde, kalkerli araziler üzerinde oluşur. İçindeki demirin oksitlenmesi sebebiyle kırmızı renktedir. Kireçti bir yapıya sahiptir."
    },
    {
      id: 4,
      question: "İç Anadolu Bölgesi'nde rüzgar erozyonunun ve nadas tarımının en fazla görülmesinin temel ortak nedeni aşağıdakilerden hangisidir?",
      options: [
        "Bitki örtüsünün cılız ve yağışın yetersiz olması",
        "Yüzey şekillerinin çok düz olması",
        "Toprakta kireç ve tuz oranının yüksek olması",
        "Bölgede volkanik dağların bulunması"
      ],
      answer: 0,
      regionId: "icanadolu",
      explanation: "Yağış yetersizliği toprağın nemini kaybetmesine ve çiftçilerin nadas yöntemine başvurmasına neden olur. Aynı zamanda bitki örtüsünün bozkır (cılız) olması toprağın rüzgara karşı korumasız kalmasına ve erozyonun artmasına yol açar."
    },
    {
      id: 5,
      question: "Batı Karadeniz'in yüksek ve nemli kesimlerinde, iğne yapraklı ormanlar altında yıkanma sonucu oluşan, kül rengindeki mineralce fakir toprak tipi aşağıdakilerden hangisidir?",
      options: [
        "Laterit",
        "Podzol",
        "Çernozyom",
        "Vertisol"
      ],
      answer: 1,
      regionId: "karadeniz",
      explanation: "Podzol topraklar, soğuk ve nemli bölgelerde iğne yapraklı orman örtüsü altında gelişir. Aşırı yıkanma nedeniyle mineral yönünden fakirleşmiş ve kül rengini almıştır. Türkiye'de en belirgin görüldüğü yer Batı Karadeniz dağlarıdır."
    },
    {
      id: 6,
      question: "Erzurum-Kars-Ardahan platolarında gür çayır örtüsü altında gelişen, dünyanın en verimli zonal toprağı olan ancak iklim şartları nedeniyle tarım yerine büyükbaş hayvancılıkta değerlendirilen toprak tipi hangisidir?",
      options: [
        "Terra Rossa",
        "Alüvyal",
        "Kahverengi Orman",
        "Çernozyom (Kara Toprak)"
      ],
      answer: 3,
      regionId: "doguanadolu",
      explanation: "Çernozyom (kara topraklar), yarı nemli karasal iklimde gür otlaklar/çayırlar altında gelişir. Humus yönünden son derece zengin ve çok verimlidir. Erzurum-Kars-Ardahan çevresinde geniş yer kaplar."
    },
    {
      id: 7,
      question: "Güneydoğu Anadolu Bölgesi'nde hiçbir doğal gölün bulunmamasının temel nedenleri arasında aşağıdakilerden hangileri yer alır?",
      options: [
        "Ortalama yükseltinin fazla olması ve kışların sert geçmesi",
        "Şiddetli yaz buharlaşması ve yer şekillerinin çanaklaşmaya uygun olmaması",
        "Akarsu ağının çok zayıf olması",
        "Toprak yapısının kireçli ve geçirimsiz olması"
      ],
      answer: 1,
      regionId: "guneydoguanadolu",
      explanation: "Güneydoğu Anadolu Bölgesi'nde doğal göl bulunmamasının nedenleri; yaz sıcaklıklarının aşırı yüksek olması sebebiyle gerçekleşen şiddetli buharlaşma ve yer şekillerinin düz olup su toplanacak çöküntü havzalarının (çanakların) bulunmamasıdir."
    },
    {
      id: 8,
      question: "Türkiye'de dağların kalkan biçiminde oluştuğu tek volkan dağı olan ve bazaltik lavların çok akışkan olması nedeniyle yayvan bir şekilde oluşan dağ aşağıdakilerden hangisidir?",
      options: [
        "Erciyes Dağı",
        "Ağrı Dağı",
        "Karacadağ (Güneydoğu Anadolu)",
        "Nemrut Dağı"
      ],
      answer: 2,
      regionId: "guneydoguanadolu",
      explanation: "Güneydoğu Anadolu Bölgesi'ndeki Karacadağ, lavlarının çok akışkan (bazaltik) olması nedeniyle dik bir koni oluşturamamış, çevreye yayılmış ve kalkan biçimli yayvan bir volkan dağı haline gelmiştir."
    },
    {
      id: 9,
      question: "Karadeniz kıyısında yer alan Sinop Limanı'nın Türkiye'nin tek doğal limanı olmasına rağmen yeterince gelişememesinin sebebi aşağıdakilerden hangisidir?",
      options: [
        "Limanın fırtınalara açık olması",
        "Hinterlandının (art bölgesinin) dağlar nedeniyle dar olması",
        "Sanayi faaliyetlerinin limandan uzak olması",
        "Demiryolu bağlantısının bulunmaması"
      ],
      answer: 1,
      regionId: "karadeniz",
      explanation: "Sinop Limanı doğal olmasına rağmen Küre dağlarının gerisinde sapa kaldığı (hinterlandı dar olduğu) için gelişememiş, yerini Samsun almıştır."
    },
    {
      id: 10,
      question: "Akdeniz Bölgesi'nde yer alan Teke ve Taşeli platolarında nüfusun çok seyrek olmasının ve tarım yerine kıl keçisi yetiştiriciliğinin yaygın olmasının temel sebebi nedir?",
      options: [
        "İklimin soğuk ve kar yağışlı olması",
        "Arazinin karstik yapısı nedeniyle suların yer altına sızması ve verimsizlik",
        "Sanayi kuruluşlarının bu bölgelerde kurulmuş olması",
        "Yaz mevsiminde aşırı heyelanların görülmesi"
      ],
      answer: 1,
      regionId: "akdeniz",
      explanation: "Teke ve Taşeli platoları karstik (kireçtaşı) yapıdadır. Yağan yağmurlar çatlaklardan hemen yer altına sızar, bu yüzden yüzey suyu çok azdır. Toprak verimsizdir ve tarım zordur. Bu nedenle nüfus seyrek olup temel geçim kıl keçisi yetiştiriciliğidir."
    }
  ]
};
