/**
 * Chromaflow - HPLC Mobile Phase Management Assistant
 * Core Application Engine
 */

// --- 1. LANGUAGE & TRANSLATION SYSTEM ---
const TRANSLATIONS = {
    tr: {
        tagline: "HPLC Mobil Faz Yönetim Asistanı",
        "title-instrument": "Cihaz & Analiz Parametreleri",
        "label-flow-rate": "Akış Hızı",
        "label-run-time": "Analiz Süresi",
        "label-purge-time": "Hazırlık & Dengeleme",
        "label-wash-time": "Sistem Yıkama / Kapanış",
        "tip-purge": "Analiz dizisine başlamadan önce kolonu dengelemek veya kanalları yıkamak (purge) için geçen süre.",
        "tip-wash": "Analiz dizisi bittikten sonra kolonu temizlemek veya sistemi korumaya almak için yapılan yıkama süresi.",
        "title-sequence": "Enjeksiyon Planlayıcı (Dizi)",
        "label-blank": "Kör (Blank)",
        "label-standard": "Standart",
        "label-sample": "Numune",
        "label-qc": "QC / Referans",
        "total-injections": "Toplam Enjeksiyon Sayısı:",
        "title-mobile-phase": "Mobil Faz Kompozisyonu",
        "btn-isocratic": "İzokratik",
        "btn-gradient": "Gradyan",
        "channels-setup": "Kanal Tanımları",
        "isocratic-ratios": "Kanal Oranları",
        "total-sum": "Toplam Oran:",
        "gradient-table": "Gradyan Zaman Tablosu",
        "btn-add-row": "Satır Ekle",
        "th-time": "Zaman (dak)",
        "grad-error-msg": "Her satırdaki toplam yüzde tam 100% olmalıdır!",
        "title-safety": "Hazırlama & Güvenlik Payı",
        "label-safety-margin": "Güvenlik Payı",
        "label-bottle-capacity": "Varsayılan Şişe",
        "title-dashboard": "Tüketim Gösterge Paneli",
        "title-timeline": "Analiz Zaman Çizelgesi",
        "label-start-time": "Seri Başlangıç Zamanı",
        "stage-purge-label": "Hazırlık & Dengeleme",
        "stage-inj-label": "Enjeksiyon Serisi (Analiz)",
        "stage-wash-label": "Sistem Yıkama & Kapanış",
        "label-completion-time": "Tahmini Tamamlanma Zamanı",
        "metric-total-volume": "Toplam Tüketim",
        "metric-total-time": "Toplam Çalışma Süresi",
        "warning-bottle-exceeded": "Uyarı: Bir veya daha fazla kanalın tüketimi şişe hacmini aşıyor! Yeniden doldurmanız veya daha büyük şişe hazırlamanız gerekebilir.",
        "title-bottles": "Mobil Faz Şişe Seviyeleri",
        "title-chart": "Gradyan Profil Grafiği",
        "title-recipes": "Mobil Faz Hazırlama Kılavuzu",
        "recipe-select-ch": "Kanal Seç",
        "recipe-solvent-type": "Ana Çözücü",
        "solv-water": "Saf Su (HPLC Grade)",
        "solv-acn": "Asetonitril",
        "solv-meoh": "Metanol",
        "solv-buffer": "Aqueous Buffer (Sulu Tampon)",
        "recipe-additive": "Katkı Maddesi / Tampon",
        "add-none": "Yok (Saf Solvent)",
        "add-fa": "Formik Asit (FA)",
        "add-tfa": "Trifloroasetik Asit (TFA)",
        "add-aa": "Amonyum Asetat",
        "add-af": "Amonyum Format",
        "add-h3po4": "Fosforik Asit",
        "recipe-add-conc": "Katkı Oranı / Kons.",
        "btn-print-report": "Raporu Yazdır / PDF Kaydet",
        "footer-rights": "Tüm Hakları Saklıdır.",
        "footer-developer": "oftavli tarafından geliştirilmiştir.",
        
        // Dynamic strings
        "time-hours": "saat",
        "time-minutes": "dakika",
        "time-minutes-short": "dak",
        "vol-with-safety": "Güvenlik Payı ({margin}%) ile: {vol} mL",
        "total-needed": "Gerekli Hazırlama Hacmi",
        "total-consumed": "Tüketilecek Net Hacmi",
        "remain-bottle": "Şişede Kalan Hacim",
        "dry-alert": "KURUDU / REZERV YETERSİZ",
        "vol-needed-label": "Toplam Hazırlanacak",
        "recipe-for-channel": "{channel} KANALI HAZIRLAMA PROTOKOLÜ",
        "legend-title-time": "Zaman (dakika)",
        "legend-title-percent": "Oran (%)",

        // Recipes generator steps
        "step-measure-solvent": "Hassas dereceli silindir (mezür) kullanarak <strong>{volume} mL</strong> {solvent} ölçün ve temiz bir mobil faz şişesine aktarın.",
        "step-add-liquid-additive": "Mikropipet kullanarak <strong>{volume} {unit}</strong> {additive} ekleyin.",
        "step-weigh-solid": "Analitik terazide hassas şekilde <strong>{mass} g</strong> {additive} tartın.",
        "step-dissolve-solid": "Tarttığınız tuzu yaklaşık <strong>{volume} mL</strong> saf su içinde tamamen çözün.",
        "step-dilute-to-volume": "Çözeltiyi mezüre aktarıp toplam hacmi <strong>{total_vol} mL</strong> olacak şekilde saf su ile tamamlayın.",
        "step-filter": "Tampon çözeltiyi <strong>0.22 µm</strong> membran filtreden geçirerek filtreleyin.",
        "step-mix-sonicate": "Şişeyi hafifçe sallayarak karıştırın. Çözünmüş gazları uzaklaştırmak (degas) için <strong>15 dakika ultrasonik banyoda (sonikatör)</strong> tutun.",
        "step-label-bottle": "Şişeyi etiketleyin: 'Kanal {channel} - {name} ({date})'",
        
        "note-organic": "Organik solventleri karıştırırken hacim büzülmesi (volume contraction) meydana gelebilir. Hassas hacimler için çözücüleri ayrı ölçüp şişede birleştirin.",
        "note-buffer-lifetime": "Sulu tampon mobil fazlar bakteri üremesini önlemek için taze (günlük) hazırlanmalıdır. 24-48 saat içinde tüketilmelidir.",
        "sb-title": "<i class='fa-solid fa-flask-vial'></i> Laboratuvar Yönetimi",
        "sb-profile-title": "Analist Profili",
        "sb-label-name": "Analist İsmi",
        "sb-label-dept": "Departman / Lab",
        "sb-btn-save-profile": "Profili Kaydet",
        "sb-save-method-title": "Mevcut Metodu Kaydet",
        "sb-label-method-name": "Metot Adı",
        "sb-label-method-notes": "Açıklama / Kolon Notları",
        "sb-btn-save-method": "Kütüphaneye Ekle",
        "sb-library-title": "Metot Kütüphanesi",
        "sb-db-title": "Metot Veritabanı Yönetimi",
        "sb-btn-export": "Yedek Al (JSON)",
        "sb-btn-import": "Yedekten Yükle",
        "alert-unsaved": "Kaydedilmemiş değişiklikleriniz var! Devam etmek istediğinize emin misiniz?",
        "alert-success-profile": "Profil başarıyla kaydedildi!",
        "alert-success-method": "Metot kütüphaneye başarıyla eklendi!",
        "alert-delete-confirm": "Bu metodu silmek istediğinize emin misiniz?",
        "alert-import-success": "Metotlar başarıyla içe aktarıldı! Toplam {count} metot yüklendi."
    },
    en: {
        tagline: "HPLC Mobile Phase Management Assistant",
        "title-instrument": "Instrument & Analysis Parameters",
        "label-flow-rate": "Flow Rate",
        "label-run-time": "Run Time",
        "label-purge-time": "Equilibration / Purge",
        "label-wash-time": "System Wash / Shutdown",
        "tip-purge": "Time spent equilibrating the column or purging the lines before starting the injection sequence.",
        "tip-wash": "Time spent washing the column or flushing the system after the sequence completes.",
        "title-sequence": "Injection Sequence Planner",
        "label-blank": "Blank",
        "label-standard": "Standard",
        "label-sample": "Sample",
        "label-qc": "QC / Reference",
        "total-injections": "Total Injections:",
        "title-mobile-phase": "Mobile Phase Composition",
        "btn-isocratic": "Isocratic",
        "btn-gradient": "Gradient",
        "channels-setup": "Channel Definitions",
        "isocratic-ratios": "Channel Ratios",
        "total-sum": "Total Ratio:",
        "gradient-table": "Gradient Time Table",
        "btn-add-row": "Add Row",
        "th-time": "Time (min)",
        "grad-error-msg": "Total percentage in each row must be exactly 100%!",
        "title-safety": "Bottle & Safety Settings",
        "label-safety-margin": "Safety Margin",
        "label-bottle-capacity": "Default Bottle",
        "title-dashboard": "Consumption Dashboard",
        "title-timeline": "Analysis Schedule Timeline",
        "label-start-time": "Sequence Start Time",
        "stage-purge-label": "Preparation & Equilibration",
        "stage-inj-label": "Injection Sequence (Analysis)",
        "stage-wash-label": "System Wash & Shutdown",
        "label-completion-time": "Estimated Completion Time",
        "metric-total-volume": "Total Consumption",
        "metric-total-time": "Total Run Time",
        "warning-bottle-exceeded": "Warning: Mobile phase consumption in one or more channels exceeds bottle capacity! Refill or prepare larger volumes.",
        "title-bottles": "Mobile Phase Bottle Levels",
        "title-chart": "Gradient Profile Plot",
        "title-recipes": "Mobile Phase Preparation Guide",
        "recipe-select-ch": "Select Channel",
        "recipe-solvent-type": "Primary Solvent",
        "solv-water": "Pure Water (HPLC Grade)",
        "solv-acn": "Acetonitrile",
        "solv-meoh": "Methanol",
        "solv-buffer": "Aqueous Buffer",
        "recipe-additive": "Additive / Buffer",
        "add-none": "None (Pure Solvent)",
        "add-fa": "Formic Acid (FA)",
        "add-tfa": "Trifluoroacetic Acid (TFA)",
        "add-aa": "Ammonium Acetate",
        "add-af": "Ammonium Formate",
        "add-h3po4": "Phosphoric Acid",
        "recipe-add-conc": "Additive Ratio / Conc.",
        "btn-print-report": "Print Report / Save PDF",
        "footer-rights": "All Rights Reserved.",
        "footer-developer": "Developed by oftavli",
        
        // Dynamic strings
        "time-hours": "hours",
        "time-minutes": "minutes",
        "time-minutes-short": "min",
        "vol-with-safety": "With Safety Margin ({margin}%): {vol} mL",
        "total-needed": "Required Prep Volume",
        "total-consumed": "Net Consumed Volume",
        "remain-bottle": "Volume Left in Bottle",
        "dry-alert": "RUN DRY / INSUFFICIENT RESERVOIR",
        "vol-needed-label": "Total to Prepare",
        "recipe-for-channel": "CHANNEL {channel} PREPARATION PROTOCOL",
        "legend-title-time": "Time (minutes)",
        "legend-title-percent": "Ratio (%)",

        // Recipes generator steps
        "step-measure-solvent": "Measure <strong>{volume} mL</strong> of {solvent} using a precise graduated cylinder and transfer to a clean mobile phase bottle.",
        "step-add-liquid-additive": "Add <strong>{volume} {unit}</strong> of {additive} using a micropipette.",
        "step-weigh-solid": "Weigh precisely <strong>{mass} g</strong> of {additive} on an analytical balance.",
        "step-dissolve-solid": "Dissolve the salt completely in approximately <strong>{volume} mL</strong> of pure water.",
        "step-dilute-to-volume": "Transfer the solution to a volumetric flask and dilute to a final volume of <strong>{total_vol} mL</strong> with pure water.",
        "step-filter": "Filter the aqueous buffer solution through a <strong>0.22 µm</strong> membrane filter.",
        "step-mix-sonicate": "Mix gently by swirling. Place in an **ultrasonic bath (sonicator) for 15 minutes** to fully degas the mobile phase.",
        "step-label-bottle": "Label the bottle: 'Channel {channel} - {name} ({date})'",
        
        "note-organic": "Mixing organic solvents with water causes volume contraction. Measure solvents separately before combining for accurate ratios.",
        "note-buffer-lifetime": "Aqueous buffers should be prepared fresh daily to prevent bacterial growth. Consume within 24-48 hours.",
        "sb-title": "<i class='fa-solid fa-flask-vial'></i> Lab Management",
        "sb-profile-title": "Analyst Profile",
        "sb-label-name": "Analyst Name",
        "sb-label-dept": "Department / Lab",
        "sb-btn-save-profile": "Save Profile",
        "sb-save-method-title": "Save Current Method",
        "sb-label-method-name": "Method Name",
        "sb-label-method-notes": "Description / Column Notes",
        "sb-btn-save-method": "Add to Library",
        "sb-library-title": "Method Library",
        "sb-db-title": "Database Management",
        "sb-btn-export": "Export Backup (JSON)",
        "sb-btn-import": "Restore from Backup",
        "alert-unsaved": "You have unsaved changes! Are you sure you want to proceed?",
        "alert-success-profile": "Profile saved successfully!",
        "alert-success-method": "Method successfully added to library!",
        "alert-delete-confirm": "Are you sure you want to delete this method?",
        "alert-import-success": "Methods successfully imported! Total {count} methods loaded."
    }
};

