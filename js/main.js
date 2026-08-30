/**
 * MAMFE HYDRO ENERGY - MAIN JAVASCRIPT ENGINE
 * Inspired by Hitachi Energy Enterprise Portal
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initBilingualEngine();
  initStickyHeader();
  initMobileMenu();
  initHeroCarousel();
  initScadaSimulator();
  initProjectMap();
  initRoiCalculator();
  initSearchModal();
  initSolutionModals();
  initContactAndForms();
});

/* ==========================================================================
   1. THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('mamfe_theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('mamfe_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(newTheme === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggleBtn i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ==========================================================================
   2. BILINGUAL ENGINE (ENGLISH / FRANÇAIS)
   ========================================================================== */
const translations = {
  en: {
    liveTelemetry: "Live SCADA",
    requestPpa: "Request PPA / Inquire",
    heroStory1Title: "Powering the Electricity Era: 165 MW of Clean Run-of-River Energy for Cameroon",
    heroStory1Desc: "Harnessing the perennial flows of the Manyu River in Mamfe to deliver reliable, affordable, and zero-emission baseload electricity across South-West and North-West Cameroon.",
    heroStory2Title: "Unlocking Agro-Industrial Potential: Direct Clean Power for Manyu's Cocoa & Palm Mills",
    heroStory2Desc: "Providing dedicated 33kV high-reliability industrial feeders to agro-processors, eliminating expensive diesel generation and multiplying regional export value.",
    heroStory3Title: "Cross-Border Clean Power Corridor: Connecting Mamfe to the West African Power Pool",
    heroStory3Desc: "Developing strategic 225kV interconnection capacity linking Cameroon's hydro grid with the Ekok border corridor for regional stability and energy trade.",
    exploreSolutions: "Explore Solutions",
    scadaLiveCenter: "Live Telemetry SCADA",
    calcHeading: "Clean Energy Savings Calculator",
    calcSub: "Calculate how much your industrial facility or community can save by switching from diesel to Mamfe Hydro power.",
    monthlyDemand: "Monthly Energy Consumption (MWh)",
    dieselTariff: "Current Diesel Cost (XAF / kWh)",
    calcResultEst: "Estimated Annual Savings",
    co2Abated: "CO2 Emissions Abated",
    dieselSaved: "Diesel Fuel Saved",
    roiPeriod: "Payback Acceleration",
    contactUsTitle: "Partner With Mamfe Hydro Energy",
    formSubmitBtn: "Submit Official Inquiry"
  },
  fr: {
    liveTelemetry: "Télémesure SCADA",
    requestPpa: "Demande PPA / Contact",
    heroStory1Title: "Propulser l'Ère Électrique : 165 MW d'Énergie Hydroélectrique Propre pour le Cameroun",
    heroStory1Desc: "Exploiter le débit pérenne du fleuve Manyu à Mamfé pour fournir une électricité de base fiable, abordable et sans émission dans le Sud-Ouest et le Nord-Ouest.",
    heroStory2Title: "Débloquer le Potentiel Agro-Industriel : Énergie Propre Directe pour les Usines de Cacao",
    heroStory2Desc: "Fourniture de départs industriels 33kV à haute fiabilité pour les transformateurs agroalimentaires, éliminant les générateurs diesel onéreux.",
    heroStory3Title: "Couloir Énergétique Transfrontalier : Relier Mamfé au Système d'Échanges d'Énergie Ouest-Africain",
    heroStory3Desc: "Développement d'une capacité d'interconnexion 225kV reliant le réseau hydroélectrique camerounais au couloir frontalier d'Ekok.",
    exploreSolutions: "Découvrir les Solutions",
    scadaLiveCenter: "Centre SCADA en Direct",
    calcHeading: "Calculateur d'Économies d'Énergie Propre",
    calcSub: "Calculez les économies réalisables pour votre installation industrielle en passant du diesel à l'hydroélectricité de Mamfé.",
    monthlyDemand: "Consommation Mensuelle (MWh)",
    dieselTariff: "Coût Actuel du Diesel (FCFA / kWh)",
    calcResultEst: "Économies Annuelles Estimées",
    co2Abated: "Émissions CO2 Évitées",
    dieselSaved: "Carburant Diesel Économisé",
    roiPeriod: "Délai de Rentabilité",
    contactUsTitle: "Devenez Partenaire de Mamfe Hydro",
    formSubmitBtn: "Envoyer la Demande Officielle"
  }
};

