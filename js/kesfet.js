const turDugmeleri = document.querySelector(".tur-dugmeleri");
const kesfetMesaj = document.querySelector(".kesfet-mesaj");
const kesfetListesi = document.querySelector(".kesfet-listesi");

// Düğmede yazan ad ve sitenin anladığı İngilizce karşılığı
const kitapTurleri = [
  { ad: "Fantastik", kod: "fantasy" },
  { ad: "Polisiye", kod: "mystery" },
  { ad: "Bilim kurgu", kod: "science_fiction" },
  { ad: "Aşk", kod: "romance" },
  { ad: "Psikoloji", kod: "psychology" },
  { ad: "Felsefe", kod: "philosophy" },
  { ad: "Çocuk", kod: "children" }
];

// Seçilen türde Türkçeye çevrilmiş kitapları getirir
async function turdenKitapGetir(kod) {
  const adres = "https://openlibrary.org/search.json?limit=8&lang=tr&fields=key,title,author_name,first_publish_year,cover_i,editions&q=" + encodeURIComponent("subject:" + kod + " language:tur");
  const cevap = await fetch(adres);

  if (!cevap.ok) {
    throw new Error("Sunucu cevap vermedi");
  }

  const veri = await cevap.json();
  return veri.docs;
}

// Bulunan kitap için kart yapar
function kesfetKartiOlustur(kitap) {
  // Kitabın Türkçe baskısı varsa adını ve kapağını ondan al
  const baski = kitap.editions.docs[0] || kitap;
  const kapakNo = baski.cover_i || kitap.cover_i;
  const ad = baski.title.split(" — ")[0]; // çizgiden sonraki ek yazıyı at

  const kart = document.createElement("article");
  kart.classList.add("sonuc-kart");

  if (kapakNo) {
    const resim = document.createElement("img");
    resim.src = "https://covers.openlibrary.org/b/id/" + kapakNo + "-M.jpg";
    resim.alt = ad + " kitabının kapağı";
    kart.append(resim);
  }

  const baslik = document.createElement("h2");
  baslik.textContent = ad;

  const yazar = document.createElement("p");
  yazar.textContent = kitap.author_name ? kitap.author_name[0] : "Yazar bilinmiyor";

  const yil = document.createElement("p");
  yil.textContent = kitap.first_publish_year || "";

  // Okuduklarım sayfasına gider, kitabın adını da yanında götürür
  const okudum = document.createElement("a");
  okudum.textContent = "Bunu okudum";
  okudum.href = "kitaplarim.html?ara=" + encodeURIComponent(ad);
  okudum.classList.add("dugme");

  kart.append(baslik, yazar, yil, okudum);
  return kart;
}

// Türe basınca kitapları ekrana getirir
async function turuGoster(tur, basilanDugme) {
  // Önce eski seçimi kaldır, sonra basılan düğmeyi işaretle
  document.querySelectorAll(".tur-dugmeleri button").forEach(function (dugme) {
    dugme.classList.remove("secili");
  });
  basilanDugme.classList.add("secili");

  kesfetListesi.textContent = "";
  kesfetMesaj.textContent = tur.ad + " kitapları getiriliyor...";

  try {
    const kitaplar = await turdenKitapGetir(tur.kod);

    // Beklerken başka türe basıldıysa bu sonucu gösterme
    if (!basilanDugme.classList.contains("secili")) {
      return;
    }

    kesfetMesaj.textContent = tur.ad + " türünden öneriler:";
    kitaplar.forEach(function (kitap) {
      kesfetListesi.append(kesfetKartiOlustur(kitap));
    });
  } catch (hata) {
    kesfetMesaj.textContent = "Bir sorun oluştu, internet bağlantını kontrol edip tekrar dene.";
  }
}

// Her tür için bir düğme yap
kitapTurleri.forEach(function (tur) {
  const dugme = document.createElement("button");
  dugme.textContent = tur.ad;
  dugme.addEventListener("click", function () {
    turuGoster(tur, dugme);
  });
  turDugmeleri.append(dugme);
});