// --- 2. GLOBAL STATE ---
let currentLang = 'tr';
let activeMode = 'isocratic'; // 'isocratic' | 'gradient'

// Default Chemical Properties
const ADDITIVES_DATA = {
    none: { state: 'liquid', mw: 0 },
    fa: { state: 'liquid', density: 1.22, name: 'Formic Acid', nameTr: 'Formik Asit', unit: '%', defaultConc: 0.1 },
    tfa: { state: 'liquid', density: 1.49, name: 'Trifluoroacetic Acid (TFA)', nameTr: 'Trifloroasetik Asit (TFA)', unit: '%', defaultConc: 0.1 },
    h3po4: { state: 'liquid', density: 1.88, name: 'Phosphoric Acid (85%)', nameTr: 'Fosforik Asit (85%)', unit: '%', defaultConc: 0.1 },
    aa: { state: 'solid', mw: 77.08, name: 'Ammonium Acetate', nameTr: 'Amonyum Asetat', unit: 'mM', defaultConc: 20 },
    af: { state: 'solid', mw: 63.06, name: 'Ammonium Formate', nameTr: 'Amonyum Format', unit: 'mM', defaultConc: 20 }
};

const SOLVENTS_DATA = {
    water: { tr: "Saf Su (HPLC Grade)", en: "Pure Water (HPLC Grade)" },
    acn: { tr: "Asetonitril", en: "Acetonitrile" },
    MeOH: { tr: "Metanol", en: "Methanol" },
    buffer: { tr: "Sulu Tampon", en: "Aqueous Buffer" }
};

// Default settings
const APP_STATE = {
    flowRate: 1.00,
    runTime: 20.0,
    purgeTime: 30,
    washTime: 15,
    inj: {
        blank: 2,
        standard: 5,
        sample: 20,
        qc: 3
    },
    channels: {
        A: { name: "Su (%0.1 Formik Asit)", nameEn: "Water (0.1% Formic Acid)", isoRatio: 60, solvent: "water", additive: "fa", additiveConc: 0.1 },
        B: { name: "Asetonitril", nameEn: "Acetonitrile", isoRatio: 40, solvent: "acn", additive: "none", additiveConc: 0 },
        C: { name: "Metanol", nameEn: "Methanol", isoRatio: 0, solvent: "MeOH", additive: "none", additiveConc: 0 },
        D: { name: "Boş", nameEn: "Empty", isoRatio: 0, solvent: "water", additive: "none", additiveConc: 0 }
    },
    gradientTable: [
        { time: 0.0, A: 95, B: 5, C: 0, D: 0 },
        { time: 2.0, A: 95, B: 5, C: 0, D: 0 },
        { time: 15.0, A: 10, B: 90, C: 0, D: 0 },
        { time: 17.0, A: 10, B: 90, C: 0, D: 0 },
        { time: 17.1, A: 95, B: 5, C: 0, D: 0 },
        { time: 20.0, A: 95, B: 5, C: 0, D: 0 }
    ],
    safetyMargin: 15,
    bottleCapacity: 1000,
    results: {
        totalVolumeNet: 0,
        totalVolumeSafety: 0,
        totalTime: 0,
        channels: {
            A: { consumedNet: 0, consumedSafety: 0, percentLeft: 100 },
            B: { consumedNet: 0, consumedSafety: 0, percentLeft: 100 },
            C: { consumedNet: 0, consumedSafety: 0, percentLeft: 100 },
            D: { consumedNet: 0, consumedSafety: 0, percentLeft: 100 }
        }
    }
};

// Keep track of which slider was last edited for proportional adjustment
let lastEditedSlider = 'A';

// --- 3. DOM ELEMENTS ---
const DOM = {
    langBtn: document.getElementById('lang-toggle-btn'),
    langBtnText: document.getElementById('lang-btn-text'),
    themeBtn: document.getElementById('theme-toggle-btn'),
    
    // Inputs
    flowRate: document.getElementById('flow-rate'),
    runTime: document.getElementById('run-time'),
    purgeTime: document.getElementById('purge-time'),
    washTime: document.getElementById('wash-time'),
    
    injBlank: document.getElementById('inj-blank'),
    injStandard: document.getElementById('inj-standard'),
    injSample: document.getElementById('inj-sample'),
    injQc: document.getElementById('inj-qc'),
    totalInjectionsVal: document.getElementById('total-injections-val'),
    
    // Mode Buttons
    modeIsocratic: document.getElementById('mode-isocratic'),
    modeGradient: document.getElementById('mode-gradient'),
    panelIsocratic: document.getElementById('panel-isocratic'),
    panelGradient: document.getElementById('panel-gradient'),
    
    // Channel names
    nameChA: document.getElementById('name-ch-a'),
    nameChB: document.getElementById('name-ch-b'),
    nameChC: document.getElementById('name-ch-c'),
    nameChD: document.getElementById('name-ch-d'),
    
    refNameA: document.getElementById('ref-name-a'),
    refNameB: document.getElementById('ref-name-b'),
    refNameC: document.getElementById('ref-name-c'),
    refNameD: document.getElementById('ref-name-d'),
    
    // Sliders
    sliderA: document.getElementById('slider-iso-a'),
    sliderB: document.getElementById('slider-iso-b'),
    sliderC: document.getElementById('slider-iso-c'),
    sliderD: document.getElementById('slider-iso-d'),
    
    valIsoA: document.getElementById('val-iso-a'),
    valIsoB: document.getElementById('val-iso-b'),
    valIsoC: document.getElementById('val-iso-c'),
    valIsoD: document.getElementById('val-iso-d'),
    
    isoSumVal: document.getElementById('iso-sum-val'),
    isoSumBadge: document.getElementById('isocratic-sum-badge'),
    
    // Gradient Table
    gradTableBody: document.getElementById('gradient-table-body'),
    addGradRowBtn: document.getElementById('add-grad-row-btn'),
    gradValidationError: document.getElementById('grad-validation-error'),
    
    // Safety
    safetyMargin: document.getElementById('safety-margin'),
    bottleCapacity: document.getElementById('bottle-capacity'),
    analysisStartTime: document.getElementById('analysis-start-time'),
    
    // Dashboard outputs
    totalVolumeVal: document.getElementById('total-volume-val'),
    totalVolumeSafetyVal: document.getElementById('total-volume-with-safety-val'),
    totalTimeVal: document.getElementById('total-time-val'),
    totalTimeHoursVal: document.getElementById('total-time-hours-val'),
    bottleWarning: document.getElementById('bottle-warning'),
    
    // Bottles
    bottleAName: document.getElementById('bottle-a-name'),
    bottleBName: document.getElementById('bottle-b-name'),
    bottleCName: document.getElementById('bottle-c-name'),
    bottleDName: document.getElementById('bottle-d-name'),
    
    bottleAUsed: document.getElementById('bottle-a-used'),
    bottleBUsed: document.getElementById('bottle-b-used'),
    bottleCUsed: document.getElementById('bottle-c-used'),
    bottleDUsed: document.getElementById('bottle-d-used'),
    
    bottleATotal: document.getElementById('bottle-a-total'),
    bottleBTotal: document.getElementById('bottle-b-total'),
    bottleCTotal: document.getElementById('bottle-c-total'),
    bottleDTotal: document.getElementById('bottle-d-total'),
    
    bottleAPercent: document.getElementById('bottle-a-percent'),
    bottleBPercent: document.getElementById('bottle-b-percent'),
    bottleCPercent: document.getElementById('bottle-c-percent'),
    bottleDPercent: document.getElementById('bottle-d-percent'),
    
    liquidA: document.getElementById('liquid-a'),
    liquidB: document.getElementById('liquid-b'),
    liquidC: document.getElementById('liquid-c'),
    liquidD: document.getElementById('liquid-d'),
    
    // Chart
    chartSvg: document.getElementById('gradient-chart-svg'),
    chartGrid: document.getElementById('chart-grid'),
    chartDots: document.getElementById('chart-dots'),
    chartAxes: document.getElementById('chart-axes'),
    pathChA: document.getElementById('path-ch-a'),
    pathChB: document.getElementById('path-ch-b'),
    pathChC: document.getElementById('path-ch-c'),
    pathChD: document.getElementById('path-ch-d'),
    chartLegendEl: document.getElementById('chart-legend-el'),
    
    // Recipe
    recipeChannelSelect: document.getElementById('recipe-channel-select'),
    recipeSolventSelect: document.getElementById('recipe-solvent-select'),
    recipeAdditiveSelect: document.getElementById('recipe-additive-select'),
    recipeAdditiveConc: document.getElementById('recipe-additive-conc'),
    additiveConcGroup: document.getElementById('additive-conc-group'),
    additiveConcLabel: document.getElementById('additive-conc-label'),
    additiveUnitAddon: document.getElementById('additive-unit-addon'),
    recipeTargetTitle: document.getElementById('recipe-target-title'),
    recipeVolumeBadge: document.getElementById('recipe-volume-badge'),
    recipeStepsEl: document.getElementById('recipe-steps-el'),
    recipeNotesEl: document.getElementById('recipe-notes-el'),
    printReportBtn: document.getElementById('print-report-btn'),
    printLayoutContainer: document.getElementById('print-layout-container')
};

// --- 4. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    initLanguage();
    initTheme();
    bindEvents();
    buildGradientTableUI();
    validateAndCalculateAll();
    initProfileManager();
});

// --- 5. TRANSLATION ENGINE ---
function initLanguage() {
    // Detect system language or storage language
    const storedLang = localStorage.getItem('chromaflow_lang');
    if (storedLang && (storedLang === 'tr' || storedLang === 'en')) {
        currentLang = storedLang;
    } else {
        currentLang = 'tr'; // Default Turkish as per user settings
    }
    setLanguage(currentLang);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('chromaflow_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    DOM.langBtnText.textContent = lang === 'tr' ? 'EN' : 'TR';
    
    // Update active class on elements if needed
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang][key]) {
            el.innerHTML = TRANSLATIONS[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (TRANSLATIONS[lang][key]) {
            el.setAttribute('title', TRANSLATIONS[lang][key]);
        }
    });

    // Update placeholders and solvent options text
    updateLanguageDynamicSelects();
    updateChannelReferenceNames();
    
    // Recalculate and update UI to refresh all dynamic translations
    validateAndCalculateAll();
}

function updateLanguageDynamicSelects() {
    // Primary Solvents translating
    const solvents = ['water', 'acn', 'MeOH', 'buffer'];
    solvents.forEach(s => {
        const opt = DOM.recipeSolventSelect.querySelector(`option[value="${s}"]`);
        if (opt) {
            opt.textContent = SOLVENTS_DATA[s][currentLang];
        }
    });
}

