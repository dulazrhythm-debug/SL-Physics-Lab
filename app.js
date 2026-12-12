let lang = "si";
let currentView = "home"; // "home" | "list" | "detail"
let selectedPracticalId = PRACTICALS_43[0].id;
let vernierCm = 2.34;
let draggingVernier = false;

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

function showView(viewName) {
  currentView = viewName;
  dom.homeView.classList.toggle("active", viewName === "home");
  dom.listView.classList.toggle("active", viewName === "list");
  dom.detailView.classList.toggle("active", viewName === "detail");
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function getSelectedPractical() {
  return PRACTICALS_43.find((p) => p.id === selectedPracticalId) || PRACTICALS_43[0];
}

function populateUnitFilter() {
  const prev = dom.unitFilter.value;
  const units = Array.from(new Set(PRACTICALS_43.map((p) => p.unit[lang])));
  dom.unitFilter.innerHTML = `<option value="ALL">${UI_TEXT[lang].allUnits}</option>`;
  units.forEach((u) => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    dom.unitFilter.appendChild(opt);
  });
  if (units.includes(prev)) dom.unitFilter.value = prev;
}

function renderListGrid() {
  const t = UI_TEXT[lang];
  const q = dom.searchInput.value.trim().toLowerCase();
  const unitVal = dom.unitFilter.value;

  const filtered = PRACTICALS_43.filter((p) => {
    const matchUnit = unitVal === "ALL" || p.unit[lang] === unitVal;
    const label = `${String(p.num).padStart(2, "0")} ${p.name.si} ${p.name.en}`.toLowerCase();
    const matchQuery = !q || label.includes(q);
    return matchUnit && matchQuery;
  });

  dom.practicalsGrid.innerHTML = "";
  filtered.forEach((p) => {
    const card = document.createElement("article");
    card.className = "p-card";
    const statusHtml = p.has2D
      ? `<span class="tag-ready">● ${t.simReadyBadge}</span>`
      : `<span class="tag-queued">◐ ${t.simQueuedBadge}</span>`;

    card.innerHTML = `
      <div>
        <div class="p-card-top">
          <span>#${String(p.num).padStart(2, "0")} · ${p.unit[lang]}</span>
          ${statusHtml}
        </div>
        <h3>${p.name[lang]}</h3>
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

function drawVernier2D() {
  const clamped = Math.max(0, Math.min(6.0, Number(vernierCm.toFixed(2))));
  const hundredths = Math.round(clamped * 100);
  const msrCm = (Math.floor(hundredths / 10) / 10).toFixed(1);
  const vsd = hundredths % 10;
  const vsdAdd = (vsd * 0.01).toFixed(2);

  dom.mainReadingTitle.textContent =
    lang === "si" ? "මැනූ විෂ්කම්භය / ඝනකම (Final Reading)" : "MEASURED READING (LC = 0.01 cm)";
  dom.mainReadingVal.textContent = `${clamped.toFixed(2)} cm`;

  dom.subReadings.innerHTML = `
    <div class="reading-box">
      <small>${lang === "si" ? "ප්‍රධාන පරිමාණය (MSR)" : "Main Scale (MSR)"}</small>
      <strong>${msrCm} cm</strong>
    </div>
    <div class="reading-box">
      <small>${lang === "si" ? "සමපාත වර්නියර් කොටස (VSD)" : "Coinciding Vernier Div (VSD)"}</small>
      <strong>${vsd} (+${vsdAdd} cm)</strong>
    </div>
  `;

  const ctx = dom.simCanvas.getContext("2d");
  const w = dom.simCanvas.width;
  const h = dom.simCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  const leftPad = 65;
  const pxPerCm = 115;
  const jawX = leftPad + clamped * pxPerCm;

  // Sample cylinder between fixed jaw and movable jaw
  ctx.fillStyle = "rgba(56, 189, 248, 0.18)";
  ctx.fillRect(leftPad, 44, Math.max(0, jawX - leftPad), 52);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(leftPad, 44, Math.max(0, jawX - leftPad), 52);

  // Main scale
  const mainY = 108;
  ctx.fillStyle = "#182944";
  ctx.fillRect(leftPad - 20, mainY, 7.5 * pxPerCm, 38);
  ctx.strokeStyle = "#3b5378";
  ctx.strokeRect(leftPad - 20, mainY, 7.5 * pxPerCm, 38);

  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  for (let mm = 0; mm <= 70; mm++) {
    const x = leftPad + (mm / 10) * pxPerCm;
    const major = mm % 10 === 0;
    const half = mm % 5 === 0 && !major;
    ctx.strokeStyle = major ? "#f8fafc" : "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(x, mainY);
    ctx.lineTo(x, mainY + (major ? 18 : half ? 13 : 8));
    ctx.stroke();
    if (major) {
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText(`${mm / 10}`, x, mainY + 31);
    }
  }

  // Vernier scale (10 VSD = 9 MSD)
  const vSpan = 0.9 * pxPerCm;
  const vY = mainY + 46;
  ctx.fillStyle = "#14263f";
  ctx.fillRect(jawX, vY, vSpan, 38);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(jawX, vY, vSpan, 38);

  ctx.font = "10px sans-serif";
  for (let v = 0; v <= 10; v++) {
    const vx = jawX + (v / 10) * vSpan;
    const match = v === vsd && v < 10;
    ctx.strokeStyle = match ? "#4ade80" : "#cbd5e1";
    ctx.lineWidth = match ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo(vx, vY + 38);
    ctx.lineTo(vx, vY + 38 - (v % 5 === 0 ? 15 : 10));
    ctx.stroke();
    if (v % 2 === 0 || match) {
      ctx.fillStyle = match ? "#4ade80" : "#94a3b8";
      ctx.fillText(`${v}`, vx, vY + 13);
    }
    ctx.lineWidth = 1;
  }

  // Controls
  dom.simControls.innerHTML = "";
  const wrap = document.createElement("label");
  wrap.className = "slider-wrap";
  wrap.innerHTML = `
    <span>${lang === "si" ? "හනුව සකසන්න" : "Adjust Jaw"}: ${clamped.toFixed(2)} cm</span>
    <input type="range" min="0" max="6" step="0.01" value="${clamped.toFixed(2)}" />
  `;
  const range = wrap.querySelector("input");
  range.addEventListener("input", (e) => {
    vernierCm = parseFloat(e.target.value);
    drawVernier2D();
  });
  dom.simControls.appendChild(wrap);

  const randBtn = document.createElement("button");
  randBtn.type = "button";
  randBtn.className = "action-btn";
  randBtn.textContent = lang === "si" ? "අලුත් වස්තුවක්" : "New Sample";
  randBtn.addEventListener("click", () => {
    vernierCm = Number(((Math.floor(Math.random() * 540) + 25) / 100).toFixed(2));
    drawVernier2D();
  });
  dom.simControls.appendChild(randBtn);
}

function drawQueuedPlaceholder(p) {
  dom.simToolbarHint.textContent =
    lang === "si" ? "2D SIMULATION — ඊළඟ BATCH එකේදී එක් කෙරේ" : "2D SIMULATION — QUEUED FOR NEXT BATCH";
  dom.mainReadingTitle.textContent = lang === "si" ? "2D SIMULATION තත්ත්වය" : "2D LAB STATUS";
  dom.mainReadingVal.textContent =
    lang === "si" ? "නිවැරදි උපකරණ සහ පියවර සූදානම්" : "Accurate Apparatus & Steps Ready";
  dom.subReadings.innerHTML = `
    <div class="reading-box">
      <small>${lang === "si" ? "ප්‍රතිපත්තිය" : "PRINCIPLE"}</small>
      <strong>${p.aim[lang]}</strong>
    </div>
  `;
  dom.simControls.innerHTML = "";

  const ctx = dom.simCanvas.getContext("2d");
  const w = dom.simCanvas.width;
  const h = dom.simCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`#${String(p.num).padStart(2, "0")} · ${p.name[lang]}`, w / 2, h / 2 - 12);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "13px sans-serif";
  ctx.fillText(
    lang === "si"
      ? "වැරදි උපකරණ නොදී සැබෑ 2D simulation එක පියවරෙන් පියවර මෙහි සම්පූර්ණ කෙරේ."
      : "Authentic 2D apparatus for this practical is queued without fake/inaccurate parts.",
    w / 2,
    h / 2 + 16
  );
}

function renderDetail() {
  const t = UI_TEXT[lang];
  const p = getSelectedPractical();

  dom.backToListBtn.textContent = t.backToList;
  dom.detailBadge.textContent = `PRACTICAL #${String(p.num).padStart(2, "0")}`;
  dom.detailUnit.textContent = p.unit[lang];
  dom.detailTitle.textContent = p.name[lang];
  dom.detailAim.textContent = p.aim[lang];
  dom.apparatusHeading.textContent = t.apparatusHeading;
  dom.guardHeading.textContent = t.guardHeading;
  dom.procedureHeading.textContent = t.procedureHeading;
  dom.simControlsTitle.textContent = t.simControlsTitle;

  dom.apparatusList.innerHTML = p.apparatus[lang].map((item) => `<li>${item}</li>`).join("");
  dom.guardList.innerHTML = p.guards[lang].map((item) => `<li>${item}</li>`).join("");
  dom.procedureList.innerHTML = p.procedure[lang].map((step) => `<li>${step}</li>`).join("");

  if (p.has2D === "vernier") {
    dom.simToolbarHint.textContent =
      lang === "si" ? "2D CANVAS මත කෙලින්ම DRAG කරන්න" : "DRAG DIRECTLY ON 2D CANVAS";
    drawVernier2D();
  } else {
    drawQueuedPlaceholder(p);
  }
}

function render() {
  const t = UI_TEXT[lang];
  document.documentElement.lang = lang;
  dom.languageBtn.textContent = t.langBtn;
  dom.brandSubtitle.textContent = t.brandSub;
  dom.goPracticalsTopBtn.textContent = t.navPracticals;
  dom.heroEyebrow.textContent = t.heroEyebrow;
  dom.heroHeading.innerHTML = t.heroHeading;
  dom.heroDesc.textContent = t.heroDesc;
  dom.openPracticalsBtn.textContent = t.openPracticalsBtn;
  dom.card1Title.textContent = t.card1Title;
  dom.card1Desc.textContent = t.card1Desc;
  dom.card2Title.textContent = t.card2Title;
  dom.card2Desc.textContent = t.card2Desc;
  dom.card3Title.textContent = t.card3Title;
  dom.card3Desc.textContent = t.card3Desc;
  dom.backHomeBtn.textContent = t.backHome;
  dom.listHeading.textContent = t.listHeading;
  dom.listSubheading.textContent = t.listSubheading;
  dom.searchInput.placeholder = t.searchPlaceholder;
  dom.footerText.textContent = t.footerText;

  populateUnitFilter();
  if (currentView === "list") renderListGrid();
  if (currentView === "detail") renderDetail();
}

function setVernierFromClientX(clientX) {
  const p = getSelectedPractical();
  if (p.has2D !== "vernier") return;
  const rect = dom.simCanvas.getBoundingClientRect();
  const scaleX = dom.simCanvas.width / rect.width;
  const x = (clientX - rect.left) * scaleX;
  const leftPad = 65;
  const pxPerCm = 115;
  vernierCm = Math.max(0, Math.min(6.0, Number(((x - leftPad) / pxPerCm).toFixed(2))));
  drawVernier2D();
}

dom.simCanvas.addEventListener("pointerdown", (e) => {
  draggingVernier = true;
  dom.simCanvas.setPointerCapture(e.pointerId);
  setVernierFromClientX(e.clientX);
});
dom.simCanvas.addEventListener("pointermove", (e) => {
  if (!draggingVernier) return;
  setVernierFromClientX(e.clientX);
});
dom.simCanvas.addEventListener("pointerup", () => {
  draggingVernier = false;
});

dom.homeLogoBtn.addEventListener("click", () => showView("home"));
dom.backHomeBtn.addEventListener("click", () => showView("home"));
dom.goPracticalsTopBtn.addEventListener("click", () => showView("list"));
dom.openPracticalsBtn.addEventListener("click", () => showView("list"));
dom.backToListBtn.addEventListener("click", () => showView("list"));
dom.searchInput.addEventListener("input", renderListGrid);
dom.unitFilter.addEventListener("change", renderListGrid);

dom.languageBtn.addEventListener("click", () => {
  lang = lang === "si" ? "en" : "si";
  render();
});

render();
