const karte = L.map('karte').setView([60.1699, 24.9384], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(karte);


L.marker([60.16950531333422, 24.948167349361487])
    .addTo(karte)
    .bindPopup("<b>Seoul Good Kluuvi</b><br>All you can eat fried chicken");

L.marker([60.15810727750402, 24.949243035389898])
    .addTo(karte)
    .bindPopup("<b>Rams Roasters</b><br>Guter Kaffee!");

L.marker([60.17505032327732, 24.92914077209525])
    .addTo(karte)
    .bindPopup("<b>Layers Bakery</b><br>Bäkerei mit Croissants");

L.marker([60.17489045979243, 24.927918429766088])
    .addTo(karte)
    .bindPopup("<b>Rolling Cheese</b><br>Käse Laden");

L.marker([60.160601750415445, 24.941676680044274])
    .addTo(karte)
    .bindPopup("<b>Onigiri Musubi</b><br>Japanische Onigiri");

L.marker([60.19894991732724, 24.938020703615134])
    .addTo(karte)
    .bindPopup("<b>Hesburger</b><br>Burger Laden");
    
L.marker([60.17002640955682, 24.94551494372327])
    .addTo(karte)
    .bindPopup("<b>Friends & Burger</b><br>besserer Burger Laden");