// Translate dynamic templates
function t(key, variables = {}) {
    let str = TRANSLATIONS[currentLang][key] || TRANSLATIONS['en'][key] || key;
    for (const [varName, varVal] of Object.entries(variables)) {
        str = str.replace(new RegExp(`{${varName}}`, 'g'), varVal);
    }
    return str;
}

// --- 6. THEME ENGINE ---
function initTheme() {
    const storedTheme = localStorage.getItem('chromaflow_theme') || 'light';
    if (storedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        DOM.themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        DOM.themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}

function toggleTheme() {
    if (document.body.classList.contains('dark-theme')) {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        DOM.themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        localStorage.setItem('chromaflow_theme', 'light');
    } else {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        DOM.themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        localStorage.setItem('chromaflow_theme', 'dark');
    }
    // Redraw SVG chart because axes colors change based on theme!
    drawGradientChart();
}

// --- 7. LOCAL STORAGE & STATE PRESERVATION ---
function saveSettings() {
    const stateCopy = {
        flowRate: APP_STATE.flowRate,
        runTime: APP_STATE.runTime,
        purgeTime: APP_STATE.purgeTime,
        washTime: APP_STATE.washTime,
        inj: APP_STATE.inj,
        channels: {
            A: { name: APP_STATE.channels.A.name, solvent: APP_STATE.channels.A.solvent, additive: APP_STATE.channels.A.additive, additiveConc: APP_STATE.channels.A.additiveConc, isoRatio: APP_STATE.channels.A.isoRatio },
            B: { name: APP_STATE.channels.B.name, solvent: APP_STATE.channels.B.solvent, additive: APP_STATE.channels.B.additive, additiveConc: APP_STATE.channels.B.additiveConc, isoRatio: APP_STATE.channels.B.isoRatio },
            C: { name: APP_STATE.channels.C.name, solvent: APP_STATE.channels.C.solvent, additive: APP_STATE.channels.C.additive, additiveConc: APP_STATE.channels.C.additiveConc, isoRatio: APP_STATE.channels.C.isoRatio },
            D: { name: APP_STATE.channels.D.name, solvent: APP_STATE.channels.D.solvent, additive: APP_STATE.channels.D.additive, additiveConc: APP_STATE.channels.D.additiveConc, isoRatio: APP_STATE.channels.D.isoRatio }
        },
        gradientTable: APP_STATE.gradientTable,
        safetyMargin: APP_STATE.safetyMargin,
        bottleCapacity: APP_STATE.bottleCapacity,
        analysisStartTime: DOM.analysisStartTime ? DOM.analysisStartTime.value : '',
        activeMode: activeMode,
        purgeRatioType: document.getElementById('purge-ratio-type') ? document.getElementById('purge-ratio-type').value : 'method',
        washRatioType: document.getElementById('wash-ratio-type') ? document.getElementById('wash-ratio-type').value : 'method',
        purgeCustom: {
            A: parseFloat(document.getElementById('purge-custom-a').value) || 0,
            B: parseFloat(document.getElementById('purge-custom-b').value) || 0,
            C: parseFloat(document.getElementById('purge-custom-c').value) || 0,
            D: parseFloat(document.getElementById('purge-custom-d').value) || 0
        },
        washCustom: {
            A: parseFloat(document.getElementById('wash-custom-a').value) || 0,
            B: parseFloat(document.getElementById('wash-custom-b').value) || 0,
            C: parseFloat(document.getElementById('wash-custom-c').value) || 0,
            D: parseFloat(document.getElementById('wash-custom-d').value) || 0
        }
    };
    localStorage.setItem('chromaflow_state', JSON.stringify(stateCopy));
}

function loadSettings() {
    const saved = localStorage.getItem('chromaflow_state');
    if (!saved) return;
    try {
        const state = JSON.parse(saved);
        
        // Restore scalar values
        APP_STATE.flowRate = parseFloat(state.flowRate) || 1.0;
        APP_STATE.runTime = parseFloat(state.runTime) || 20.0;
        APP_STATE.purgeTime = parseInt(state.purgeTime) !== undefined ? parseInt(state.purgeTime) : 30;
        APP_STATE.washTime = parseInt(state.washTime) !== undefined ? parseInt(state.washTime) : 15;
        
        APP_STATE.inj = state.inj || APP_STATE.inj;
        APP_STATE.channels = state.channels || APP_STATE.channels;
        APP_STATE.gradientTable = state.gradientTable || APP_STATE.gradientTable;
        APP_STATE.safetyMargin = parseInt(state.safetyMargin) !== undefined ? parseInt(state.safetyMargin) : 15;
        APP_STATE.bottleCapacity = parseInt(state.bottleCapacity) || 1000;
        activeMode = state.activeMode || 'isocratic';
        
        // Update DOM inputs
        DOM.flowRate.value = APP_STATE.flowRate;
        DOM.runTime.value = APP_STATE.runTime;
        DOM.purgeTime.value = APP_STATE.purgeTime;
        DOM.washTime.value = APP_STATE.washTime;
        
        DOM.injBlank.value = APP_STATE.inj.blank;
        DOM.injStandard.value = APP_STATE.inj.standard;
        DOM.injSample.value = APP_STATE.inj.sample;
        DOM.injQc.value = APP_STATE.inj.qc;
        
        DOM.nameChA.value = APP_STATE.channels.A.name;
        DOM.nameChB.value = APP_STATE.channels.B.name;
        DOM.nameChC.value = APP_STATE.channels.C.name;
        DOM.nameChD.value = APP_STATE.channels.D.name;
        
        DOM.sliderA.value = APP_STATE.channels.A.isoRatio;
        DOM.sliderB.value = APP_STATE.channels.B.isoRatio;
        DOM.sliderC.value = APP_STATE.channels.C.isoRatio;
        DOM.sliderD.value = APP_STATE.channels.D.isoRatio;
        
        DOM.safetyMargin.value = APP_STATE.safetyMargin;
        DOM.bottleCapacity.value = APP_STATE.bottleCapacity;
        
        if (state.analysisStartTime && DOM.analysisStartTime) {
            DOM.analysisStartTime.value = state.analysisStartTime;
        }
        
        // Restore custom ratios
        const purgeRatioTypeEl = document.getElementById('purge-ratio-type');
        const purgeCustomRatiosEl = document.getElementById('purge-custom-ratios');
        if (state.purgeRatioType && purgeRatioTypeEl) {
            purgeRatioTypeEl.value = state.purgeRatioType;
            if (state.purgeRatioType === 'custom') {
                purgeCustomRatiosEl.classList.remove('hidden');
            } else {
                purgeCustomRatiosEl.classList.add('hidden');
            }
        }
        if (state.purgeCustom) {
            document.getElementById('purge-custom-a').value = state.purgeCustom.A;
            document.getElementById('purge-custom-b').value = state.purgeCustom.B;
            document.getElementById('purge-custom-c').value = state.purgeCustom.C;
            document.getElementById('purge-custom-d').value = state.purgeCustom.D;
        }

        const washRatioTypeEl = document.getElementById('wash-ratio-type');
        const washCustomRatiosEl = document.getElementById('wash-custom-ratios');
        if (state.washRatioType && washRatioTypeEl) {
            washRatioTypeEl.value = state.washRatioType;
            if (state.washRatioType === 'custom') {
                washCustomRatiosEl.classList.remove('hidden');
            } else {
                washCustomRatiosEl.classList.add('hidden');
            }
        }
        if (state.washCustom) {
            document.getElementById('wash-custom-a').value = state.washCustom.A;
            document.getElementById('wash-custom-b').value = state.washCustom.B;
            document.getElementById('wash-custom-c').value = state.washCustom.C;
            document.getElementById('wash-custom-d').value = state.washCustom.D;
        }

        // Restore mode tab
        if (activeMode === 'gradient') {
            DOM.modeIsocratic.classList.remove('active');
            DOM.modeGradient.classList.add('active');
            DOM.panelIsocratic.classList.remove('active');
            DOM.panelGradient.classList.add('active');
        } else {
            DOM.modeIsocratic.classList.add('active');
            DOM.modeGradient.classList.remove('active');
            DOM.panelIsocratic.classList.add('active');
            DOM.panelGradient.classList.remove('active');
        }
    } catch (e) {
        console.error("Failed to load state from localStorage: ", e);
    }
}

// --- 8. PROPORTIONAL SLIDER BALANCING (ISOCRATIC MODE) ---
function handleSliderChange(editedChannel, value) {
    lastEditedSlider = editedChannel;
    APP_STATE.channels[editedChannel].isoRatio = value;
    
    const channels = ['A', 'B', 'C', 'D'];
    const otherChannels = channels.filter(c => c !== editedChannel);
    
    // Current sum of other channels
    const sumOthers = otherChannels.reduce((sum, c) => sum + APP_STATE.channels[c].isoRatio, 0);
    const targetRemaining = 100 - value;
    
    if (sumOthers > 0) {
        // Distribute proportionally
        let runningSum = 0;
        otherChannels.forEach((c, idx) => {
            if (idx === otherChannels.length - 1) {
                // Ensure exact 100% total by putting residual in last channel
                APP_STATE.channels[c].isoRatio = Math.max(0, Math.min(100, targetRemaining - runningSum));
            } else {
                const share = Math.round((APP_STATE.channels[c].isoRatio / sumOthers) * targetRemaining);
                APP_STATE.channels[c].isoRatio = share;
                runningSum += share;
            }
        });
    } else {
        // If all others were 0, distribute equally
        const activeOthersCount = otherChannels.length;
        let runningSum = 0;
        otherChannels.forEach((c, idx) => {
            if (idx === otherChannels.length - 1) {
                APP_STATE.channels[c].isoRatio = Math.max(0, targetRemaining - runningSum);
            } else {
                const share = Math.round(targetRemaining / activeOthersCount);
                APP_STATE.channels[c].isoRatio = share;
                runningSum += share;
            }
        });
    }
    
    // Update slider DOMs & labels
    channels.forEach(c => {
        const slider = DOM[`slider${c}`];
        slider.value = APP_STATE.channels[c].isoRatio;
        DOM[`valIso${c}`].textContent = `${APP_STATE.channels[c].isoRatio}%`;
    });
    
    // Recalculate sum (should be exactly 100)
    const totalSum = channels.reduce((sum, c) => sum + APP_STATE.channels[c].isoRatio, 0);
    DOM.isoSumVal.textContent = `${totalSum}%`;
    
    if (totalSum !== 100) {
        DOM.isoSumBadge.classList.add('error');
    } else {
        DOM.isoSumBadge.classList.remove('error');
    }
    
    saveSettings();
    validateAndCalculateAll();
}

// --- 9. GRADIENT TABLE BUILDER & VALIDATION ---
function buildGradientTableUI() {
    DOM.gradTableBody.innerHTML = '';
    
    // Sort rows by time before rendering
    APP_STATE.gradientTable.sort((a, b) => a.time - b.time);
    
    APP_STATE.gradientTable.forEach((row, index) => {
        const tr = document.createElement('tr');
        tr.dataset.index = index;
        
        // Time cell
        const tdTime = document.createElement('td');
        const inputTime = document.createElement('input');
        inputTime.type = 'number';
        inputTime.step = '0.1';
        inputTime.min = '0';
        inputTime.max = '500';
        inputTime.value = row.time.toFixed(1);
        inputTime.className = 'grad-input-time';
        inputTime.addEventListener('change', (e) => updateGradientRow(index, 'time', parseFloat(e.target.value)));
        tdTime.appendChild(inputTime);
        tr.appendChild(tdTime);
        
        // Channel ratios cells (A, B, C, D)
        ['A', 'B', 'C', 'D'].forEach(ch => {
            const tdRatio = document.createElement('td');
            const inputRatio = document.createElement('input');
            inputRatio.type = 'number';
            inputRatio.min = '0';
            inputRatio.max = '100';
            inputRatio.step = '1';
            inputRatio.value = Math.round(row[ch]);
            inputRatio.className = `grad-input-${ch.toLowerCase()}`;
            inputRatio.addEventListener('change', (e) => updateGradientRow(index, ch, parseInt(e.target.value) || 0));
            tdRatio.appendChild(inputRatio);
            tr.appendChild(tdRatio);
        });
        
        // Action (delete) cell
        const tdAction = document.createElement('td');
        // Initial row (T=0) shouldn't be deleted easily
        if (index > 0) {
            const deleteBtn = document.createElement('button');
            deleteBtn.type = 'button';
            deleteBtn.className = 'delete-row-btn';
            deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
            deleteBtn.addEventListener('click', () => deleteGradientRow(index));
            tdAction.appendChild(deleteBtn);
        }
        tr.appendChild(tdAction);
        
        DOM.gradTableBody.appendChild(tr);
    });
}

function addGradientRow() {
    // Generate a default time step that is +1 min of the last row
    let nextTime = 0.0;
    let lastRow = { A: 100, B: 0, C: 0, D: 0 };
    
    if (APP_STATE.gradientTable.length > 0) {
        lastRow = APP_STATE.gradientTable[APP_STATE.gradientTable.length - 1];
        nextTime = parseFloat(lastRow.time) + 1.0;
    }
    
    APP_STATE.gradientTable.push({
        time: parseFloat(nextTime.toFixed(1)),
        A: lastRow.A,
        B: lastRow.B,
        C: lastRow.C,
        D: lastRow.D
    });
    
    saveSettings();
    buildGradientTableUI();
    validateAndCalculateAll();
}

function deleteGradientRow(index) {
    if (index === 0) return; // Keep initial T=0
    APP_STATE.gradientTable.splice(index, 1);
    saveSettings();
    buildGradientTableUI();
    validateAndCalculateAll();
}

function updateGradientRow(index, field, value) {
    if (isNaN(value)) value = 0;
    
    if (field === 'time') {
        value = Math.max(0, parseFloat(value.toFixed(2)));
    } else {
        value = Math.max(0, Math.min(100, parseInt(value)));
    }
    
    APP_STATE.gradientTable[index][field] = value;
    
    // Sort and rebuild on time changes to keep logical sequence
    if (field === 'time') {
        APP_STATE.gradientTable.sort((a, b) => a.time - b.time);
        saveSettings();
        buildGradientTableUI();
    } else {
        saveSettings();
    }
    
    validateAndCalculateAll();
}

function validateGradientTable() {
    let isValid = true;
    
    // Check if table is empty
    if (APP_STATE.gradientTable.length === 0) {
        isValid = false;
        return false;
    }
    
    // Initial row must be at time 0
    if (APP_STATE.gradientTable[0].time !== 0) {
        isValid = false;
    }
    
    // Check that each row sums to exactly 100%
    const rows = DOM.gradTableBody.querySelectorAll('tr');
    rows.forEach(tr => {
        const idx = parseInt(tr.dataset.index);
        const row = APP_STATE.gradientTable[idx];
        const sum = parseFloat(row.A) + parseFloat(row.B) + parseFloat(row.C) + parseFloat(row.D);
        
        if (Math.abs(sum - 100) > 0.05) {
            tr.classList.add('invalid-row');
            isValid = false;
        } else {
            tr.classList.remove('invalid-row');
        }
    });
    
    if (!isValid) {
        DOM.gradValidationError.classList.add('active');
    } else {
        DOM.gradValidationError.classList.remove('active');
    }
    
    return isValid;
}

function getPurgeComposition(interpolatedPoints) {
    const comp = { A: 0, B: 0, C: 0, D: 0 };
    const ratioTypeEl = document.getElementById('purge-ratio-type');
    const type = ratioTypeEl ? ratioTypeEl.value : 'method';
    
    if (type === 'method') {
        if (activeMode === 'isocratic') {
            ['A', 'B', 'C', 'D'].forEach(ch => { comp[ch] = APP_STATE.channels[ch].isoRatio; });
        } else {
            const firstPt = interpolatedPoints && interpolatedPoints.length > 0 ? interpolatedPoints[0] : { A: 100, B: 0, C: 0, D: 0 };
            ['A', 'B', 'C', 'D'].forEach(ch => { comp[ch] = firstPt[ch]; });
        }
    } else if (['A', 'B', 'C', 'D'].includes(type)) {
        comp[type] = 100;
    } else if (type === 'custom') {
        const valA = parseFloat(document.getElementById('purge-custom-a').value) || 0;
        const valB = parseFloat(document.getElementById('purge-custom-b').value) || 0;
        const valC = parseFloat(document.getElementById('purge-custom-c').value) || 0;
        const valD = parseFloat(document.getElementById('purge-custom-d').value) || 0;
        const sum = valA + valB + valC + valD;
        if (sum > 0) {
            comp.A = (valA / sum) * 100;
            comp.B = (valB / sum) * 100;
            comp.C = (valC / sum) * 100;
            comp.D = (valD / sum) * 100;
        } else {
            comp.A = 100;
        }
    }
    return comp;
}

function getWashComposition(interpolatedPoints) {
    const comp = { A: 0, B: 0, C: 0, D: 0 };
    const ratioTypeEl = document.getElementById('wash-ratio-type');
    const type = ratioTypeEl ? ratioTypeEl.value : 'method';
    
    if (type === 'method') {
        if (activeMode === 'isocratic') {
            ['A', 'B', 'C', 'D'].forEach(ch => { comp[ch] = APP_STATE.channels[ch].isoRatio; });
        } else {
            const lastPt = interpolatedPoints && interpolatedPoints.length > 0 ? interpolatedPoints[interpolatedPoints.length - 1] : { A: 100, B: 0, C: 0, D: 0 };
            ['A', 'B', 'C', 'D'].forEach(ch => { comp[ch] = lastPt[ch]; });
        }
    } else if (['A', 'B', 'C', 'D'].includes(type)) {
        comp[type] = 100;
    } else if (type === 'custom') {
        const valA = parseFloat(document.getElementById('wash-custom-a').value) || 0;
        const valB = parseFloat(document.getElementById('wash-custom-b').value) || 0;
        const valC = parseFloat(document.getElementById('wash-custom-c').value) || 0;
        const valD = parseFloat(document.getElementById('wash-custom-d').value) || 0;
        const sum = valA + valB + valC + valD;
        if (sum > 0) {
            comp.A = (valA / sum) * 100;
            comp.B = (valB / sum) * 100;
            comp.C = (valC / sum) * 100;
            comp.D = (valD / sum) * 100;
        } else {
            comp.B = 100;
        }
    }
    return comp;
}

// --- 10. REAL-TIME MATH ENGINE (INTEGRATION LOGIC) ---
function validateAndCalculateAll() {
    // 1. Gather instrument settings
    APP_STATE.flowRate = parseFloat(DOM.flowRate.value) || 1.0;
    APP_STATE.runTime = parseFloat(DOM.runTime.value) || 20.0;
    APP_STATE.purgeTime = parseFloat(DOM.purgeTime.value) || 0;
    APP_STATE.washTime = parseFloat(DOM.washTime.value) || 0;
    
    // 2. Gather sequence injections
    APP_STATE.inj.blank = parseInt(DOM.injBlank.value) || 0;
    APP_STATE.inj.standard = parseInt(DOM.injStandard.value) || 0;
    APP_STATE.inj.sample = parseInt(DOM.injSample.value) || 0;
    APP_STATE.inj.qc = parseInt(DOM.injQc.value) || 0;
    
    const totalInjections = APP_STATE.inj.blank + APP_STATE.inj.standard + APP_STATE.inj.sample + APP_STATE.inj.qc;
    DOM.totalInjectionsVal.textContent = totalInjections;
    
    // 3. Gather channel details
    APP_STATE.channels.A.name = DOM.nameChA.value.trim() || 'Kanal A';
    APP_STATE.channels.B.name = DOM.nameChB.value.trim() || 'Kanal B';
    APP_STATE.channels.C.name = DOM.nameChC.value.trim() || 'Kanal C';
    APP_STATE.channels.D.name = DOM.nameChD.value.trim() || 'Kanal D';
    
    updateChannelReferenceNames();
    
    // 4. Gather Safety & Bottle margins
    APP_STATE.safetyMargin = parseInt(DOM.safetyMargin.value) !== undefined ? parseInt(DOM.safetyMargin.value) : 15;
    APP_STATE.bottleCapacity = parseInt(DOM.bottleCapacity.value) || 1000;
    
    // 5. Conduct core integration calculations
    let isCalculationsValid = true;
    let netInjectionsVol = { A: 0, B: 0, C: 0, D: 0 };
    let netEquilibrationVol = { A: 0, B: 0, C: 0, D: 0 };
    let netWashVol = { A: 0, B: 0, C: 0, D: 0 };
    
    let interpolatedPoints = null;
    if (activeMode === 'gradient') {
        const isTableValid = validateGradientTable();
        if (!isTableValid) isCalculationsValid = false;
        if (isCalculationsValid) {
            interpolatedPoints = computeMethodSegments(APP_STATE.gradientTable, APP_STATE.runTime);
        }
    } else {
        const totalIsoSum = APP_STATE.channels.A.isoRatio + APP_STATE.channels.B.isoRatio + APP_STATE.channels.C.isoRatio + APP_STATE.channels.D.isoRatio;
        if (totalIsoSum !== 100) isCalculationsValid = false;
    }
    
    if (isCalculationsValid) {
        const purgeComp = getPurgeComposition(interpolatedPoints);
        const washComp = getWashComposition(interpolatedPoints);
        
        if (activeMode === 'isocratic') {
            ['A', 'B', 'C', 'D'].forEach(ch => {
                const ratio = APP_STATE.channels[ch].isoRatio / 100;
                
                // Volume per injection
                const volPerInj = APP_STATE.flowRate * APP_STATE.runTime * ratio;
                netInjectionsVol[ch] = volPerInj * totalInjections;
                
                // Equilibration volume
                netEquilibrationVol[ch] = APP_STATE.flowRate * APP_STATE.purgeTime * (purgeComp[ch] / 100);
                
                // Wash volume
                netWashVol[ch] = APP_STATE.flowRate * APP_STATE.washTime * (washComp[ch] / 100);
            });
        } else {
            // Gradient Mode
            ['A', 'B', 'C', 'D'].forEach(ch => {
                let singleInjVol = 0;
                for (let i = 0; i < interpolatedPoints.length - 1; i++) {
                    const ptA = interpolatedPoints[i];
                    const ptB = interpolatedPoints[i+1];
                    const duration = ptB.time - ptA.time;
                    const avgRatio = (ptA[ch] + ptB[ch]) / 200; // sum / 2 / 100
                    singleInjVol += APP_STATE.flowRate * duration * avgRatio;
                }
                netInjectionsVol[ch] = singleInjVol * totalInjections;
                
                // Equilibration volume
                netEquilibrationVol[ch] = APP_STATE.flowRate * APP_STATE.purgeTime * (purgeComp[ch] / 100);
                
                // Wash volume
                netWashVol[ch] = APP_STATE.flowRate * APP_STATE.washTime * (washComp[ch] / 100);
            });
        }
    }
    
    // 6. Aggregate volumes and update output displays
    if (isCalculationsValid) {
        let totalNetAll = 0;
        let totalSafetyAll = 0;
        let exceedsBottleCapacity = false;
        
        ['A', 'B', 'C', 'D'].forEach(ch => {
            const netVol = netInjectionsVol[ch] + netEquilibrationVol[ch] + netWashVol[ch];
            const safetyVol = netVol * (1 + APP_STATE.safetyMargin / 100);
            
            APP_STATE.results.channels[ch].consumedNet = netVol;
            APP_STATE.results.channels[ch].consumedSafety = safetyVol;
            
            // Bottle indicator logic
            // Assuming chemist starts with a FULL bottle of `bottleCapacity` volume
            const remaining = Math.max(0, APP_STATE.bottleCapacity - netVol);
            const remainingPct = Math.round((remaining / APP_STATE.bottleCapacity) * 100);
            APP_STATE.results.channels[ch].percentLeft = remainingPct;
            
            totalNetAll += netVol;
            totalSafetyAll += safetyVol;
            
            if (netVol > APP_STATE.bottleCapacity) {
                exceedsBottleCapacity = true;
            }
            
            // Update physical bottle UI values
            document.getElementById(`bottle-${ch.toLowerCase()}-used`).textContent = Math.round(netVol);
            document.getElementById(`bottle-${ch.toLowerCase()}-total`).textContent = APP_STATE.bottleCapacity;
            
            const bPercentEl = document.getElementById(`bottle-${ch.toLowerCase()}-percent`);
            const liquidEl = document.getElementById(`liquid-${ch.toLowerCase()}`);
            const channelWrapper = document.querySelector(`.bottle-visual-wrapper.ch-${ch.toLowerCase()}`);
            
            // Exclude completely unused channels from visuals
            const isUnused = (netVol === 0 && (activeMode === 'gradient' ? true : APP_STATE.channels[ch].isoRatio === 0));
            
            if (isUnused || APP_STATE.channels[ch].name.toLowerCase() === 'boş' || APP_STATE.channels[ch].name.toLowerCase() === 'empty') {
                channelWrapper.classList.add('empty-channel');
                liquidEl.style.height = `0%`;
                bPercentEl.textContent = '-';
            } else {
                channelWrapper.classList.remove('empty-channel');
                liquidEl.style.height = `${remainingPct}%`;
                
                if (netVol > APP_STATE.bottleCapacity) {
                    bPercentEl.textContent = currentLang === 'tr' ? 'BOŞALDI' : 'DRY';
                    bPercentEl.style.color = '#ef4444';
                    liquidEl.style.height = `0%`;
                } else {
                    bPercentEl.textContent = `${remainingPct}%`;
                    bPercentEl.style.color = '#ffffff';
                }
            }
        });
        
        APP_STATE.results.totalVolumeNet = totalNetAll;
        APP_STATE.results.totalVolumeSafety = totalSafetyAll;
        
        const totalDuration = (totalInjections * APP_STATE.runTime) + APP_STATE.purgeTime + APP_STATE.washTime;
        APP_STATE.results.totalTime = totalDuration;
        
        // Update text labels
        DOM.totalVolumeVal.textContent = `${totalNetAll.toFixed(1)} mL`;
        DOM.totalVolumeSafetyVal.textContent = t('vol-with-safety', { margin: APP_STATE.safetyMargin, vol: totalSafetyAll.toFixed(1) });
        
        DOM.totalTimeVal.textContent = `${totalDuration.toFixed(1)} ${t('time-minutes-short')}`;
        DOM.totalTimeHoursVal.textContent = formatDurationReadable(totalDuration);
        
        // Show/hide bottle warnings
        if (exceedsBottleCapacity) {
            DOM.bottleWarning.classList.remove('hidden');
        } else {
            DOM.bottleWarning.classList.add('hidden');
        }
        
        // Draw the visual gradient chart
        drawGradientChart();
        
        // Re-generate mixing protocol recipes
        generateMixingRecipe();
        
        // Update the estimated timeline and completion time
        updateTimelineCalculations();
        
    } else {
        // Fallback when calculation state is invalid
        DOM.totalVolumeVal.textContent = `--- mL`;
        DOM.totalVolumeSafetyVal.textContent = `--- mL`;
        DOM.totalTimeVal.textContent = `--- ${t('time-minutes-short')}`;
        DOM.totalTimeHoursVal.textContent = `---`;
    }
}

function formatDurationReadable(minutes) {
    const hrs = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (currentLang === 'tr') {
        if (hrs > 0) {
            return `${hrs} saat ${mins} dakika`;
        } else {
            return `${mins} dakika`;
        }
    } else {
        if (hrs > 0) {
            return `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ${mins} ${mins === 1 ? 'minute' : 'minutes'}`;
        } else {
            return `${mins} ${mins === 1 ? 'minute' : 'minutes'}`;
        }
    }
}

function updateTimelineCalculations() {
    const startTimeEl = document.getElementById('analysis-start-time');
    if (!startTimeEl) return;
    
    // Default to current time if no value is set
    if (!startTimeEl.value) {
        const now = new Date();
        // offset to local timezone format for datetime-local: YYYY-MM-DDTHH:MM
        const offset = now.getTimezoneOffset() * 60000;
        const localISOTime = new Date(now.getTime() - offset).toISOString().slice(0, 16);
        startTimeEl.value = localISOTime;
    }
    
    const startVal = new Date(startTimeEl.value);
    if (isNaN(startVal.getTime())) return;
    
    const purgeMin = parseFloat(DOM.purgeTime.value) || 0;
    const washMin = parseFloat(DOM.washTime.value) || 0;
    
    const totalInjections = parseInt(DOM.totalInjectionsVal.textContent) || 0;
    const runTimeMin = parseFloat(DOM.runTime.value) || 0;
    const injMin = totalInjections * runTimeMin;
    
    // Purge Stage
    const purgeStart = new Date(startVal.getTime());
    const purgeEnd = new Date(startVal.getTime() + purgeMin * 60000);
    
    // Injections Stage
    const injStart = new Date(purgeEnd.getTime());
    const injEnd = new Date(purgeEnd.getTime() + injMin * 60000);
    
    // Wash Stage
    const washStart = new Date(injEnd.getTime());
    const washEnd = new Date(injEnd.getTime() + washMin * 60000);
    
    // Update DOM texts
    document.getElementById('time-purge-start').textContent = formatTimelineTime(purgeStart);
    document.getElementById('time-purge-end').textContent = formatTimelineTime(purgeEnd);
    document.getElementById('dur-purge-val').textContent = `(${purgeMin} ${t('time-minutes-short')})`;
    
    document.getElementById('time-inj-start').textContent = formatTimelineTime(injStart);
    document.getElementById('time-inj-end').textContent = formatTimelineTime(injEnd);
    document.getElementById('dur-inj-val').textContent = `(${injMin} ${t('time-minutes-short')})`;
    
    document.getElementById('time-wash-start').textContent = formatTimelineTime(washStart);
    document.getElementById('time-wash-end').textContent = formatTimelineTime(washEnd);
    document.getElementById('dur-wash-val').textContent = `(${washMin} ${t('time-minutes-short')})`;
    
    // Total Completion Time
    const completionEl = document.getElementById('timeline-completion-val');
    if (completionEl) {
        completionEl.textContent = formatTimelineFull(washEnd);
    }
}

function formatTimelineTime(date) {
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
}

function formatTimelineFull(date) {
    const daysTr = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    
    const now = new Date();
    const isToday = date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    
    const tomorrow = new Date(now.getTime() + 86400000);
    const isTomorrow = date.getDate() === tomorrow.getDate() && date.getMonth() === tomorrow.getMonth() && date.getFullYear() === tomorrow.getFullYear();
    
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    
    let dayPrefix = '';
    if (currentLang === 'tr') {
        if (isToday) dayPrefix = 'Bugün';
        else if (isTomorrow) dayPrefix = 'Yarın';
        else dayPrefix = `${date.getDate()} ${getMonthNameTr(date.getMonth())} (${daysTr[date.getDay()]})`;
        return `${dayPrefix} saat ${hh}:${mm}`;
    } else {
        if (isToday) dayPrefix = 'Today';
        else if (isTomorrow) dayPrefix = 'Tomorrow';
        else dayPrefix = `${getMonthNameEn(date.getMonth())} ${date.getDate()} (${daysEn[date.getDay()]})`;
        return `${dayPrefix} at ${hh}:${mm}`;
    }
}

function getMonthNameTr(m) {
    const mNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    return mNames[m];
}

function getMonthNameEn(m) {
    const mNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return mNames[m];
}

/**
 * Normalizes and interpolates gradient points precisely within [0, RunTime]
 */
function computeMethodSegments(table, runTime) {
    const rawPoints = [...table].sort((a, b) => a.time - b.time);
    const result = [];
    
    // Ensure initial T = 0
    if (rawPoints[0].time > 0) {
        result.push({
            time: 0,
            A: rawPoints[0].A,
            B: rawPoints[0].B,
            C: rawPoints[0].C,
            D: rawPoints[0].D
        });
    }
    
    // Add all intermediate points that fall inside [0, RunTime]
    rawPoints.forEach(pt => {
        if (pt.time <= runTime) {
            result.push({ ...pt });
        }
    });
    
    // Ensure terminal point at T = RunTime
    const lastIncluded = result[result.length - 1];
    if (lastIncluded.time < runTime) {
        // Find if there is a next point in raw points to interpolate from
        const nextRaw = rawPoints.find(pt => pt.time > runTime);
        if (nextRaw) {
            const factor = (runTime - lastIncluded.time) / (nextRaw.time - lastIncluded.time);
            const interpPoint = { time: runTime };
            ['A', 'B', 'C', 'D'].forEach(ch => {
                interpPoint[ch] = lastIncluded[ch] + (nextRaw[ch] - lastIncluded[ch]) * factor;
            });
            result.push(interpPoint);
        } else {
            // Hold isocratic last point
            result.push({
                time: runTime,
                A: lastIncluded.A,
                B: lastIncluded.B,
                C: lastIncluded.C,
                D: lastIncluded.D
            });
        }
    }
    
    return result;
}

function updateChannelReferenceNames() {
    ['A', 'B', 'C', 'D'].forEach(ch => {
        const name = APP_STATE.channels[ch].name;
        // Update slider refs
        const labelEl = DOM[`refName${ch}`];
        if (labelEl) labelEl.textContent = `(${name})`;
        
        // Update bottle display names
        const bottleNameEl = DOM[`bottle${ch}Name`];
        if (bottleNameEl) bottleNameEl.textContent = name;
        
        // Update recipe option dropdown values
        const opt = DOM.recipeChannelSelect.querySelector(`option[value="${ch}"]`);
        if (opt) opt.textContent = `${currentLang === 'tr' ? 'Kanal' : 'Channel'} ${ch} (${name})`;
    });
}

// --- 11. DYNAMIC SVG GRADIENT PLOTTER ---
function drawGradientChart() {
    // Clear dynamic parts
    DOM.chartGrid.innerHTML = '';
    DOM.chartDots.innerHTML = '';
    DOM.chartAxes.innerHTML = '';
    
    const svgW = 500;
    const svgH = 250;
    const padL = 40;
    const padR = 20;
    const padT = 20;
    const padB = 30;
    
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    
    const runTime = APP_STATE.runTime;
    
    // Draw grid lines
    // Y-axis grid (Percentages: 0, 25, 50, 75, 100)
    for (let p = 0; p <= 100; p += 25) {
        const y = svgH - padB - (p / 100) * plotH;
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', padL);
        line.setAttribute('y1', y);
        line.setAttribute('x2', svgW - padR);
        line.setAttribute('y2', y);
        line.setAttribute('class', 'grid-line');
        DOM.chartGrid.appendChild(line);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', padL - 8);
        text.setAttribute('y', y + 3);
        text.setAttribute('text-anchor', 'end');
        text.setAttribute('class', 'axis-text');
        text.textContent = `${p}%`;
        DOM.chartGrid.appendChild(text);
    }
    
    // X-axis grid (Time segments: divided in 5 increments)
    const timeStep = runTime / 5;
    for (let i = 0; i <= 5; i++) {
        const tVal = i * timeStep;
        const x = padL + (tVal / runTime) * plotW;
        
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x);
        line.setAttribute('y1', padT);
        line.setAttribute('x2', x);
        line.setAttribute('y2', svgH - padB);
        line.setAttribute('class', 'grid-line');
        DOM.chartGrid.appendChild(line);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', svgH - padB + 15);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('class', 'axis-text');
        text.textContent = tVal.toFixed(1);
        DOM.chartGrid.appendChild(text);
    }
    
    // Draw axes
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', padL);
    xAxis.setAttribute('y1', svgH - padB);
    xAxis.setAttribute('x2', svgW - padR);
    xAxis.setAttribute('y2', svgH - padB);
    xAxis.setAttribute('class', 'chart-axis');
    DOM.chartAxes.appendChild(xAxis);
    
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', padL);
    yAxis.setAttribute('y1', padT);
    yAxis.setAttribute('x2', padL);
    yAxis.setAttribute('y2', svgH - padB);
    yAxis.setAttribute('class', 'chart-axis');
    DOM.chartAxes.appendChild(yAxis);
    
    // Build paths
    const channels = ['A', 'B', 'C', 'D'];
    let points = [];
    
    if (activeMode === 'isocratic') {
        // Flat horizontal lines
        points = [
            { time: 0, A: APP_STATE.channels.A.isoRatio, B: APP_STATE.channels.B.isoRatio, C: APP_STATE.channels.C.isoRatio, D: APP_STATE.channels.D.isoRatio },
            { time: runTime, A: APP_STATE.channels.A.isoRatio, B: APP_STATE.channels.B.isoRatio, C: APP_STATE.channels.C.isoRatio, D: APP_STATE.channels.D.isoRatio }
        ];
    } else {
        points = computeMethodSegments(APP_STATE.gradientTable, runTime);
    }
    
    channels.forEach(ch => {
        const pathEl = DOM[`pathCh${ch}`];
        
        // Hide completely unused channels from plot to avoid visual noise
        const isUnused = points.every(pt => pt[ch] === 0);
        if (isUnused || APP_STATE.channels[ch].name.toLowerCase() === 'boş' || APP_STATE.channels[ch].name.toLowerCase() === 'empty') {
            pathEl.setAttribute('d', '');
            return;
        }
        
        let dStr = '';
        points.forEach((pt, index) => {
            const x = padL + (pt.time / runTime) * plotW;
            const y = svgH - padB - (pt[ch] / 100) * plotH;
            
            if (index === 0) {
                dStr += `M ${x} ${y}`;
            } else {
                dStr += ` L ${x} ${y}`;
            }
            
            // Draw interactive dots at key gradient change points
            if (activeMode === 'gradient') {
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', x);
                circle.setAttribute('cy', y);
                circle.setAttribute('r', '4');
                circle.setAttribute('class', `chart-dot ch-${ch.toLowerCase()}`);
                
                // Add simple browser hovering title
                const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
                title.textContent = `Kanal ${ch}: ${pt[ch]}% (${pt.time.toFixed(1)} min)`;
                circle.appendChild(title);
                
                DOM.chartDots.appendChild(circle);
            }
        });
        
        pathEl.setAttribute('d', dStr);
    });
    
    // Update chart legend text based on channel names
    updateChartLegend();
}

