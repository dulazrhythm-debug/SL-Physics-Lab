let lang = "si";
let currentView = "home";
let selectedPracticalId =
  typeof PRACTICALS_43 !== "undefined" && PRACTICALS_43.length
    ? PRACTICALS_43[0].id
    : "p01-vernier-caliper";

let draggingCanvas = false;

const dom = {
  homeView: document.getElementById("homeView"),
  listView: document.getElementById("listView"),
  detailView: document.getElementById("detailView"),
  homeLogoBtn: document.getElementById("homeLogoBtn"),
  goPracticalsTopBtn: document.getElementById("goPracticalsTopBtn"),
  openPracticalsBtn: document.getElementById("openPracticalsBtn"),
  backHomeBtn: document.getElementById("backHomeBtn"),
  backToListBtn: document.getElementById("backToListBtn"),
  languageBtn: document.getElementById("languageBtn"),
  creatorCreditPill: document.getElementById("creatorCreditPill"),
  brandSubtitle: document.getElementById("brandSubtitle"),
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroHeading: document.getElementById("heroHeading"),
  heroDesc: document.getElementById("heroDesc"),
  card1Title: document.getElementById("card1Title"),
  card1Desc: document.getElementById("card1Desc"),
  card2Title: document.getElementById("card2Title"),
  card2Desc: document.getElementById("card2Desc"),
  card3Title: document.getElementById("card3Title"),
  card3Desc: document.getElementById("card3Desc"),
  listHeading: document.getElementById("listHeading"),
  listSubheading: document.getElementById("listSubheading"),
  searchInput: document.getElementById("searchInput"),
  unitFilter: document.getElementById("unitFilter"),
  practicalsGrid: document.getElementById("practicalsGrid"),
  detailBadge: document.getElementById("detailBadge"),
  detailUnit: document.getElementById("detailUnit"),
  detailTitle: document.getElementById("detailTitle"),
  detailAim: document.getElementById("detailAim"),
  apparatusHeading: document.getElementById("apparatusHeading"),
  apparatusList: document.getElementById("apparatusList"),
  guardHeading: document.getElementById("guardHeading"),
  guardList: document.getElementById("guardList"),
  procedureHeading: document.getElementById("procedureHeading"),
  procedureList: document.getElementById("procedureList"),
  simToolbarTitle: document.getElementById("simToolbarTitle"),
  simToolbarHint: document.getElementById("simToolbarHint"),
  simCanvas: document.getElementById("simCanvas"),
  mainReadingTitle: document.getElementById("mainReadingTitle"),
  mainReadingVal: document.getElementById("mainReadingVal"),
  subReadings: document.getElementById("subReadings"),
  simControlsTitle: document.getElementById("simControlsTitle"),
  simControls: document.getElementById("simControls"),
  footerText: document.getElementById("footerText")
};

function getList() {
  return typeof PRACTICALS_43 !== "undefined" && Array.isArray(PRACTICALS_43)
    ? PRACTICALS_43
    : [];
}

function getLabModule(practical) {
  if (!practical) return null;
  const labs = window.PRACTICAL_2D_LABS || {};
  const key = practical.labKey || practical.id;
  return labs[key] || null;
}

