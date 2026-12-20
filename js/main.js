// Mobil menü
const menuDugme = document.querySelector(".menu-dugme");
const menuListe = document.querySelector(".menu-liste");

menuDugme.addEventListener("click", function () {
  menuListe.classList.toggle("acik");
});