function updateChartLegend() {
    DOM.chartLegendEl.innerHTML = '';
    ['A', 'B', 'C', 'D'].forEach(ch => {
        const name = APP_STATE.channels[ch].name;
        // Don't show legend for empty or unused channels
        if (name.toLowerCase() === 'boş' || name.toLowerCase() === 'empty') return;
        
        if (activeMode === 'isocratic' && APP_STATE.channels[ch].isoRatio === 0) return;
        
        const isUnused = (activeMode === 'gradient' && APP_STATE.gradientTable.every(row => row[ch] === 0));
        if (isUnused) return;
        
        const div = document.createElement('div');
        div.className = `legend-item ch-${ch.toLowerCase()}`;
        div.innerHTML = `<span class="dot"></span> <span>${ch}: ${name}</span>`;
        DOM.chartLegendEl.appendChild(div);
    });
}

// --- 12. MOBILE PHASE PREPARATION RECIPE BUILDER ---
function handleRecipeConfigChange() {
    const ch = DOM.recipeChannelSelect.value;
    const solvent = DOM.recipeSolventSelect.value;
    const additive = DOM.recipeAdditiveSelect.value;
    
    // Store in APP_STATE for preservation
    APP_STATE.channels[ch].solvent = solvent;
    APP_STATE.channels[ch].additive = additive;
    
    // Toggle concentration field display
    if (additive === 'none') {
        DOM.additiveConcGroup.style.display = 'none';
        APP_STATE.channels[ch].additiveConc = 0;
    } else {
        DOM.additiveConcGroup.style.display = 'flex';
        
        // Apply chemical defaults
        const addData = ADDITIVES_DATA[additive];
        DOM.additiveConcLabel.innerHTML = `<span data-i18n="recipe-add-conc">Katkı Oranı / Kons.</span>`;
        DOM.additiveUnitAddon.textContent = addData.unit === '%' ? '% (v/v)' : 'mM';
        
        // If additive changed, load its standard concentrations
        if (DOM.recipeAdditiveSelect.dataset.lastAdditive !== additive) {
            DOM.recipeAdditiveConc.value = addData.defaultConc;
            DOM.recipeAdditiveSelect.dataset.lastAdditive = additive;
        }
        
        APP_STATE.channels[ch].additiveConc = parseFloat(DOM.recipeAdditiveConc.value) || 0;
    }
    
    saveSettings();
    generateMixingRecipe();
}

