const turDugmeleri = document.querySelector(".tur-dugmeleri");
const kesfetMesaj = document.querySelector(".kesfet-mesaj");
const kesfetListesi = document.querySelector(".kesfet-listesi");

const dahaDugme = document.querySelector(".daha-fazla button");

let secilenTur = null; // en son basılan tür
let sayfa = 1;         // kaçıncı sayfadayız
let sonIstek = 0;      // en son yapılan isteğin numarası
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
async function turdenKitapGetir(kod, sayfa) {
  const adres = "https://openlibrary.org/search.json?limit=12&page=" + sayfa
    + "&lang=tr&fields=key,title,author_name,first_publish_year,cover_i,editions&q="
    + encodeURIComponent("subject:" + kod + " language:tur");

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

// Seçili türün sıradaki kitaplarını getirip listenin sonuna ekler
async function kitaplariGetir() {
  sonIstek++;
  const istekNo = sonIstek;

  dahaDugme.disabled = true;
  dahaDugme.textContent = "Getiriliyor...";

  try {
    const kitaplar = await turdenKitapGetir(secilenTur.kod, sayfa);

    // Beklerken başka türe basıldıysa bu sonucu gösterme
    if (istekNo !== sonIstek) {
      return;
    }

    kitaplar.forEach(function (kitap) {
      kesfetListesi.append(kesfetKartiOlustur(kitap));
    });

    kesfetMesaj.textContent = secilenTur.ad + " türünden öneriler:";
    dahaDugme.textContent = "Daha fazla göster";
    dahaDugme.classList.toggle("gizli", kitaplar.length < 12); // kitap bittiyse düğmeyi gizle
    sayfa++;
  } catch (hata) {
    if (istekNo !== sonIstek) {
      return;
    }

    kesfetMesaj.textContent = "Bir sorun oluştu, internet bağlantını kontrol edip tekrar dene.";
    dahaDugme.textContent = "Tekrar dene";
    dahaDugme.classList.remove("gizli");
  }

  dahaDugme.disabled = false;
}

// Türe basınca listeyi temizler ve yeni türün kitaplarını getirir
function turuGoster(tur, basilanDugme) {
  // Önce eski seçimi kaldır, sonra basılan düğmeyi işaretler
  document.querySelectorAll(".tur-dugmeleri button").forEach(function (dugme) {
    dugme.classList.remove("secili");
  });
  basilanDugme.classList.add("secili");

  secilenTur = tur;
  sayfa = 1;
  kesfetListesi.textContent = "";
  kesfetMesaj.textContent = tur.ad + " kitapları getiriliyor...";
  dahaDugme.classList.add("gizli");
  kitaplariGetir();
}

dahaDugme.addEventListener("click", kitaplariGetir);

// Her kitap türü için bir düğme  yap
kitapTurleri.forEach(function (tur) {
  const dugme = document.createElement("button");
  dugme.textContent = tur.ad;
  dugme.addEventListener("click", function () {
    turuGoster(tur, dugme);
  });
  turDugmeleri.append(dugme);
});