const kayitFormu = document.querySelector(".kayit-formu");
const girisFormu = document.querySelector(".giris-formu");
const hosGeldin = document.querySelector(".hos-geldin");

// Kayıtlı üyeleri tarayıcıdan oku
const uyeler = JSON.parse(localStorage.getItem("uyeler")) || [];

// Kutunun altına hata yazar, hata yoksa true verir
function hataYaz(alan, mesaj) {
  alan.nextElementSibling.textContent = mesaj;
  return mesaj === "";
}

// Kullanıcı adına göre üyeyi bulur, büyük küçük harf fark etmez
function uyeBul(kullaniciAdi) {
  return uyeler.find(function (uye) {
    return uye.kullaniciAdi.toLowerCase() === kullaniciAdi.toLowerCase();
  });
}

// Şifreyi olduğu gibi saklamamak için karışık bir yazıya çevirir (SHA-256)
async function sifreyiKaristir(kullaniciAdi, sifre) {
  const yazi = kullaniciAdi.toLowerCase() + ":" + sifre;
  const veri = new TextEncoder().encode(yazi);
  const sonuc = await crypto.subtle.digest("SHA-256", veri);

  return Array.from(new Uint8Array(sonuc)).join("-");
}

// // yeni üye kaydı ve form doğrulama yapılır
if (kayitFormu) {
  const eposta = document.querySelector("#kayit-eposta");
  const ad = document.querySelector("#kayit-ad");
  const sifre = document.querySelector("#kayit-sifre");
  const sifreTekrar = document.querySelector("#kayit-sifre-tekrar");
  const mesaj = document.querySelector(".uyelik-mesaj");

  kayitFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    mesaj.textContent = "";

    const kullaniciAdi = ad.value.trim();
    const karisikSifre = await sifreyiKaristir(kullaniciAdi, sifre.value);

    let epostaHata = "";
    let adHata = "";
    let sifreHata = "";
    let tekrarHata = "";

    if (!eposta.checkValidity()) {
      epostaHata = "Geçerli bir e-posta yaz.";
    }

    if (kullaniciAdi.length < 3) {
      adHata = "Kullanıcı adı en az 3 harf olmalı.";
    } else if (uyeBul(kullaniciAdi)) {
      adHata = "Bu kullanıcı adı alınmış.";
    }

    if (sifre.value.length < 6) {
      sifreHata = "Şifre en az 6 karakter olmalı.";
    }

    if (sifreTekrar.value !== sifre.value) {
      tekrarHata = "Şifreler aynı değil.";
    }

    const epostaTamam = hataYaz(eposta, epostaHata);
    const adTamam = hataYaz(ad, adHata);
    const sifreTamam = hataYaz(sifre, sifreHata);
    const tekrarTamam = hataYaz(sifreTekrar, tekrarHata);

    if (!epostaTamam || !adTamam || !sifreTamam || !tekrarTamam) {
      return;
    }

    uyeler.push({
      eposta: eposta.value,
      kullaniciAdi: kullaniciAdi,
      sifre: karisikSifre
    });

    localStorage.setItem("uyeler", JSON.stringify(uyeler));
    kayitFormu.reset();
    mesaj.textContent = "Kayıt tamam ✓ Şimdi giriş yapabilirsin.";
  });
}

// Giriş formunu kontrol et, doğruysa içeri al
if (girisFormu) {
  const ad = document.querySelector("#giris-ad");
  const sifre = document.querySelector("#giris-sifre");

  girisFormu.addEventListener("submit", async function (olay) {
    olay.preventDefault();

    const uye = uyeBul(ad.value.trim());
    const karisikSifre = await sifreyiKaristir(ad.value.trim(), sifre.value);

    if (!uye || uye.sifre !== karisikSifre) {
      hataYaz(sifre, "Kullanıcı adı veya şifre yanlış.");
      return;
    }

    localStorage.setItem("girisYapan", uye.kullaniciAdi);
    window.location.href = "index.html";
  });
}

// Ana sayfa: giriş yapıldıysa düğmeler yerine karşılama yazısı olsun
if (hosGeldin) {
  const girisYapan = localStorage.getItem("girisYapan");
  const girisDugmeleri = document.querySelector(".giris-dugmeleri");
  const cikisDugme = document.querySelector(".cikis-dugme");

  if (girisYapan) {
    hosGeldin.textContent = "Hoş geldin, " + girisYapan + "!";
    girisDugmeleri.classList.add("gizli");
    cikisDugme.classList.remove("gizli");
  }

  cikisDugme.addEventListener("click", function () {
    localStorage.removeItem("girisYapan");
    window.location.reload();
  });
}