let currentLang = 'en';

function initBilingualEngine() {
  const langBtns = document.querySelectorAll('.lang-btn');
  const savedLang = localStorage.getItem('mamfe_lang') || 'en';
  setLanguage(savedLang);

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      setLanguage(lang);
    });
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('mamfe_lang', lang);

  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  // Update translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

/* ==========================================================================
   3. STICKY HEADER & MOBILE DRAWER
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navMenu = document.querySelector('.nav-menu');
  const navItemsWithMenu = document.querySelectorAll('.nav-item.has-dropdown');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      toggleBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
  }

  // Mobile dropdown toggle
  navItemsWithMenu.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open-mobile');
        }
      });
    }
  });
}

/* ==========================================================================
   4. HERO CAROUSEL SYSTEM (HITACHI ENERGY STYLE)
   ========================================================================== */
const heroData = [
  {
    kicker: "INSPIRING THE NEXT / ADVANCING A SUSTAINABLE ENERGY FUTURE",
    title: "Powering the Electricity Era: 165 MW of Clean Run-of-River Energy",
    desc: "Harnessing the perennial flows of the Manyu River in Mamfe to deliver reliable, affordable, and zero-emission baseload electricity across South-West and North-West Cameroon.",
    image: "assets/images/hero-mamfe-dam.jpg",
    ctaText: "Explore Solutions",
    ctaLink: "#solutions"
  },
  {
    kicker: "AGRO-INDUSTRIAL TRANSFORMATION / MANYU DIVISION",
    title: "Dedicated Baseload Power for Cocoa, Palm & Manufacturing Hubs",
    desc: "Providing dedicated 33kV high-reliability industrial feeders to agro-processors, eliminating costly diesel generation and multiplying Cameroon's regional export value.",
    image: "assets/images/turbine-hall.jpg",
    ctaText: "Industrial PPA Options",
    ctaLink: "#roi-calc"
  },
  {
    kicker: "CROSS-BORDER GRID CORRIDOR / CENTRAL & WEST AFRICA",
    title: "Regional Interconnection: Linking Mamfe to the West African Grid",
    desc: "Developing strategic 225kV interconnection capacity linking Cameroon's hydro grid with the Ekok border corridor for regional stability and clean energy trade.",
    image: "assets/images/substation-grid.jpg",
    ctaText: "View Project Map",
    ctaLink: "#project-corridor"
  }
];

let heroIndex = 0;
let heroTimer = null;

function initHeroCarousel() {
  const tabs = document.querySelectorAll('.story-tab');
  const kickerEl = document.getElementById('heroKicker');
  const titleEl = document.getElementById('heroTitle');
  const descEl = document.getElementById('heroDesc');
  const slideBg = document.getElementById('heroSlideBg');
  const ctaBtn = document.getElementById('heroCtaBtn');

  function updateHeroSlide(index) {
    heroIndex = index;
    const data = heroData[index];

    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === index);
    });

    if (kickerEl) kickerEl.textContent = data.kicker;
    if (titleEl) titleEl.innerHTML = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (slideBg) {
      slideBg.style.backgroundImage = `url('${data.image}')`;
    }
    if (ctaBtn) {
      ctaBtn.textContent = data.ctaText;
      ctaBtn.href = data.ctaLink;
    }

    resetHeroTimer();
  }

  function nextHeroSlide() {
    let next = (heroIndex + 1) % heroData.length;
    updateHeroSlide(next);
  }

  function resetHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(nextHeroSlide, 7000);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.index, 10);
      updateHeroSlide(idx);
    });
  });

  // Initial call
  updateHeroSlide(0);
}

/* ==========================================================================
   5. LIVE SCADA PLANT MONITORING SIMULATOR
   ========================================================================== */
