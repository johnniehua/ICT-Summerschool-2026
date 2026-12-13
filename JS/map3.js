const karte = L.map('karte').setView([60.1699, 24.9384], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(karte);


L.marker([60.260345115236596, 24.85424206035401])
    .addTo(karte)
    .bindPopup("<b>Prisma und Citymarket</b><br>Sind direkt Nebeneinander");

L.marker([60.19831955852081, 24.93026650888203])
    .addTo(karte)
    .bindPopup("<b>Mall of Tripla</b><br>Großes Einkaufscentrum");

L.marker([60.17505032327732, 24.92914077209525])
    .addTo(karte)
    .bindPopup("<b>Layers Bakery</b><br>Bäkerei mit Croissants");

L.marker([60.168752835315466, 24.944410936762004])
    .addTo(karte)
    .bindPopup("<b>Normal</b><br>Drogeriemarkt");

