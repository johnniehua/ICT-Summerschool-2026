const karte = L.map('karte').setView([60.1699, 24.9384], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(karte);


L.marker([60.1462725351858, 24.993698311110016])
    .addTo(karte)
    .bindPopup("<b>Suomenlinna</b><br>Festungs Insel");

L.marker([60.1738647062766, 24.938906150651484])
    .addTo(karte)
    .bindPopup("<b>Zentralbibliothek Oodi</b><br>Moderne Bibliothek");

L.marker([60.17051082035319, 24.951181931613778])
    .addTo(karte)
    .bindPopup("<b>Finnische Nationalbibliothek</b><br>Schöne kleine Bibliotkek");

L.marker([60.170446779373556, 24.952780528091235])
    .addTo(karte)
    .bindPopup("<b>Helsinki Dom</b><br>Dom von Helsinki");

L.marker([60.16849553379554, 24.960530099082327])
    .addTo(karte)
    .bindPopup("<b>Uspenski-Kathedrale</b><br>Kirsche");

L.marker([60.16623306179743, 24.953613231613467])
    .addTo(karte)
    .bindPopup("<b>Alte Markthalle</b><br>Halle mit vielen Ständen");

L.marker([60.16772217326914, 24.954192588732507])
    .addTo(karte)
    .bindPopup("<b>Helsinki Markt</b><br>Markt mit vielen Ständen");

L.marker([60.16849553379554, 24.960530099082327])
    .addTo(karte)
    .bindPopup("<b>Uspenski-Kathedrale</b><br>Kirsche");

    L.marker([    60.21151100878863, 24.990005773932044])
    .addTo(karte)
    .bindPopup("<b>Lammassaari</b><br>Naturschutzgebiet");