function generateMixingRecipe() {
    const ch = DOM.recipeChannelSelect.value;
    const chanConfig = APP_STATE.channels[ch];
    
    // Find the needed preparation volume (safety vol)
    const prepVolume = Math.max(100, Math.ceil(APP_STATE.results.channels[ch].consumedSafety));
    
    DOM.recipeTargetTitle.textContent = t('recipe-for-channel', { channel: ch });
    DOM.recipeVolumeBadge.textContent = `${prepVolume} mL`;
    
    DOM.recipeStepsEl.innerHTML = '';
    DOM.recipeNotesEl.innerHTML = '';
    
    const solventKey = chanConfig.solvent;
    const solventName = SOLVENTS_DATA[solventKey][currentLang];
    const additiveKey = chanConfig.additive;
    const additiveData = ADDITIVES_DATA[additiveKey];
    const conc = chanConfig.additiveConc;
    
    let stepIndex = 1;
    
    // Case 1: Pure solvent (No additives)
    if (additiveKey === 'none') {
        addRecipeStep(stepIndex++, t('step-measure-solvent', { volume: prepVolume, solvent: solventName }));
    }
    
    // Case 2: Liquid Additives (FA, TFA, H3PO4)
    else if (additiveData && additiveData.state === 'liquid') {
        // Calculate additive volume
        // vol_add = prepVolume * (conc / 100)
        const volAdd = prepVolume * (conc / 100);
        let volAddStr = '';
        let unitStr = 'mL';
        
        if (volAdd < 1.0) {
            // Convert to microliters for pipette convenience
            volAddStr = Math.round(volAdd * 1000).toString();
            unitStr = 'µL';
        } else {
            volAddStr = volAdd.toFixed(2);
        }
        
        const volSolvent = (prepVolume - (unitStr === 'mL' ? volAdd : 0)).toFixed(0);
        
        addRecipeStep(stepIndex++, t('step-measure-solvent', { volume: volSolvent, solvent: solventName }));
        addRecipeStep(stepIndex++, t('step-add-liquid-additive', { volume: volAddStr, unit: unitStr, additive: additiveData.nameTr }));
    }
    
    // Case 3: Solid salts (Ammonium Acetate, Ammonium Formate)
    else if (additiveData && additiveData.state === 'solid') {
        // MW: g/mol, conc: mM (millimolar)
        // mass (g) = conc (M) * Vol (L) * MW
        const concM = conc / 1000;
        const volL = prepVolume / 1000;
        const mass = concM * volL * additiveData.mw;
        
        addRecipeStep(stepIndex++, t('step-weigh-solid', { mass: mass.toFixed(4), additive: additiveData.nameTr }));
        addRecipeStep(stepIndex++, t('step-dissolve-solid', { volume: Math.round(prepVolume * 0.8), additive: additiveData.nameTr }));
        addRecipeStep(stepIndex++, t('step-dilute-to-volume', { total_vol: prepVolume }));
        
        // Buffers always need 0.22um filtration
        addRecipeStep(stepIndex++, t('step-filter'));
    }
    
    // General final steps
    addRecipeStep(stepIndex++, t('step-mix-sonicate'));
    addRecipeStep(stepIndex++, t('step-label-bottle', { 
        channel: ch, 
        name: chanConfig.name, 
        date: new Date().toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US') 
    }));
    
    // Add Chemical Safety/Best practice notes
    const notesContainer = DOM.recipeNotesEl;
    if (solventKey === 'acn' || solventKey === 'MeOH') {
        notesContainer.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>${t('note-organic')}</span>`;
    } else if (solventKey === 'water' && additiveKey !== 'none') {
        notesContainer.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>${t('note-buffer-lifetime')}</span>`;
    } else {
        notesContainer.innerHTML = `<i class="fa-solid fa-flask"></i> <span>HPLC Grade solvents and high purity (>99.9%) reagents are highly recommended for clean chromatographic baselines.</span>`;
    }
}