function getText() {
  if (typeof UI_TEXT !== "undefined" && UI_TEXT[lang]) return UI_TEXT[lang];
  return {
    langBtn: lang === "si" ? "English" : "සිංහල",
    brandSub: "NIE G.C.E. A/L PRACTICALS · 43",
    creatorBadge: "Created by Dulen Sathmira · SL PHYSICS LAB",
    navPracticals: "Practicals (43)",
    heroEyebrow: "G.C.E. ADVANCED LEVEL · NIE PHYSICS",
    heroHeading: "All <span>43</span> Practicals with Accurate Apparatus &amp; 2D Hands-On Lab",
    heroDesc: "NIE G.C.E. A/L Physics Practicals in Sinhala and English.",
    openPracticalsBtn: "Go to Practicals (43) →",
    card1Title: "01. 43 Practicals",
    card1Desc: "Organized by NIE units.",
    card2Title: "02. Accurate Apparatus",
    card2Desc: "Clear apparatus & misconception notes.",
    card3Title: "03. 2D Hands-On Lab",
    card3Desc: "Drag directly on canvas.",
    backHome: "← Home",
    listHeading: "NIE A/L Physics Practicals (01 – 43)",
    listSubheading: "Select a practical to view apparatus, procedure, and 2D lab.",
    searchPlaceholder: "Search practical...",
    allUnits: "All Units",
    openBtn: "Open Lab →",
    simReadyBadge: "2D Ready",
    simQueuedBadge: "2D Next Batch",
    backToList: "← All 43 Practicals",
    apparatusHeading: "Required Apparatus",
    guardHeading: "Accuracy & Misconception Guard",
    procedureHeading: "Step-by-Step Procedure",
    simControlsTitle: "Controls",
    footerText: "SL PHYSICS LAB · Created by Dulen Sathmira · NIE G.C.E. A/L Physics Practicals"
  };
}

function getLabUiBridge() {
  return {
    hintEl: dom.simToolbarHint,
    mainTitleEl: dom.mainReadingTitle,
    mainValEl: dom.mainReadingVal,
    subReadingsEl: dom.subReadings,
    controlsEl: dom.simControls,
    redraw: () => renderActiveLab()
  };
}

function showView(viewName) {
  currentView = viewName;
  if (dom.homeView) dom.homeView.classList.toggle("active", viewName === "home");
  if (dom.listView) dom.listView.classList.toggle("active", viewName === "list");
  if (dom.detailView) dom.detailView.classList.toggle("active", viewName === "detail");
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function getSelectedPractical() {
  const list = getList();
  return list.find((p) => p.id === selectedPracticalId) || list[0] || null;
}

function populateUnitFilter() {
  if (!dom.unitFilter) return;
  const t = getText();
  const list = getList();
  const prev = dom.unitFilter.value;
  const units = Array.from(new Set(list.map((p) => p.unit[lang] || p.unit.en)));
  dom.unitFilter.innerHTML = `<option value="ALL">${t.allUnits}</option>`;
  units.forEach((u) => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    dom.unitFilter.appendChild(opt);
  });
  if (units.includes(prev)) dom.unitFilter.value = prev;
}

function renderListGrid() {
  if (!dom.practicalsGrid) return;
  const t = getText();
  const list = getList();
  const q = dom.searchInput ? dom.searchInput.value.trim().toLowerCase() : "";
  const unitVal = dom.unitFilter ? dom.unitFilter.value : "ALL";

  const filtered = list.filter((p) => {
    const uName = p.unit[lang] || p.unit.en;
    const matchUnit = unitVal === "ALL" || uName === unitVal;
    const label = `${String(p.num).padStart(2, "0")} ${p.name.si || ""} ${p.name.en || ""}`.toLowerCase();
    const matchQuery = !q || label.includes(q);
    return matchUnit && matchQuery;
  });

  dom.practicalsGrid.innerHTML = "";
  filtered.forEach((p) => {
    const card = document.createElement("article");
    card.className = "p-card";
    const isReady = Boolean(getLabModule(p));
    const statusHtml = isReady
      ? `<span class="tag-ready">● ${t.simReadyBadge}</span>`
      : `<span class="tag-queued">◐ ${t.simQueuedBadge}</span>`;

    card.innerHTML = `
      <div>
        <div class="p-card-top">
          <span>#${String(p.num).padStart(2, "0")} · ${p.unit[lang] || p.unit.en}</span>
          ${statusHtml}
        </div>
        <h3>${p.name[lang] || p.name.en}</h3>
      </div>
      <button type="button" class="p-card-btn">${t.openBtn}</button>
    `;

    card.querySelector(".p-card-btn").addEventListener("click", () => {
      selectedPracticalId = p.id;
      showView("detail");
    });

    dom.practicalsGrid.appendChild(card);
  });
}

