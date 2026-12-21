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

  kart.append(baslik, yazar);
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