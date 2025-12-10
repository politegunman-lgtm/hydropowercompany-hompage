// defaultContent.json simulation
const defaultContent = {
    heroTitle: "Powering the Southwest,<br>Sustaining the Future.",
    heroDesc: "Join us in building the River Menchum Hydroelectric Dam in Mamfe. A beacon of clean energy for Cameroon.",
    statMw: "450 MW",
    statHomes: "200,000+",
    statCo2: "0%",
    projTitle: "Harnessing the River Menchum",
    projDesc: "HydroMamfe is dedicated to solving the energy crisis in the Southwest Region. Our state-of-the-art facility will utilize the natural flow of the River Menchum to generate clean, reliable electricity."
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Content (Simulated Database Fetch)
    loadContent();

    // 2. Initialize Interactive Map
    initMap();
});

function loadContent() {
    // Check if we have custom content in LocalStorage (Admin updates)
    const storedData = localStorage.getItem('hydroMamfeData');
    const content = storedData ? JSON.parse(storedData) : defaultContent;

    // Populate HTML elements based on data-key attributes
    document.querySelectorAll('.editable').forEach(el => {
        const key = el.getAttribute('data-key');
        if (content[key]) {
            el.innerHTML = content[key];
        }
    });
    
    // Also update stats and other specific IDs
    Object.keys(content).forEach(key => {
        const el = document.getElementById(key.replace(/([A-Z])/g, '-$1').toLowerCase()); // converts camelCase to ID (approx)
        // OR simply direct ID mapping for specific elements:
        const directEl = document.querySelector(`[data-key="${key}"]`);
        if(directEl) directEl.innerHTML = content[key];
    });
}

function initMap() {
    // Coordinates for Mamfe, Cameroon (Approx: 5.7516° N, 9.3197° E)
    const mamfeCoords = [5.7516, 9.3197];
    
    // Initialize Leaflet Map
    const map = L.map('map').setView([5.8, 9.3], 10); // slightly zoomed out view

    // Add OpenStreetMap Tile Layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Custom Icon
    const hydroIcon = L.icon({
        iconUrl: 'https://cdn-icons-png.flaticon.com/512/427/427735.png', // Water drop icon
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });

    // Add Marker for Project Site
    const marker = L.marker(mamfeCoords, {icon: hydroIcon}).addTo(map);

    marker.bindPopup(`
        <b>HydroMamfe Project Site</b><br>
        River Menchum Basin<br>
        <i>Status: Planning Phase</i>
    `).openPopup();

    // Add Region Highlight (Circle)
    L.circle(mamfeCoords, {
        color: 'green',
        fillColor: '#2e8b57',
        fillOpacity: 0.2,
        radius: 5000 // 5km radius
    }).addTo(map);
}