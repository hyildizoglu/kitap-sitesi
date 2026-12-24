const alintiFormu = document.querySelector(".alinti-formu");
const alintiYazi = document.querySelector("#alinti-yazi");
const alintiKitap = document.querySelector("#alinti-kitap");
const alintiSayfa = document.querySelector("#alinti-sayfa");
const alintiMesaj = document.querySelector(".alinti-mesaj");
const alintiListesi = document.querySelector(".alinti-listesi");
const kitapOnerileri = document.querySelector("#kitap-onerileri");

// Kayıtlı alıntıları ve okuduğum kitapları tarayıcıdan oku
const alintilar = JSON.parse(localStorage.getItem("alintilar")) || [];
const kitaplar = JSON.parse(localStorage.getItem("kitaplar")) || [];

// Okuduğum kitapları, kitap kutusunda öneri olarak göster
kitaplar.forEach(function (kitap) {
  const secenek = document.createElement("option");
  secenek.value = kitap.ad;
  kitapOnerileri.append(secenek);
});
// Alıntı listesini tarayıcıya kaydeder
function alintilariKaydet() {
  localStorage.setItem("alintilar", JSON.stringify(alintilar));
}

// Bir alıntı için kart yapar
function alintiKartiOlustur(alinti) {
  const kart = document.createElement("article");
  kart.classList.add("alinti-kart");

  const yazi = document.createElement("blockquote");
  yazi.textContent = "“" + alinti.yazi + "”";

  const kaynak = document.createElement("p");
  kaynak.textContent = "— " + alinti.kitap;

  if (alinti.sayfa !== "") {
    kaynak.textContent += ", sayfa " + alinti.sayfa;
  }

  const silDugme = document.createElement("button");
  silDugme.textContent = "Sil";
  silDugme.addEventListener("click", function () {
    if (confirm("Bu alıntı silinsin mi?")) {
      alintilar.splice(alintilar.indexOf(alinti), 1);
      alintilariKaydet();
      alintilariGoster();
    }
  });

  const dugmeler = document.createElement("div");
  dugmeler.classList.add("kart-dugmeleri");
  dugmeler.append(silDugme);

  kart.append(yazi, kaynak, dugmeler);
  return kart;
}
// Listeyi temizleyip bütün alıntıları yeniden gösterir
function alintilariGoster() {
  alintiListesi.textContent = "";

  if (alintilar.length === 0) {
    alintiListesi.textContent = "Henüz alıntı eklemedin.";
  }

  alintilar.forEach(function (alinti) {
    alintiListesi.append(alintiKartiOlustur(alinti));
  });
}

// Alan çok kısaysa altına hata yazar, sorun yoksa true verir
function alanKontrol(alan, enAz, hataMesaji) {
  const hataYazisi = alan.nextElementSibling;

  if (alan.value.trim().length < enAz) {
    hataYazisi.textContent = hataMesaji;
    return false;
  }

  hataYazisi.textContent = "";
  return true;
}

alintiFormu.addEventListener("submit", function (olay) {
  olay.preventDefault();
  alintiMesaj.textContent = "";

  const yaziTamam = alanKontrol(alintiYazi, 5, "Alıntı en az 5 harf olmalı.");
  const kitapTamam = alanKontrol(alintiKitap, 1, "Kitabın adını yaz.");

  if (!yaziTamam || !kitapTamam) {
    return;
  }

  // unshift, yeni alıntıyı listenin en başına koyar
  alintilar.unshift({
    yazi: alintiYazi.value.trim(),
    kitap: alintiKitap.value.trim(),
    sayfa: alintiSayfa.value
  });

  alintilariKaydet();
  alintilariGoster();
  alintiFormu.reset();
  alintiMesaj.textContent = "Alıntı kaydedildi ✓";
});

alintilariGoster();