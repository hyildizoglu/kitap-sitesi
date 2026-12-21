const kitapListesi = document.querySelector(".kitap-listesi");
// deneme amaçlı ornek veri ekledim 
const kitaplar = [
  {
    ad: "Suç ve Ceza",
    yazar: "Fyodor Dostoyevski",
    yil: 1866,
    konu: "Roman, psikoloji",
    ozet: "Yoksul öğrenci Raskolnikov bir cinayet işler. Roman, onun suçluluk duygusuyla verdiği mücadeleyi anlatır.",
    kapak: "https://covers.openlibrary.org/b/id/10736127-M.jpg"
  }
];

function kartOlustur(kitap) {
  const kart = document.createElement("article");
  kart.classList.add("kitap-kart");

  const resim = document.createElement("img");
  resim.src = kitap.kapak;
  resim.alt = kitap.ad + " kitabının kapağı";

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

  kart.append(resim, bilgi);
  return kart;
}

kitaplar.forEach(function (kitap) {
  kitapListesi.append(kartOlustur(kitap));
});