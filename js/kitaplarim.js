const kitapListesi = document.querySelector(".kitap-listesi");

// Kayıtlı kitapları tarayıcıdan oku, hiç yoksa boş liste kullan
const kitaplar = JSON.parse(localStorage.getItem("kitaplar")) || [];

function kapakOlustur(kitap) {
  if (kitap.kapak === "") {
    const kutu = document.createElement("div");
    kutu.classList.add("kapak-yok");
    kutu.textContent = "Kapak yok";
    return kutu;
  }

  const resim = document.createElement("img");
  resim.src = kitap.kapak;
  resim.alt = kitap.ad + " kitabının kapağı";
  return resim;
}

function kartOlustur(kitap) {
  const kart = document.createElement("article");
  kart.classList.add("kitap-kart");

  const baslik = document.createElement("h2");
  baslik.textContent = kitap.ad;

  const yazar = document.createElement("h3");
  yazar.textContent = kitap.yazar;

  const yil = document.createElement("p");
  yil.textContent = "Yazıldığı yıl: " + kitap.yil;

  const konu = document.createElement("p");
  konu.textContent = "Konu: " + kitap.konu;

  const ozet = document.createElement("p");
  ozet.textContent = "Özet: " + kitap.ozet;

  const bilgi = document.createElement("div");
  bilgi.append(baslik, yazar, yil, konu, ozet);

  kart.append(kapakOlustur(kitap), bilgi);
  return kart;
}

// Listeyi temizler ve bütün kitapları yeniden gösterir
function kitaplariGoster() {
  kitapListesi.textContent = "";

  if (kitaplar.length === 0) {
    kitapListesi.textContent = "Henüz kitap eklemedin. Yukarıdan bir kitap ara.";
  }

  kitaplar.forEach(function (kitap) {
    kitapListesi.append(kartOlustur(kitap));
  });
}

// Yeni kitabı listeye ekler ve tarayıcıya kaydeder
function kitapEkle(kitap) {
  kitaplar.push(kitap);
  localStorage.setItem("kitaplar", JSON.stringify(kitaplar));
  kitaplariGoster();
}

kitaplariGoster();