const aramaFormu = document.querySelector(".arama-formu");
const aramaKutusu = document.querySelector("#kitap-adi");
const mesaj = document.querySelector(".asistan-mesaj");
const sonuclar = document.querySelector(".sonuclar");

// İnternetten kitap arar, bulduğu kitapları dizi olarak verir
async function kitapAra(ad) {
  const adres = "https://openlibrary.org/search.json?limit=4&fields=title,author_name,first_publish_year,cover_i&q=" + encodeURIComponent(ad);
  const cevap = await fetch(adres);

  if (!cevap.ok) {
    throw new Error("Sunucu cevap vermedi");
  }

  const veri = await cevap.json();
  return veri.docs;
}

//Arama yaptıgında buldugu kitap icin kucuk kart olusturur ve bunu geri döndürür
function sonucKartiOlustur(sonuc) {
  const kart = document.createElement("article");
  kart.classList.add("sonuc-kart");

  if (sonuc.cover_i) {
    const resim = document.createElement("img");
    resim.src = "https://covers.openlibrary.org/b/id/" + sonuc.cover_i + "-M.jpg";
    resim.alt = sonuc.title + " kitabının kapağı";
    kart.append(resim);
  }

  const baslik = document.createElement("h3");
  baslik.textContent = sonuc.title;

  const yazar = document.createElement("p");
  yazar.textContent = sonuc.author_name ? sonuc.author_name[0] : "Yazar bilinmiyor";

  const secDugme = document.createElement("button");
  secDugme.textContent = "Seç";
  secDugme.classList.add("dugme");
  secDugme.addEventListener("click", function () {
    kitapSec(sonuc);
  });

  kart.append(baslik, yazar, secDugme);
  return kart;
}

// Ara düğmesine basınca arama yapar ve sonuçları gösterir
aramaFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault();
  sonuclar.textContent = "";
  mesaj.textContent = "Aranıyor...";

  try {
    const bulunanlar = await kitapAra(aramaKutusu.value);

    if (bulunanlar.length === 0) {
      mesaj.textContent = "Bu isimde bir kitap bulamadım.";
      return;
    }

    mesaj.textContent = "Bunlardan hangisi?";
    bulunanlar.forEach(function (sonuc) {
      sonuclar.append(sonucKartiOlustur(sonuc));
    });
  } catch (hata) {
    mesaj.textContent = "Bir sorun oluştu, internet bağlantını kontrol edip tekrar dene.";
  }
});
// ---------- Kitap seçme ve kaydetme ----------
const kitapFormu = document.querySelector(".kitap-formu");
const formAd = document.querySelector("#form-ad");
const formYazar = document.querySelector("#form-yazar");
const formYil = document.querySelector("#form-yil");
const formKonu = document.querySelector("#form-konu");
const formOzet = document.querySelector("#form-ozet");
let secilenKapak = "";

// Kitabın özetini Türkçe Vikipedi'den getirir
async function ozetGetir(ad) {
  const adres = "https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&exsentences=3&gsrsearch=" + encodeURIComponent(ad + " kitap");

  try {
    const cevap = await fetch(adres);
    const veri = await cevap.json();
    const sayfalar = Object.values(veri.query.pages);
    return sayfalar[0].extract;
  } catch (hata) {
    return "";
  }
}
// Özette geçen türleri bulup konu olarak verir
const turler = ["Roman", "Polisiye", "Bilim kurgu", "Fantastik", "Distopik", "Psikolojik", "Macera", "Şiir", "Öykü", "Masal", "Felsefe", "Biyografi", "Aşk"];
// Özette geçen türleri bulup aralarına virgül koyarak verir
function konuBul(ozet) {
  const kucukOzet = ozet.toLocaleLowerCase("tr");

  const bulunanTurler = turler.filter(function (tur) {
    return kucukOzet.includes(tur.toLocaleLowerCase("tr"));
  });

  return bulunanTurler.join(", ");
}
// Kapak resmini indirip yazıya çevirir, böylece tarayıcıda saklanabilir
async function kapakIndir(adres) {
  try {
    const cevap = await fetch(adres);
        if (!cevap.ok) {
      return adres;
    }
    const resim = await cevap.blob();

    return await new Promise(function (tamam) {
      const okuyucu = new FileReader();
      okuyucu.addEventListener("load", function () {
        tamam(okuyucu.result);
      });
      okuyucu.readAsDataURL(resim);
    });
  } catch (hata) {
    return adres;
  }
}

// Seçilen kitabın bilgilerini forma doldurur
async function kitapSec(sonuc) {
  sonuclar.textContent = "";
  mesaj.textContent = "Kitap bilgileri getiriliyor...";

  const ozet = await ozetGetir(sonuc.title);
  secilenKapak = "";

  if (sonuc.cover_i) {
    secilenKapak = await kapakIndir("https://covers.openlibrary.org/b/id/" + sonuc.cover_i + "-M.jpg");
  }

  formAd.value = sonuc.title;
  formYazar.value = sonuc.author_name ? sonuc.author_name[0] : "";
  formYil.value = sonuc.first_publish_year || "";
  formKonu.value = konuBul(ozet);
  formOzet.value = ozet;

  mesaj.textContent = "Bilgileri kontrol et, yanlış varsa düzelt.";
  kitapFormu.classList.remove("gizli");
}
// Alan çok kısaysa yanına hata yazar, sorun yoksa true verir
function alanKontrol(alan, enAz, hataMesaji) {
  const hataYazisi = alan.nextElementSibling;

  if (alan.value.trim().length < enAz) {
    hataYazisi.textContent = hataMesaji;
    return false;
  }

  hataYazisi.textContent = "";
  return true;
}

kitapFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();

  const adTamam = alanKontrol(formAd, 1, "Kitabın adını yaz.");
  const yazarTamam = alanKontrol(formYazar, 1, "Yazarın adını yaz.");
  const yilTamam = alanKontrol(formYil, 1, "Yılı rakamla yaz.");
  const konuTamam = alanKontrol(formKonu, 1, "Kitabın konusunu yaz.");
  const ozetTamam = alanKontrol(formOzet, 10, "Özet en az 10 harf olmalı.");

  if (!adTamam || !yazarTamam || !yilTamam || !konuTamam || !ozetTamam) {
    return;
  }

  kitapEkle({
    ad: formAd.value.trim(),
    yazar: formYazar.value.trim(),
    yil: formYil.value,
    konu: formKonu.value.trim(),
    ozet: formOzet.value.trim(),
    kapak: secilenKapak
  });

  kitapFormu.classList.add("gizli");
  mesaj.textContent = formAd.value + " okuduklarına eklendi ✓";
});


// Keşfet sayfasından gelindiyse kitabı kendiliğinden ara
const gelenKitap = new URLSearchParams(location.search).get("ara");

if (gelenKitap) {
  aramaKutusu.value = gelenKitap;
  aramaFormu.requestSubmit();
}