function drawQueuedPlaceholder(p) {
  if (!dom.simCanvas) return;
  const ctx = dom.simCanvas.getContext("2d");
  const w = dom.simCanvas.width;
  const h = dom.simCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  if (dom.simToolbarHint) {
    dom.simToolbarHint.textContent =
      lang === "si" ? "2D SIMULATION — ඊළඟ BATCH එකේදී එක් කෙරේ" : "2D SIMULATION — QUEUED FOR NEXT BATCH";
  }
  if (dom.mainReadingTitle) {
    dom.mainReadingTitle.textContent = lang === "si" ? "2D SIMULATION තත්ත්වය" : "2D LAB STATUS";
  }
  if (dom.mainReadingVal) {
    dom.mainReadingVal.textContent =
      lang === "si" ? "නිවැරදි උපකරණ සහ පියවර සූදානම්" : "Accurate Apparatus & Steps Ready";
  }
  if (dom.subReadings) {
    dom.subReadings.innerHTML = `
      <div class="reading-box">
        <small>${lang === "si" ? "ප්‍රතිපත්තිය" : "PRINCIPLE"}</small>
        <strong>${p.aim[lang] || p.aim.en}</strong>
      </div>
    `;
  }
  if (dom.simControls) dom.simControls.innerHTML = "";

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`#${String(p.num).padStart(2, "0")} · ${p.name[lang] || p.name.en}`, w / 2, h / 2 - 12);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "13px sans-serif";
  ctx.fillText(
    lang === "si"
      ? `මෙම ප්‍රායෝගිකයේ 2D simulation එක labs/${p.id}.js file එකෙන් එක් කෙරේ.`
      : `Interactive 2D simulation for this practical is added via labs/${p.id}.js.`,
    w / 2,
    h / 2 + 16
  );
}

function renderActiveLab() {
  const p = getSelectedPractical();
  if (!p || !dom.simCanvas) return;

  const labModule = getLabModule(p);
  if (labModule && typeof labModule.render === "function") {
    const ctx = dom.simCanvas.getContext("2d");
    labModule.render(ctx, dom.simCanvas, lang, getLabUiBridge());
  } else {
    drawQueuedPlaceholder(p);
  }
}

function renderDetail() {
  const t = getText();
  const p = getSelectedPractical();
  if (!p) return;

  if (dom.backToListBtn) dom.backToListBtn.textContent = t.backToList;
  if (dom.detailBadge) dom.detailBadge.textContent = `PRACTICAL #${String(p.num).padStart(2, "0")}`;
  if (dom.detailUnit) dom.detailUnit.textContent = p.unit[lang] || p.unit.en;
  if (dom.detailTitle) dom.detailTitle.textContent = p.name[lang] || p.name.en;
  if (dom.detailAim) dom.detailAim.textContent = p.aim[lang] || p.aim.en;
  if (dom.apparatusHeading) dom.apparatusHeading.textContent = t.apparatusHeading;
  if (dom.guardHeading) dom.guardHeading.textContent = t.guardHeading;
  if (dom.procedureHeading) dom.procedureHeading.textContent = t.procedureHeading;
  if (dom.simControlsTitle) dom.simControlsTitle.textContent = t.simControlsTitle;

  const appItems = p.apparatus[lang] || p.apparatus.en;
  const guardItems = p.guards[lang] || p.guards.en;
  const procItems = p.procedure[lang] || p.procedure.en;

  if (dom.apparatusList) dom.apparatusList.innerHTML = appItems.map((item) => `<li>${item}</li>`).join("");
  if (dom.guardList) dom.guardList.innerHTML = guardItems.map((item) => `<li>${item}</li>`).join("");
  if (dom.procedureList) dom.procedureList.innerHTML = procItems.map((step) => `<li>${step}</li>`).join("");

  renderActiveLab();
}

