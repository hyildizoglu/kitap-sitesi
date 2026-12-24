const kitapListesi = document.querySelector(".kitap-listesi");
const listeAra = document.querySelector("#liste-ara");
// Favoriler sayfasında mıyız? (true ya da false)
const favoriSayfasi = kitapListesi.classList.contains("sadece-favoriler");
// Kayıtlı kitapları tarayıcıdan oku, hiç yoksa boş liste kullan
const kitaplar = JSON.parse(localStorage.getItem("kitaplar")) || [];
// Kapak varsa resmini, yoksa "Kapak yok" yazısını kutucuk olarak döndürür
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

// listeyi tarayıcıya kaydet
function listeyiKaydet() {
  localStorage.setItem("kitaplar", JSON.stringify(kitaplar));
}

// favori ve sil butonlarını oluştur
function dugmeleriOlustur(kitap) {
  const favoriDugme = document.createElement("button");
  favoriDugme.textContent = kitap.favori ? "★ Favorimde" : "☆ Favorilere ekle";

  if (kitap.favori) {
    favoriDugme.classList.add("favori-secili");
  }

  favoriDugme.addEventListener("click", function () {
    kitap.favori = !kitap.favori;
    listeyiKaydet();
    kitaplariGoster();
  });

  const silDugme = document.createElement("button");
  silDugme.textContent = "Sil";

  silDugme.addEventListener("click", function () {
    if (confirm(kitap.ad + " silinsin mi?")) {
      kitaplar.splice(kitaplar.indexOf(kitap), 1);
      listeyiKaydet();
      kitaplariGoster();
    }
  });

  const kutu = document.createElement("div");
  kutu.classList.add("kart-dugmeleri");
   kutu.append(favoriDugme);

  // sil butonu sadece okuduklarım sayfasında görünsün
  if (!favoriSayfasi) {
    kutu.append(silDugme);
  }
  return kutu;
}
// kapak, bilgiler ve butonları kartta birleştir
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
  bilgi.append(baslik, yazar, yil, konu, ozet, dugmeleriOlustur(kitap));

  kart.append(kapakOlustur(kitap), bilgi);
  return kart;
}

// filtreye ve aramaya uyan kitapları listele
function kitaplariGoster() {
  const aranan = listeAra.value.trim().toLocaleLowerCase("tr");

  // favorilerde sadece yıldızlıları getir
  const sayfaKitaplari = kitaplar.filter(function (kitap) {
    return !favoriSayfasi || kitap.favori;
  });

  const uyanlar = sayfaKitaplari.filter(function (kitap) {
    const adVeYazar = (kitap.ad + " " + kitap.yazar).toLocaleLowerCase("tr");
    return adVeYazar.includes(aranan);
  });

  kitapListesi.textContent = "";

  if (sayfaKitaplari.length === 0) {
    kitapListesi.textContent = favoriSayfasi
      ? "Henüz favori kitabın yok. Okuduklarım sayfasından ekleyebilirsin."
      : "Henüz kitap eklemedin. Yukarıdan bir kitap ara.";
  } else if (uyanlar.length === 0) {
    kitapListesi.textContent = "Listende böyle bir kitap yok.";
  }

  uyanlar.forEach(function (kitap) {
    kitapListesi.append(kartOlustur(kitap));
  });
}

// Yeni kitabı ekle ve kaydet
function kitapEkle(kitap) {
  kitaplar.push(kitap);
  listeyiKaydet();
  kitaplariGoster();
}

// Aramaya yazdıkça listeyi güncelle
listeAra.addEventListener("input", kitaplariGoster);

kitaplariGoster();