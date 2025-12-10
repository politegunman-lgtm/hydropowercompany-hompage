// Credentials
const USER = "admin";
const PASS = "hydro123";

// Default data (Must match script.js)
const defaultData = {
    heroTitle: "Powering the Southwest, <br>Sustaining the Future.",
    heroDesc: "Join us in building the River Menchum Hydroelectric Dam in Mamfe. A beacon of clean energy for Cameroon.",
    statMw: "450 MW",
    statHomes: "200,000+",
    statCo2: "0%",
    projTitle: "Harnessing the River Menchum",
    projDesc: "HydroMamfe is dedicated to solving the energy crisis in the Southwest Region. Our state-of-the-art facility will utilize the natural flow of the River Menchum to generate clean, reliable electricity."
};

function adminLogin() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;

    if(u === USER && p === PASS) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('dashboard').style.display = 'flex';
        loadAdminValues();
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

function logout() {
    location.reload();
}

function loadAdminValues() {
    const storedData = localStorage.getItem('hydroMamfeData');
    const data = storedData ? JSON.parse(storedData) : defaultData;

    // Populate inputs
    document.getElementById('in-heroTitle').value = data.heroTitle.replace(/<br>/g, ""); // Remove br for edit
    document.getElementById('in-heroDesc').value = data.heroDesc;
    document.getElementById('in-statMw').value = data.statMw;
    document.getElementById('in-statHomes').value = data.statHomes;
    document.getElementById('in-statCo2').value = data.statCo2;
    document.getElementById('in-projTitle').value = data.projTitle;
    document.getElementById('in-projDesc').value = data.projDesc;

    // Update timestamp
    const time = localStorage.getItem('hydroUpdateTime');
    if(time) document.getElementById('last-update').innerText = time;
}

function saveContent() {
    const newData = {
        heroTitle: document.getElementById('in-heroTitle').value,
        heroDesc: document.getElementById('in-heroDesc').value,
        statMw: document.getElementById('in-statMw').value,
        statHomes: document.getElementById('in-statHomes').value,
        statCo2: document.getElementById('in-statCo2').value,
        projTitle: document.getElementById('in-projTitle').value,
        projDesc: document.getElementById('in-projDesc').value
    };

    localStorage.setItem('hydroMamfeData', JSON.stringify(newData));
    
    // Save Timestamp
    const now = new Date().toLocaleString();
    localStorage.setItem('hydroUpdateTime', now);
    document.getElementById('last-update').innerText = now;

    alert("Updates pushed successfully! Check index.html to see changes.");
}

function resetDefaults() {
    if(confirm("Are you sure? This will erase all custom changes.")) {
        localStorage.removeItem('hydroMamfeData');
        localStorage.removeItem('hydroUpdateTime');
        loadAdminValues();
        alert("Reset to defaults.");
    }
}