function render() {
  const t = getText();
  document.documentElement.lang = lang;
  if (dom.creatorCreditPill) dom.creatorCreditPill.textContent = t.creatorBadge;
  if (dom.languageBtn) dom.languageBtn.textContent = t.langBtn;
  if (dom.brandSubtitle) dom.brandSubtitle.textContent = t.brandSub;
  if (dom.goPracticalsTopBtn) dom.goPracticalsTopBtn.textContent = t.navPracticals;
  if (dom.heroEyebrow) dom.heroEyebrow.textContent = t.heroEyebrow;
  if (dom.heroHeading) dom.heroHeading.innerHTML = t.heroHeading;
  if (dom.heroDesc) dom.heroDesc.textContent = t.heroDesc;
  if (dom.openPracticalsBtn) dom.openPracticalsBtn.textContent = t.openPracticalsBtn;
  if (dom.card1Title) dom.card1Title.textContent = t.card1Title;
  if (dom.card1Desc) dom.card1Desc.textContent = t.card1Desc;
  if (dom.card2Title) dom.card2Title.textContent = t.card2Title;
  if (dom.card2Desc) dom.card2Desc.textContent = t.card2Desc;
  if (dom.card3Title) dom.card3Title.textContent = t.card3Title;
  if (dom.card3Desc) dom.card3Desc.textContent = t.card3Desc;
  if (dom.backHomeBtn) dom.backHomeBtn.textContent = t.backHome;
  if (dom.listHeading) dom.listHeading.textContent = t.listHeading;
  if (dom.listSubheading) dom.listSubheading.textContent = t.listSubheading;
  if (dom.searchInput) dom.searchInput.placeholder = t.searchPlaceholder;
  if (dom.footerText) dom.footerText.textContent = t.footerText;

  populateUnitFilter();
  if (currentView === "list") renderListGrid();
  if (currentView === "detail") renderDetail();
}

function handleCanvasPointer(clientX) {
  if (!dom.simCanvas) return;
  const p = getSelectedPractical();
  const labModule = getLabModule(p);
  if (!labModule || typeof labModule.onDragX !== "function") return;

  const rect = dom.simCanvas.getBoundingClientRect();
  if (!rect.width) return;
  const scaleX = dom.simCanvas.width / rect.width;
  const x = (clientX - rect.left) * scaleX;
  labModule.onDragX(x, lang, getLabUiBridge());
}

if (dom.simCanvas) {
  dom.simCanvas.addEventListener("pointerdown", (e) => {
    draggingCanvas = true;
    dom.simCanvas.setPointerCapture(e.pointerId);
    handleCanvasPointer(e.clientX);
  });
  dom.simCanvas.addEventListener("pointermove", (e) => {
    if (!draggingCanvas) return;
    handleCanvasPointer(e.clientX);
  });
  dom.simCanvas.addEventListener("pointerup", () => {
    draggingCanvas = false;
  });
}

if (dom.homeLogoBtn) dom.homeLogoBtn.addEventListener("click", () => showView("home"));
if (dom.backHomeBtn) dom.backHomeBtn.addEventListener("click", () => showView("home"));
if (dom.goPracticalsTopBtn) dom.goPracticalsTopBtn.addEventListener("click", () => showView("list"));
if (dom.openPracticalsBtn) dom.openPracticalsBtn.addEventListener("click", () => showView("list"));
if (dom.backToListBtn) dom.backToListBtn.addEventListener("click", () => showView("list"));
if (dom.searchInput) dom.searchInput.addEventListener("input", renderListGrid);
if (dom.unitFilter) dom.unitFilter.addEventListener("change", renderListGrid);

if (dom.languageBtn) {
  dom.languageBtn.addEventListener("click", () => {
    lang = lang === "si" ? "en" : "si";
    render();
  });
}

render();
