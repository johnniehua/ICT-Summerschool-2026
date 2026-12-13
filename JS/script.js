function bildAendern(button, richtung) {

    const galerie = button.closest(".bild-galerie");
    const bilder = galerie.querySelectorAll(".galerie-bild");

    let aktuellesBild = galerie.querySelector(".galerie-bild.aktiv");

    let aktuellerIndex = Array.from(bilder).indexOf(aktuellesBild);

    let neuerIndex = aktuellerIndex + richtung;

    if (neuerIndex >= bilder.length) {
        neuerIndex = 0;
    }

    if (neuerIndex < 0) {
        neuerIndex = bilder.length - 1;
    }

    aktuellesBild.classList.remove("aktiv");
    bilder[neuerIndex].classList.add("aktiv");
}