function initScadaSimulator() {
  const modeSelect = document.getElementById('scadaSimMode');
  const riverFlowEl = document.getElementById('scadaRiverFlow');
  const activePowerEl = document.getElementById('scadaActivePower');
  const gridFreqEl = document.getElementById('scadaGridFreq');
  const gridVoltEl = document.getElementById('scadaGridVolt');
  const ecoFlowEl = document.getElementById('scadaEcoFlow');
  const powerGaugeFill = document.getElementById('scadaPowerGauge');
  const flowGaugeFill = document.getElementById('scadaFlowGauge');

  const turbineMWs = [
    document.getElementById('tUnit1Mw'),
    document.getElementById('tUnit2Mw'),
    document.getElementById('tUnit3Mw'),
    document.getElementById('tUnit4Mw')
  ];

  const feederLoads = [
    document.getElementById('feederMamfe'),
    document.getElementById('feederKumba'),
    document.getElementById('feederEkok')
  ];

  const profiles = {
    normal: { baseFlow: 185, maxPower: 124.5, freq: 50.00, volt: 225.2, units: [32.1, 31.8, 30.5, 30.1], feeders: [28.4, 45.2, 50.9] },
    dry: { baseFlow: 88, maxPower: 62.0, freq: 49.98, volt: 224.8, units: [22.0, 21.5, 18.5, 0.0], feeders: [18.2, 24.6, 19.2] },
    rainy: { baseFlow: 340, maxPower: 165.0, freq: 50.02, volt: 225.6, units: [41.5, 41.3, 41.2, 41.0], feeders: [38.0, 58.5, 68.5] },
    industrial: { baseFlow: 220, maxPower: 148.0, freq: 49.99, volt: 225.0, units: [37.2, 37.0, 36.9, 36.9], feeders: [42.1, 48.3, 57.6] }
  };

  let currentMode = 'normal';

  function updateScadaTelemetry() {
    const prof = profiles[currentMode];
    // Add realistic micro-jitter
    const flowJitter = (Math.random() - 0.5) * 1.5;
    const powerJitter = (Math.random() - 0.5) * 0.4;
    const freqJitter = (Math.random() - 0.5) * 0.02;
    const voltJitter = (Math.random() - 0.5) * 0.3;

    const curFlow = (prof.baseFlow + flowJitter).toFixed(1);
    const curPower = (prof.maxPower + powerJitter).toFixed(1);
    const curFreq = (prof.freq + freqJitter).toFixed(2);
    const curVolt = (prof.volt + voltJitter).toFixed(1);

    if (riverFlowEl) riverFlowEl.textContent = curFlow;
    if (activePowerEl) activePowerEl.textContent = curPower;
    if (gridFreqEl) gridFreqEl.textContent = curFreq;
    if (gridVoltEl) gridVoltEl.textContent = curVolt;
    if (ecoFlowEl) ecoFlowEl.textContent = (curFlow * 0.18).toFixed(1);

    // Gauges
    const powerPct = Math.min(100, Math.round((curPower / 165) * 100));
    const flowPct = Math.min(100, Math.round((curFlow / 350) * 100));
    if (powerGaugeFill) powerGaugeFill.style.width = powerPct + '%';
    if (flowGaugeFill) flowGaugeFill.style.width = flowPct + '%';

    // Turbines
    prof.units.forEach((u, i) => {
      if (turbineMWs[i]) {
        if (u === 0) {
          turbineMWs[i].textContent = 'STANDBY';
          turbineMWs[i].parentElement.classList.remove('online');
        } else {
          const uVal = (u + (Math.random() - 0.5) * 0.2).toFixed(1);
          turbineMWs[i].textContent = uVal + ' MW';
          turbineMWs[i].parentElement.classList.add('online');
        }
      }
    });

    // Feeders
    prof.feeders.forEach((f, i) => {
      if (feederLoads[i]) {
        const fVal = (f + (Math.random() - 0.5) * 0.3).toFixed(1);
        feederLoads[i].textContent = fVal + ' MW';
      }
    });
  }

  if (modeSelect) {
    modeSelect.addEventListener('change', (e) => {
      currentMode = e.target.value;
      updateScadaTelemetry();
      showToast(`SCADA mode switched to: ${e.target.options[e.target.selectedIndex].text}`);
    });
  }

  setInterval(updateScadaTelemetry, 2200);
  updateScadaTelemetry();
  initSineWaveCanvas();
}