function addRecipeStep(num, text) {
    const div = document.createElement('div');
    div.className = 'recipe-step-item';
    div.innerHTML = `<span class="num">${num}</span> <p>${text}</p>`;
    DOM.recipeStepsEl.appendChild(div);
}

// --- 13. PRINTABLE LAB REPORT COMPILER ---
function compilePrintReport() {
    const channels = ['A', 'B', 'C', 'D'];
    const totalInjections = APP_STATE.inj.blank + APP_STATE.inj.standard + APP_STATE.inj.sample + APP_STATE.inj.qc;
    const today = new Date().toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
    
    let chTableRows = '';
    channels.forEach(ch => {
        const name = APP_STATE.channels[ch].name;
        if (name.toLowerCase() === 'boş' || name.toLowerCase() === 'empty') return;
        
        const netVol = APP_STATE.results.channels[ch].consumedNet;
        const prepVol = APP_STATE.results.channels[ch].consumedSafety;
        
        if (netVol === 0 && activeMode === 'isocratic') return;
        
        chTableRows += `
            <tr>
                <td><strong>Kanal ${ch}</strong></td>
                <td>${name}</td>
                <td>${netVol.toFixed(1)} mL</td>
                <td><strong>${Math.ceil(prepVol)} mL</strong></td>
            </tr>
        `;
    });
    
    let methodDetailsHtml = '';
    if (activeMode === 'isocratic') {
        methodDetailsHtml = `
            <p><strong>Yöntem Tipi:</strong> İzokratik (Isocratic)</p>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Kanal A</th>
                        <th>Kanal B</th>
                        <th>Kanal C</th>
                        <th>Kanal D</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>%${APP_STATE.channels.A.isoRatio}</td>
                        <td>%${APP_STATE.channels.B.isoRatio}</td>
                        <td>%${APP_STATE.channels.C.isoRatio}</td>
                        <td>%${APP_STATE.channels.D.isoRatio}</td>
                    </tr>
                </tbody>
            </table>
        `;
    } else {
        let gradRows = '';
        APP_STATE.gradientTable.forEach(row => {
            gradRows += `
                <tr>
                    <td>${row.time.toFixed(1)} dak</td>
                    <td>%${Math.round(row.A)}</td>
                    <td>%${Math.round(row.B)}</td>
                    <td>%${Math.round(row.C)}</td>
                    <td>%${Math.round(row.D)}</td>
                </tr>
            `;
        });
        
        methodDetailsHtml = `
            <p><strong>Yöntem Tipi:</strong> Gradyan (Gradient)</p>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Zaman (dak)</th>
                        <th>%A</th>
                        <th>%B</th>
                        <th>%C</th>
                        <th>%D</th>
                    </tr>
                </thead>
                <tbody>
                    ${gradRows}
                </tbody>
            </table>
        `;
    }
    
    // Compile current channel recipe steps
    const activeRecipeCh = DOM.recipeChannelSelect.value;
    const activeRecipeSteps = DOM.recipeStepsEl.innerHTML;
    const activeRecipeNotes = DOM.recipeNotesEl.textContent;
    
    const htmlReport = `
        <div class="lab-report">
            <div class="report-header">
                <div class="report-logo">Chromaflow HPLC Report</div>
                <div class="report-meta">
                    <p><strong>Tarih:</strong> ${today}</p>
                    <p><strong>Sürüm:</strong> v1.0.0</p>
                </div>
            </div>
            
            <div class="report-title">HPLC MOBİL FAZ HAZIRLAMA VE TÜKETİM ANALİZ RAPORU</div>
            
            <div class="report-section">
                <div class="report-section-title">1. Genel Analiz Bilgileri</div>
                <div class="report-grid">
                    <div>
                        <p><strong>Akış Hızı (Flow Rate):</strong> ${APP_STATE.flowRate.toFixed(2)} mL/dak</p>
                        <p><strong>Analiz Süresi (Run Time):</strong> ${APP_STATE.runTime.toFixed(1)} dak</p>
                        <p><strong>Dengeleme Süresi (Purge Time):</strong> ${APP_STATE.purgeTime} dak</p>
                        <p><strong>Yıkama Süresi (Wash Time):</strong> ${APP_STATE.washTime} dak</p>
                    </div>
                    <div>
                        <p><strong>Toplam Enjeksiyon Sayısı:</strong> ${totalInjections} (Kör: ${APP_STATE.inj.blank}, Std: ${APP_STATE.inj.standard}, Numune: ${APP_STATE.inj.sample}, QC: ${APP_STATE.inj.qc})</p>
                        <p><strong>Toplam Çalışma Süresi:</strong> ${APP_STATE.results.totalTime.toFixed(1)} dak (${(APP_STATE.results.totalTime / 60).toFixed(1)} saat)</p>
                        <p><strong>Toplam Mobil Faz Tüketimi (Net):</strong> ${APP_STATE.results.totalVolumeNet.toFixed(1)} mL</p>
                        <p><strong>Güvenlik Payı (${APP_STATE.safetyMargin}%):</strong> ${APP_STATE.results.totalVolumeSafety.toFixed(1)} mL</p>
                    </div>
                </div>
            </div>
            
            <div class="report-section">
                <div class="report-section-title">2. Mobil Faz Kanal Tüketimleri</div>
                <table class="report-table">
                    <thead>
                        <tr>
                            <th>Kanal</th>
                            <th>Açıklama / Çözücü Tanımı</th>
                            <th>Net Tüketim</th>
                            <th>Önerilen Hazırlama Hacmi</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${chTableRows}
                    </tbody>
                </table>
            </div>
            
            <div class="report-section">
                <div class="report-section-title">3. Pompa Akış Yöntemi</div>
                ${methodDetailsHtml}
            </div>
            
            <div class="report-section">
                <div class="report-section-title">4. Seçili Kanal Hazırlama Tarifi (${activeRecipeCh})</div>
                <div class="report-card">
                    <p style="font-weight: bold; border-bottom: 1px solid #ccc; padding-bottom: 5px; margin-bottom: 10px;">
                        ${APP_STATE.channels[activeRecipeCh].name} - ${Math.ceil(APP_STATE.results.channels[activeRecipeCh].consumedSafety)} mL Hazırlama Adımları
                    </p>
                    <div>
                        ${activeRecipeSteps}
                    </div>
                    <div style="font-size: 8.5pt; color: #555; margin-top: 15px; border-top: 1px dashed #ccc; padding-top: 8px;">
                        <strong>Önemli Notlar:</strong> ${activeRecipeNotes}
                    </div>
                </div>
            </div>
            
            <div class="report-section" style="margin-top: 50px;">
                <table class="report-table" style="border: none;">
                    <tr style="border: none;">
                        <td style="border: none; width: 50%;">
                            <p><strong>Analist / İmza:</strong></p>
                            <br><br>
                            <p>____________________________</p>
                        </td>
                        <td style="border: none; width: 50%;">
                            <p><strong>Onaylayan / Tarih:</strong></p>
                            <br><br>
                            <p>____________________________</p>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    `;
    
    DOM.printLayoutContainer.innerHTML = htmlReport;
    window.print();
}

