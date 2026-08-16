extraScript('https://unpkg.com/leaflet@1.7.1/dist/leaflet.js').then(() => {
    /*
    var map = L.map('map').setView([45, 2], 1);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }).addTo(map);
    */

    document.getElementById('map').innerHTML = `<div class="alert alert-warning text-center">In progress</div>`;

    //L.marker([55.751244, 37.618423]).addTo(map).bindPopup('RUS');
});

extraScript('https://www.paypalobjects.com/donate/sdk/donate-sdk.js').then(() => {
    PayPal.Donation.Button({
        env:'production',
        hosted_button_id:'4Z7E7RP5MRPSW',
        image: {
        src:'https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif',
        alt:'Donate with PayPal button',
        title:'PayPal - The safer, easier way to pay online!',
        }
    }).render('#donate-button');
});