function initSineWaveCanvas() {
  const canvas = document.getElementById('gridWaveCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let step = 0;

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 55;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function drawWave() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#38BDF8';

    const height = canvas.height;
    const width = canvas.width;
    const midY = height / 2;

    for (let x = 0; x < width; x++) {
      const y = midY + Math.sin((x + step) * 0.04) * 18;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Secondary subtle grid line
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(222, 31, 39, 0.4)';
    for (let x = 0; x < width; x++) {
      const y = midY + Math.sin((x + step * 0.9) * 0.04 + Math.PI / 3) * 16;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    step += 2.5;
    requestAnimationFrame(drawWave);
  }
  drawWave();
}

/* ==========================================================================
   6. INTERACTIVE PROJECT CORRIDOR MAP (LEAFLET)
   ========================================================================== */
const projectLocations = [
  {
    id: "loc-mamfe-gorge",
    name: "Mamfe Gorge Hydropower Station",
    category: "Main Generation Plant",
    capacity: "120 MW Baseload",
    lat: 5.760,
    lng: 9.310,
    status: "Phase 1 - Under EPC Construction",
    head: "48 meters hydraulic head",
    flow: "210 m³/s rated discharge",
    desc: "Flagship run-of-river installation featuring 4 high-efficiency Francis turbine units, subterranean powerhouse, and ecological fish bypass channel.",
    image: "assets/images/hero-mamfe-dam.jpg"
  },
  {
    id: "loc-manyu-weir",
    name: "Manyu River Cascade & Silt Trap",
    category: "Hydro Regulation",
    capacity: "45 MW Capacity",
    lat: 5.795,
    lng: 9.270,
    status: "Detailed Engineering Design",
    head: "24 meters head",
    flow: "160 m³/s discharge",
    desc: "Upstream cascade regulation weir engineered for continuous silt extraction and seasonal surge stabilization.",
    image: "assets/images/manyu-river.jpg"
  },
  {
    id: "loc-substation",
    name: "Mamfe 225kV / 90kV Substation Hub",
    category: "High Voltage Transmission",
    capacity: "300 MVA Transformation",
    lat: 5.745,
    lng: 9.325,
    status: "Commissioning Ready",
    head: "SF6 Gas-Insulated Switchgear",
    flow: "Digital SCADA Intertie",
    desc: "Regional transformation hub feeding the National Interconnected Grid (RIS) and cross-border high-voltage transmission lines.",
    image: "assets/images/substation-grid.jpg"
  },
  {
    id: "loc-agro-park",
    name: "Manyu Agro-Industrial Power Park",
    category: "Dedicated Industrial Feeder",
    capacity: "25 MW Dedicated PPA",
    lat: 5.730,
    lng: 9.340,
    status: "Operational PPA Feeder",
    head: "33 kV Dedicated Ring",
    flow: "99.9% Power Reliability",
    desc: "Supplying uninterrupted clean electricity to commercial cocoa drying cooperatives, palm oil extraction mills, and cold storage facilities in Mamfe.",
    image: "assets/images/community-impact.jpg"
  },
  {
    id: "loc-ekok-border",
    name: "Ekok Cross-Border Grid Intertie",
    category: "International Interconnection",
    capacity: "132 kV Intertie",
    lat: 5.920,
    lng: 8.890,
    status: "Feasibility Approved",
    head: "West African Power Pool (WAPP)",
    flow: "Cross-Border Energy Exchange",
    desc: "Strategic 65km cross-border clean transmission interconnection connecting South-West Cameroon with Cross River State, Nigeria.",
    image: "assets/images/substation-grid.jpg"
  }
];

let mapInstance = null;
let mapMarkers = [];

function initProjectMap() {
  const mapElement = document.getElementById('projectMap');
  if (!mapElement || typeof L === 'undefined') return;

  // Center around Mamfe Cameroon (5.750° N, 9.317° E)
  mapInstance = L.map('projectMap', {
    center: [5.770, 9.290],
    zoom: 11,
    zoomControl: true,
    scrollWheelZoom: false
  });

  // Dark / Crisp Map Tiles (CartoDB Positron / Voyager)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Mamfe Hydro GIS',
    subdomains: 'abcd',
    maxZoom: 18
  }).addTo(mapInstance);

  const customIcon = L.divIcon({
    className: 'custom-map-marker',
    html: `<div style="background:#DE1F27; width:22px; height:22px; border-radius:50%; border:3px solid #FFFFFF; box-shadow:0 0 10px rgba(222,31,39,0.7); display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px;"><i class="fas fa-bolt"></i></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  });

  projectLocations.forEach(loc => {
    const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(mapInstance);
    
    marker.bindPopup(`
      <div style="font-family:inherit; min-width:200px;">
        <span style="font-size:11px; font-weight:700; color:#DE1F27; text-transform:uppercase;">${loc.category}</span>
        <h4 style="margin:4px 0 6px 0; font-size:14px; font-weight:700;">${loc.name}</h4>
        <p style="font-size:12px; color:#475569; margin-bottom:8px;">${loc.capacity}</p>
        <span style="font-size:11px; background:#F1F5F9; padding:2px 6px; border-radius:4px; font-weight:600;">${loc.status}</span>
      </div>
    `);

    marker.on('click', () => {
      displayMapLocationDetails(loc);
    });

    mapMarkers.push({ id: loc.id, marker: marker, data: loc });
  });

  // Connect sidebar click handlers
  document.querySelectorAll('.map-pin-item').forEach(item => {
    item.addEventListener('click', () => {
      const locId = item.dataset.locId;
      const target = mapMarkers.find(m => m.id === locId);
      if (target) {
        mapInstance.setView([target.data.lat, target.data.lng], 13);
        target.marker.openPopup();
        displayMapLocationDetails(target.data);

        document.querySelectorAll('.map-pin-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
      }
    });
  });

  // Display first by default
  displayMapLocationDetails(projectLocations[0]);
}

function displayMapLocationDetails(loc) {
  const titleEl = document.getElementById('mapSelectedTitle');
  const badgeEl = document.getElementById('mapSelectedBadge');
  const descEl = document.getElementById('mapSelectedDesc');
  const capEl = document.getElementById('mapSelectedCap');
  const statusEl = document.getElementById('mapSelectedStatus');
  const headEl = document.getElementById('mapSelectedHead');

  if (titleEl) titleEl.textContent = loc.name;
  if (badgeEl) badgeEl.textContent = loc.category;
  if (descEl) descEl.textContent = loc.desc;
  if (capEl) capEl.textContent = loc.capacity;
  if (statusEl) statusEl.textContent = loc.status;
  if (headEl) headEl.textContent = loc.head;
}

/* ==========================================================================
   7. CLEAN ENERGY SAVINGS & ROI CALCULATOR
   ========================================================================== */
function initRoiCalculator() {
  const clientType = document.getElementById('calcClientType');
  const mwhSlider = document.getElementById('calcMwhSlider');
  const mwhDisplay = document.getElementById('calcMwhVal');
  const tariffSlider = document.getElementById('calcTariffSlider');
  const tariffDisplay = document.getElementById('calcTariffVal');

  const resAnnualSavings = document.getElementById('resAnnualSavings');
  const resCo2 = document.getElementById('resCo2');
  const resDiesel = document.getElementById('resDiesel');
  const resPayback = document.getElementById('resPayback');

  const HYDRO_TARIFF_XAF = 75; // 75 XAF per kWh clean hydro tariff vs ~230 XAF diesel

  function calculateRoi() {
    const mwh = parseFloat(mwhSlider.value);
    const dieselTariff = parseFloat(tariffSlider.value);

    if (mwhDisplay) mwhDisplay.textContent = mwh + ' MWh / mo';
    if (tariffDisplay) tariffDisplay.textContent = dieselTariff + ' XAF / kWh';

    const kwhMonthly = mwh * 1000;
    const monthlyDieselCost = kwhMonthly * dieselTariff;
    const monthlyHydroCost = kwhMonthly * HYDRO_TARIFF_XAF;
    const monthlySavingsXaf = monthlyDieselCost - monthlyHydroCost;
    const annualSavingsXaf = monthlySavingsXaf * 12;

    // Diesel conversion: ~0.26 liters diesel per kWh
    const annualDieselLiters = Math.round(kwhMonthly * 12 * 0.26);
    // CO2 offset: ~0.72 kg CO2 per kWh avoided
    const annualCo2Tons = Math.round((kwhMonthly * 12 * 0.72) / 1000);

    // Payback estimate in months
    const estimatedPaybackMonths = Math.max(8, Math.round(36 - (mwh / 10)));

    if (resAnnualSavings) {
      // Format as XAF Millions & USD Equivalent
      const millionsXaf = (annualSavingsXaf / 1000000).toFixed(1);
      const usdEquiv = Math.round(annualSavingsXaf / 610);
      resAnnualSavings.innerHTML = `${millionsXaf}M <span style="font-size:1.1rem; color:#94A3B8;">XAF/yr</span> <span style="font-size:0.875rem; color:#38BDF8; font-weight:600;">(~$${usdEquiv.toLocaleString()} USD)</span>`;
    }

    if (resCo2) resCo2.textContent = `${annualCo2Tons.toLocaleString()} tCO2e`;
    if (resDiesel) resDiesel.textContent = `${annualDieselLiters.toLocaleString()} Liters`;
    if (resPayback) resPayback.textContent = `${estimatedPaybackMonths} Months`;
  }

  if (mwhSlider) mwhSlider.addEventListener('input', calculateRoi);
  if (tariffSlider) tariffSlider.addEventListener('input', calculateRoi);
  if (clientType) {
    clientType.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val === 'cocoa') {
        mwhSlider.value = 180;
      } else if (val === 'palm') {
        mwhSlider.value = 350;
      } else if (val === 'hospital') {
        mwhSlider.value = 65;
      } else if (val === 'microgrid') {
        mwhSlider.value = 500;
      }
      calculateRoi();
    });
  }

  if (mwhSlider) calculateRoi();
}

/* ==========================================================================
   8. SEARCH MODAL & INSTANT FILTER
   ========================================================================== */
const searchableItems = [
  { title: "Mamfe Gorge 120 MW Hydro Station", category: "Project", link: "#project-corridor", keywords: "gorge dam francis turbine generation megawatts" },
  { title: "Run-of-River Baseload Generation", category: "Solution", link: "#solutions", keywords: "clean power baseload zero emissions manyu" },
  { title: "High Voltage Substation 225kV", category: "Infrastructure", link: "#solutions", keywords: "transmission kumba bamenda ris transformer" },
  { title: "Cocoa & Palm Oil Industrial PPAs", category: "Agro-Industry", link: "#roi-calc", keywords: "agro industrial ppa tariff savings diesel" },
  { title: "Manyu River Ecological Fish Bypass", category: "Sustainability", link: "#sustainability", keywords: "biodiversity esg river environmental protection" },
  { title: "SCADA Digital Remote Dispatch", category: "Technology", link: "#scada-center", keywords: "scada telemetry automation ai frequency control" },
  { title: "Cross-Border Ekok-Nigeria Transmission", category: "Regional Intertie", link: "#project-corridor", keywords: "wapp nigeria export trade 132kv intertie" },
  { title: "Manyu Youth Engineering Apprenticeship", category: "Careers", link: "#careers", keywords: "jobs hiring technician engineering internship" }
];

function initSearchModal() {
  const modal = document.getElementById('searchModal');
  const triggerBtns = document.querySelectorAll('.search-trigger-btn');
  const closeBtn = document.getElementById('searchCloseBtn');
  const searchInput = document.getElementById('modalSearchInput');
  const resultsContainer = document.getElementById('searchResultsList');

  function openSearch() {
    if (modal) {
      modal.classList.add('active');
      setTimeout(() => searchInput && searchInput.focus(), 100);
    }
  }

  function closeSearch() {
    if (modal) modal.classList.remove('active');
  }

  triggerBtns.forEach(b => b.addEventListener('click', openSearch));
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  // Keyboard shortcut Ctrl+K or Cmd+K
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      renderSearchResults(q);
    });
  }

  function renderSearchResults(q) {
    if (!resultsContainer) return;
    if (!q) {
      resultsContainer.innerHTML = `<p style="color:#94A3B8; font-size:0.875rem; text-align:center; padding:20px 0;">Type to search solutions, generation assets, telemetry, or news...</p>`;
      return;
    }

    const filtered = searchableItems.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.keywords.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `<p style="color:#94A3B8; font-size:0.875rem; text-align:center; padding:20px 0;">No results found for "${q}". Try "turbine", "substation", "cocoa", or "PPA".</p>`;
      return;
    }

    resultsContainer.innerHTML = filtered.map(item => `
      <div class="search-result-item" onclick="handleSearchResultClick('${item.link}')">
        <span class="search-result-category">${item.category}</span>
        <div class="search-result-title">${item.title}</div>
      </div>
    `).join('');
  }
}

window.handleSearchResultClick = function(link) {
  const modal = document.getElementById('searchModal');
  if (modal) modal.classList.remove('active');
  window.location.href = link;
};

/* ==========================================================================
   9. SOLUTION QUICK VIEW MODALS
   ========================================================================== */
const solutionDetailsData = {
  "sol-ror": {
    title: "Run-of-River Baseload Generation",
    badge: "Generation Asset",
    image: "assets/images/hero-mamfe-dam.jpg",
    content: `
      <p>Our run-of-river design on the Manyu River harnesses the natural kinetic energy of water flow without requiring massive disruptive inundation reservoirs. This guarantees zero community displacement while generating consistent baseload power 24 hours a day, 365 days a year.</p>
      <h4 style="margin:16px 0 8px; font-weight:700;">Key Technical Metrics</h4>
      <ul style="list-style:disc; margin-left:20px; color:#475569; font-size:0.9rem; line-height:1.7;">
        <li>Installed Capacity: 165 MW total across cascade</li>
        <li>Annual Output: 580 GWh clean baseload energy</li>
        <li>Turbine Configuration: 4 x 41.25 MW Francis vertical units</li>
        <li>Environmental Flow: 18% minimum ecological conservation release</li>
      </ul>
    `
  },
  "sol-transmission": {
    title: "High-Voltage Grid Interconnection",
    badge: "Grid Infrastructure",
    image: "assets/images/substation-grid.jpg",
    content: `
      <p>The Mamfe High-Voltage Substation operates with Hitachi Energy-grade GIS switchgear, stepping up generated power to 225 kV and 90 kV to feed Cameroon's Southern Interconnected Grid (RIS) and Western transmission corridors.</p>
      <h4 style="margin:16px 0 8px; font-weight:700;">Key Infrastructure Features</h4>
      <ul style="list-style:disc; margin-left:20px; color:#475569; font-size:0.9rem; line-height:1.7;">
        <li>225kV Mamfe - Bamenda Intertie (88 km)</li>
        <li>90kV Mamfe - Kumba / Buea Transmission Corridor (112 km)</li>
        <li>Digital Substation Automation & Automated Phase Balancing</li>
        <li>Fast fault recovery & islanding capability for local resilience</li>
      </ul>
    `
  },
  "sol-industrial": {
    title: "Agro-Industrial Direct Power Agreements (PPAs)",
    badge: "Commercial Power",
    image: "assets/images/community-impact.jpg",
    content: `
      <p>Manyu Division produces some of the highest grade cocoa, oil palm, and timber in Cameroon. Mamfe Hydro Energy offers dedicated 33kV direct-wire power purchase agreements that cut energy costs by up to 65% compared to diesel generators.</p>
      <h4 style="margin:16px 0 8px; font-weight:700;">Agro-Industrial Benefits</h4>
      <ul style="list-style:disc; margin-left:20px; color:#475569; font-size:0.9rem; line-height:1.7;">
        <li>Guaranteed 99.9% uptime with dedicated feeder lines</li>
        <li>Fixed, predictable inflation-hedged power tariff in XAF</li>
        <li>Elimination of diesel logistics, transport risks, and price spikes</li>
        <li>Green energy certification for sustainable export goods</li>
      </ul>
    `
  }
};

function initSolutionModals() {
  const modal = document.getElementById('genericDetailModal');
  const closeBtn = document.getElementById('genericModalClose');
  const bodyEl = document.getElementById('genericModalBody');

  function openDetailModal(key) {
    const data = solutionDetailsData[key];
    if (!data || !modal || !bodyEl) return;

    bodyEl.innerHTML = `
      <span style="display:inline-block; font-size:11px; font-weight:700; color:#DE1F27; text-transform:uppercase; margin-bottom:8px;">${data.badge}</span>
      <h2 style="font-size:1.6rem; font-weight:800; color:#0F172A; margin-bottom:16px;">${data.title}</h2>
      <img src="${data.image}" style="width:100%; height:260px; object-fit:cover; border-radius:8px; margin-bottom:20px;" alt="${data.title}">
      ${data.content}
      <div style="margin-top:24px; display:flex; gap:12px;">
        <a href="#contact" onclick="document.getElementById('genericDetailModal').classList.remove('active')" class="btn-cta-red">Request Technical Brief</a>
      </div>
    `;

    modal.classList.add('active');
  }

  document.querySelectorAll('[data-sol-key]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDetailModal(btn.dataset.solKey);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }
}

/* ==========================================================================
   10. CONTACT, PPA FORM & TOAST ALERTS
   ========================================================================== */
function initContactAndForms() {
  const ppaForm = document.getElementById('ppaInquiryForm');
  const newsletterForm = document.getElementById('newsletterForm');

  if (ppaForm) {
    ppaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = ppaForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        ppaForm.reset();
        showToast('Thank you! Your inquiry has been registered with the Mamfe Energy Commercial Desk.');
      }, 1200);
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
      showToast('Subscribed! You will receive Mamfe Hydro monthly energy bulletins.');
    });
  }
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas fa-check-circle" style="color:#10B981; font-size:1.1rem;"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