// --- 14. EVENT LISTENERS AND BINDINGS ---
function bindEvents() {
    // Language and Theme switches
    DOM.langBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });
    DOM.themeBtn.addEventListener('click', toggleTheme);
    
    // Scalar Inputs
    const scalarInputs = [
        DOM.flowRate, DOM.runTime, DOM.purgeTime, DOM.washTime,
        DOM.injBlank, DOM.injStandard, DOM.injSample, DOM.injQc,
        DOM.safetyMargin, DOM.bottleCapacity
    ];
    
    scalarInputs.forEach(input => {
        input.addEventListener('input', () => {
            saveSettings();
            validateAndCalculateAll();
        });
    });
    
    // Channel name inputs
    const nameInputs = [DOM.nameChA, DOM.nameChB, DOM.nameChC, DOM.nameChD];
    nameInputs.forEach(input => {
        input.addEventListener('input', () => {
            saveSettings();
            validateAndCalculateAll();
        });
    });
    
    // Mode switcher buttons
    DOM.modeIsocratic.addEventListener('click', () => {
        activeMode = 'isocratic';
        DOM.modeIsocratic.classList.add('active');
        DOM.modeGradient.classList.remove('active');
        DOM.panelIsocratic.classList.add('active');
        DOM.panelGradient.classList.remove('active');
        
        saveSettings();
        validateAndCalculateAll();
    });
    
    DOM.modeGradient.addEventListener('click', () => {
        activeMode = 'gradient';
        DOM.modeIsocratic.classList.remove('active');
        DOM.modeGradient.classList.add('active');
        DOM.panelIsocratic.classList.remove('active');
        DOM.panelGradient.classList.add('active');
        
        saveSettings();
        validateAndCalculateAll();
    });
    
    // Isocratic ranges
    DOM.sliderA.addEventListener('input', (e) => handleSliderChange('A', parseInt(e.target.value)));
    DOM.sliderB.addEventListener('input', (e) => handleSliderChange('B', parseInt(e.target.value)));
    DOM.sliderC.addEventListener('input', (e) => handleSliderChange('C', parseInt(e.target.value)));
    DOM.sliderD.addEventListener('input', (e) => handleSliderChange('D', parseInt(e.target.value)));
    
    // Add Row Gradient
    DOM.addGradRowBtn.addEventListener('click', addGradientRow);
    
    // Recipe selectors change
    DOM.recipeChannelSelect.addEventListener('change', () => {
        const ch = DOM.recipeChannelSelect.value;
        const config = APP_STATE.channels[ch];
        
        DOM.recipeSolventSelect.value = config.solvent;
        DOM.recipeAdditiveSelect.value = config.additive;
        DOM.recipeAdditiveConc.value = config.additiveConc;
        
        handleRecipeConfigChange();
    });
    
    DOM.recipeSolventSelect.addEventListener('change', handleRecipeConfigChange);
    DOM.recipeAdditiveSelect.addEventListener('change', handleRecipeConfigChange);
    DOM.recipeAdditiveConc.addEventListener('input', handleRecipeConfigChange);
    
    // Purge/Wash Ratio Type Change listeners
    const purgeRatioType = document.getElementById('purge-ratio-type');
    const purgeCustomRatios = document.getElementById('purge-custom-ratios');
    if (purgeRatioType) {
        purgeRatioType.addEventListener('change', () => {
            if (purgeRatioType.value === 'custom') {
                purgeCustomRatios.classList.remove('hidden');
            } else {
                purgeCustomRatios.classList.add('hidden');
            }
            saveSettings();
            validateAndCalculateAll();
        });
    }
    
    const washRatioType = document.getElementById('wash-ratio-type');
    const washCustomRatios = document.getElementById('wash-custom-ratios');
    if (washRatioType) {
        washRatioType.addEventListener('change', () => {
            if (washRatioType.value === 'custom') {
                washCustomRatios.classList.remove('hidden');
            } else {
                washCustomRatios.classList.add('hidden');
            }
            saveSettings();
            validateAndCalculateAll();
        });
    }
    
    // Custom Ratio Inputs change triggers
    const customRatioInputs = [
        'purge-custom-a', 'purge-custom-b', 'purge-custom-c', 'purge-custom-d',
        'wash-custom-a', 'wash-custom-b', 'wash-custom-c', 'wash-custom-d'
    ];
    customRatioInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => {
                saveSettings();
                validateAndCalculateAll();
            });
        }
    });

    // Analysis start time input change listener
    if (DOM.analysisStartTime) {
        DOM.analysisStartTime.addEventListener('input', () => {
            saveSettings();
            updateTimelineCalculations();
        });
        DOM.analysisStartTime.addEventListener('change', () => {
            saveSettings();
            updateTimelineCalculations();
        });
    }

    // Print report trigger
    DOM.printReportBtn.addEventListener('click', compilePrintReport);
    
    // Profile Sidebar Open/Close Events
    const sidebar = document.getElementById('profile-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const openBtn = document.getElementById('profile-sidebar-btn');
    const closeBtn = document.getElementById('sidebar-close-btn');
    const saveProfileBtn = document.getElementById('save-profile-btn');
    const saveMethodBtn = document.getElementById('save-method-btn');
    const exportDbBtn = document.getElementById('export-db-btn');
    const importDbTriggerBtn = document.getElementById('import-db-trigger-btn');
    const importDbFile = document.getElementById('import-db-file');
    
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            renderMethodsList();
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Profile save
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', saveAnalystProfile);
    }
    
    // Method save
    if (saveMethodBtn) {
        saveMethodBtn.addEventListener('click', saveCurrentMethodToLibrary);
    }
    
    // Backup export
    if (exportDbBtn) {
        exportDbBtn.addEventListener('click', exportMethodDatabase);
    }
    
    // Backup import trigger
    if (importDbTriggerBtn) {
        importDbTriggerBtn.addEventListener('click', () => importDbFile.click());
    }
    
    // Backup file change
    if (importDbFile) {
        importDbFile.addEventListener('change', handleDatabaseImport);
    }
}

// --- 15. PROFILE & METHOD LIBRARY ENGINE ---
const PROFILE_STATE = {
    analystName: "Ömerül Faruk",
    analystDept: "Analitik Ar-Ge",
    methods: []
};

function initProfileManager() {
    // Load profile name and department from storage
    const storedName = localStorage.getItem('chromaflow_analyst_name');
    const storedDept = localStorage.getItem('chromaflow_analyst_dept');
    const storedMethods = localStorage.getItem('chromaflow_methods');
    
    if (storedName) PROFILE_STATE.analystName = storedName;
    if (storedDept) PROFILE_STATE.analystDept = storedDept;
    
    if (storedMethods) {
        try {
            PROFILE_STATE.methods = JSON.parse(storedMethods);
        } catch (e) {
            console.error("Failed to parse saved methods: ", e);
            PROFILE_STATE.methods = [];
        }
    }
    
    // Sync profile values to Sidebar inputs
    const nameInput = document.getElementById('profile-name');
    const deptInput = document.getElementById('profile-dept');
    if (nameInput) nameInput.value = PROFILE_STATE.analystName;
    if (deptInput) deptInput.value = PROFILE_STATE.analystDept;
    
    // Update Header Display Name
    updateHeaderProfileName();
}

function updateHeaderProfileName() {
    const headerNameEl = document.getElementById('header-profile-name');
    if (headerNameEl) {
        const shortName = PROFILE_STATE.analystName.split(' ')[0];
        headerNameEl.textContent = shortName || (currentLang === 'tr' ? 'Misafir' : 'Guest');
    }
}

function saveAnalystProfile() {
    const nameInput = document.getElementById('profile-name');
    const deptInput = document.getElementById('profile-dept');
    
    if (nameInput) {
        PROFILE_STATE.analystName = nameInput.value.trim() || (currentLang === 'tr' ? 'Misafir Analist' : 'Guest Analyst');
        localStorage.setItem('chromaflow_analyst_name', PROFILE_STATE.analystName);
    }
    if (deptInput) {
        PROFILE_STATE.analystDept = deptInput.value.trim() || 'Laboratory';
        localStorage.setItem('chromaflow_analyst_dept', PROFILE_STATE.analystDept);
    }
    
    updateHeaderProfileName();
    alert(t('alert-success-profile'));
}

