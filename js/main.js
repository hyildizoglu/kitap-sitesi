// telefonlarda liste ekranı geniş olamayacağı için açılıp kapanan bir  menü butonu ekledim 
const menuDugme = document.querySelector(".menu-dugme");
const menuListe = document.querySelector(".menu-liste");

menuDugme.addEventListener("click", function () {
  menuListe.classList.toggle("acik");
});

// Kullanıcının siteyi gece ve gunduz modda kullanması icin 2 tema ekledim.

const temaDugme = document.querySelector(".tema-dugme");

temaDugme.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    localStorage.setItem("tema", "karanlik");
    temaDugme.textContent = "☀️";
  } else {
    localStorage.setItem("tema", "acik");
    temaDugme.textContent = "🌙";
  }
});

//  Kayıtlı olarak hangisi acıksa kapandıgında site tekrar aclınca 
// o sekilde acılacak 
if (localStorage.getItem("tema") === "karanlik") {
  document.body.classList.add("karanlik");
  temaDugme.textContent = "☀️";
}