function saveCurrentMethodToLibrary() {
    const nameInput = document.getElementById('new-method-name');
    const notesInput = document.getElementById('new-method-notes');
    
    if (!nameInput || !nameInput.value.trim()) {
        alert(currentLang === 'tr' ? 'Lütfen bir metot adı girin!' : 'Please enter a method name!');
        return;
    }
    
    const methodName = nameInput.value.trim();
    const methodNotes = notesInput ? notesInput.value.trim() : '';
    const today = new Date().toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US');
    
    // Deep copy APP_STATE configurations
    const methodState = {
        flowRate: APP_STATE.flowRate,
        runTime: APP_STATE.runTime,
        purgeTime: APP_STATE.purgeTime,
        washTime: APP_STATE.washTime,
        inj: { ...APP_STATE.inj },
        channels: {
            A: { ...APP_STATE.channels.A },
            B: { ...APP_STATE.channels.B },
            C: { ...APP_STATE.channels.C },
            D: { ...APP_STATE.channels.D }
        },
        gradientTable: APP_STATE.gradientTable.map(row => ({ ...row })),
        safetyMargin: APP_STATE.safetyMargin,
        bottleCapacity: APP_STATE.bottleCapacity,
        purgeRatioType: document.getElementById('purge-ratio-type') ? document.getElementById('purge-ratio-type').value : 'method',
        washRatioType: document.getElementById('wash-ratio-type') ? document.getElementById('wash-ratio-type').value : 'method',
        purgeCustom: {
            A: parseFloat(document.getElementById('purge-custom-a').value) || 0,
            B: parseFloat(document.getElementById('purge-custom-b').value) || 0,
            C: parseFloat(document.getElementById('purge-custom-c').value) || 0,
            D: parseFloat(document.getElementById('purge-custom-d').value) || 0
        },
        washCustom: {
            A: parseFloat(document.getElementById('wash-custom-a').value) || 0,
            B: parseFloat(document.getElementById('wash-custom-b').value) || 0,
            C: parseFloat(document.getElementById('wash-custom-c').value) || 0,
            D: parseFloat(document.getElementById('wash-custom-d').value) || 0
        }
    };
    
    const newMethod = {
        id: 'method_' + Date.now(),
        name: methodName,
        notes: methodNotes,
        date: today,
        mode: activeMode,
        analyst: PROFILE_STATE.analystName,
        dept: PROFILE_STATE.analystDept,
        state: methodState
    };
    
    PROFILE_STATE.methods.push(newMethod);
    localStorage.setItem('chromaflow_methods', JSON.stringify(PROFILE_STATE.methods));
    
    // Clear inputs
    nameInput.value = '';
    if (notesInput) notesInput.value = '';
    
    renderMethodsList();
    alert(t('alert-success-method'));
}

function renderMethodsList() {
    const listContainer = document.getElementById('saved-methods-list');
    if (!listContainer) return;
    
    listContainer.innerHTML = '';
    
    if (PROFILE_STATE.methods.length === 0) {
        const placeholder = document.createElement('div');
        placeholder.style.textAlign = 'center';
        placeholder.style.color = 'var(--text-muted)';
        placeholder.style.fontSize = '0.8rem';
        placeholder.style.padding = '1.5rem';
        placeholder.textContent = currentLang === 'tr' 
            ? 'Kütüphanede henüz kayıtlı metot yok.' 
            : 'No methods saved in library yet.';
        listContainer.appendChild(placeholder);
        return;
    }
    
    // Sort methods by date/timestamp descending
    const sorted = [...PROFILE_STATE.methods].reverse();
    
    sorted.forEach(method => {
        const card = document.createElement('div');
        card.className = 'method-card';
        
        const typeBadgeText = method.mode === 'isocratic' 
            ? (currentLang === 'tr' ? 'İzokratik' : 'Isocratic')
            : 'Gradient';
            
        card.innerHTML = `
            <div class="method-card-header">
                <span class="method-name-label" title="${method.name}">${method.name}</span>
                <span class="method-type-badge ${method.mode}">${typeBadgeText}</span>
            </div>
            <div class="method-details-row">
                <span><i class="fa-solid fa-gauge-high"></i> ${method.state.flowRate.toFixed(2)} mL/m</span>
                <span><i class="fa-solid fa-stopwatch"></i> ${method.state.runTime.toFixed(1)} min</span>
                <span><i class="fa-solid fa-list-ol"></i> Inj: ${method.state.inj.blank + method.state.inj.standard + method.state.inj.sample + method.state.inj.qc}</span>
            </div>
            <div class="method-card-footer">
                <span class="method-analyst-info">${method.analyst} (${method.date})</span>
                <div class="method-card-actions">
                    <button class="btn-card-action load" title="${currentLang === 'tr' ? 'Metodu Yükle' : 'Load Method'}"><i class="fa-solid fa-folder-open"></i></button>
                    <button class="btn-card-action delete" title="${currentLang === 'tr' ? 'Metodu Sil' : 'Delete Method'}"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </div>
        `;
        
        // Load listener
        const loadBtn = card.querySelector('.btn-card-action.load');
        loadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(t('alert-unsaved'))) {
                loadMethodFromLibrary(method.id);
            }
        });
        
        // Delete listener
        const deleteBtn = card.querySelector('.btn-card-action.delete');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(t('alert-delete-confirm'))) {
                deleteMethodFromLibrary(method.id);
            }
        });
        
        // Card click itself also loads the method
        card.addEventListener('click', () => {
            if (confirm(t('alert-unsaved'))) {
                loadMethodFromLibrary(method.id);
            }
        });
        
        listContainer.appendChild(card);
    });
}

function loadMethodFromLibrary(id) {
    const method = PROFILE_STATE.methods.find(m => m.id === id);
    if (!method) return;
    
    const state = method.state;
    
    // Copy scalar states
    APP_STATE.flowRate = state.flowRate;
    APP_STATE.runTime = state.runTime;
    APP_STATE.purgeTime = state.purgeTime !== undefined ? state.purgeTime : 30;
    APP_STATE.washTime = state.washTime !== undefined ? state.washTime : 15;
    APP_STATE.inj = { ...state.inj };
    APP_STATE.channels = {
        A: { ...state.channels.A },
        B: { ...state.channels.B },
        C: { ...state.channels.C },
        D: { ...state.channels.D }
    };
    APP_STATE.gradientTable = state.gradientTable.map(row => ({ ...row }));
    APP_STATE.safetyMargin = state.safetyMargin !== undefined ? state.safetyMargin : 15;
    APP_STATE.bottleCapacity = state.bottleCapacity || 1000;
    
    activeMode = method.mode;
    
    // Restore UI Inputs
    DOM.flowRate.value = APP_STATE.flowRate;
    DOM.runTime.value = APP_STATE.runTime;
    DOM.purgeTime.value = APP_STATE.purgeTime;
    DOM.washTime.value = APP_STATE.washTime;
    
    DOM.injBlank.value = APP_STATE.inj.blank;
    DOM.injStandard.value = APP_STATE.inj.standard;
    DOM.injSample.value = APP_STATE.inj.sample;
    DOM.injQc.value = APP_STATE.inj.qc;
    
    DOM.nameChA.value = APP_STATE.channels.A.name;
    DOM.nameChB.value = APP_STATE.channels.B.name;
    DOM.nameChC.value = APP_STATE.channels.C.name;
    DOM.nameChD.value = APP_STATE.channels.D.name;
    
    DOM.sliderA.value = APP_STATE.channels.A.isoRatio;
    DOM.sliderB.value = APP_STATE.channels.B.isoRatio;
    DOM.sliderC.value = APP_STATE.channels.C.isoRatio;
    DOM.sliderD.value = APP_STATE.channels.D.isoRatio;
    
    DOM.safetyMargin.value = APP_STATE.safetyMargin;
    DOM.bottleCapacity.value = APP_STATE.bottleCapacity;
    
    // Restore custom ratios
    const purgeRatioTypeEl = document.getElementById('purge-ratio-type');
    const purgeCustomRatiosEl = document.getElementById('purge-custom-ratios');
    if (state.purgeRatioType && purgeRatioTypeEl) {
        purgeRatioTypeEl.value = state.purgeRatioType;
        if (state.purgeRatioType === 'custom') {
            purgeCustomRatiosEl.classList.remove('hidden');
        } else {
            purgeCustomRatiosEl.classList.add('hidden');
        }
    }
    if (state.purgeCustom) {
        document.getElementById('purge-custom-a').value = state.purgeCustom.A;
        document.getElementById('purge-custom-b').value = state.purgeCustom.B;
        document.getElementById('purge-custom-c').value = state.purgeCustom.C;
        document.getElementById('purge-custom-d').value = state.purgeCustom.D;
    }

    const washRatioTypeEl = document.getElementById('wash-ratio-type');
    const washCustomRatiosEl = document.getElementById('wash-custom-ratios');
    if (state.washRatioType && washRatioTypeEl) {
        washRatioTypeEl.value = state.washRatioType;
        if (state.washRatioType === 'custom') {
            washCustomRatiosEl.classList.remove('hidden');
        } else {
            washCustomRatiosEl.classList.add('hidden');
        }
    }
    if (state.washCustom) {
        document.getElementById('wash-custom-a').value = state.washCustom.A;
        document.getElementById('wash-custom-b').value = state.washCustom.B;
        document.getElementById('wash-custom-c').value = state.washCustom.C;
        document.getElementById('wash-custom-d').value = state.washCustom.D;
    }

    // Switch tabs UI
    if (activeMode === 'gradient') {
        DOM.modeIsocratic.classList.remove('active');
        DOM.modeGradient.classList.add('active');
        DOM.panelIsocratic.classList.remove('active');
        DOM.panelGradient.classList.add('active');
    } else {
        DOM.modeIsocratic.classList.add('active');
        DOM.modeGradient.classList.remove('active');
        DOM.panelIsocratic.classList.add('active');
        DOM.panelGradient.classList.remove('active');
    }
    
    // Re-trigger proportional labels for sliders
    ['A', 'B', 'C', 'D'].forEach(c => {
        DOM[`valIso${c}`].textContent = `${APP_STATE.channels[c].isoRatio}%`;
    });
    const totalSum = ['A', 'B', 'C', 'D'].reduce((sum, c) => sum + APP_STATE.channels[c].isoRatio, 0);
    DOM.isoSumVal.textContent = `${totalSum}%`;
    
    // Rebuild gradient table builder
    buildGradientTableUI();
    
    // Calculate and trigger plot redraws
    validateAndCalculateAll();
    
    // Close sidebar
    document.getElementById('profile-sidebar').classList.remove('active');
    document.getElementById('sidebar-overlay').classList.remove('active');
}

function deleteMethodFromLibrary(id) {
    PROFILE_STATE.methods = PROFILE_STATE.methods.filter(m => m.id !== id);
    localStorage.setItem('chromaflow_methods', JSON.stringify(PROFILE_STATE.methods));
    renderMethodsList();
}

// --- 16. DATABASE EXPORT / IMPORT ENGINE ---
function exportMethodDatabase() {
    const payload = {
        software: "Chromaflow",
        version: "1.0.0",
        exportDate: new Date().toISOString(),
        analystName: PROFILE_STATE.analystName,
        analystDept: PROFILE_STATE.analystDept,
        methods: PROFILE_STATE.methods
    };
    
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `chromaflow_methods_backup_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function handleDatabaseImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.software !== "Chromaflow" || !Array.isArray(data.methods)) {
                alert(currentLang === 'tr' ? 'Geçersiz yedek dosyası formatı!' : 'Invalid backup file format!');
                return;
            }
            
            // Merge or overwrite? Let's merge based on ID to avoid duplicate backups
            let importCount = 0;
            data.methods.forEach(importedMethod => {
                const existingIdx = PROFILE_STATE.methods.findIndex(m => m.id === importedMethod.id);
                if (existingIdx !== -1) {
                    PROFILE_STATE.methods[existingIdx] = importedMethod; // Overwrite
                } else {
                    PROFILE_STATE.methods.push(importedMethod); // Insert new
                    importCount++;
                }
            });
            
            localStorage.setItem('chromaflow_methods', JSON.stringify(PROFILE_STATE.methods));
            renderMethodsList();
            
            alert(t('alert-import-success', { count: data.methods.length }));
            
            // Clear file input
            event.target.value = '';
            
        } catch (err) {
            console.error("Failed to parse imported database file: ", err);
            alert(currentLang === 'tr' ? 'Dosya okunurken hata oluştu!' : 'Error reading backup file!');
        }
    };
    reader.readAsText(file);
}

