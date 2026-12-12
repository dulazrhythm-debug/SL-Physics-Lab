let lang = "si";
let currentView = "list";
let selectedPracticalId =
  typeof PRACTICALS_43 !== "undefined" && PRACTICALS_43.length
    ? PRACTICALS_43[0].id
    : "p01-vernier-caliper";

const vernierState = {
  mode: "external",
  jawCm: 2.34,
  trueSample: {
    external: 2.48,
    internal: 1.64,
    depth: 3.25
  }
};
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

function getList() {
  return typeof PRACTICALS_43 !== "undefined" && Array.isArray(PRACTICALS_43)
    ? PRACTICALS_43
    : [];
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

function ensureCreatorCredit() {
  const t = getText();
  let pill = document.getElementById("creatorCreditPill");
  const topActions = document.querySelector(".top-actions");
  if (!pill && topActions) {
    pill = document.createElement("span");
    pill.id = "creatorCreditPill";
    pill.className = "credit-pill";
    topActions.prepend(pill);
  }
  if (pill) pill.textContent = t.creatorBadge;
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
    const statusHtml = p.has2D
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

function getModeLabel(mode) {
  const map = {
    external: { si: "බාහිර හනු — සිලින්ඩර විෂ්කම්භය", en: "External Jaws — Cylinder Diameter" },
    internal: { si: "අභ්‍යන්තර හනු — බට අභ්‍යන්තර විෂ්කම්භය", en: "Internal Jaws — Hollow Pipe Bore" },
    depth: { si: "ගැඹුර මනින කූර — කෝප්ප ගැඹුර", en: "Depth Rod — Vessel Inner Depth" }
  };
  return (map[mode] && map[mode][lang]) || mode;
}

function drawScales(ctx, leftPad, pxPerCm, jawX, vsd) {
  const mainY = 145;
  ctx.fillStyle = "#182944";
  ctx.fillRect(leftPad - 20, mainY, 7.5 * pxPerCm, 36);
  ctx.strokeStyle = "#47628a";
  ctx.strokeRect(leftPad - 20, mainY, 7.5 * pxPerCm, 36);

  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  for (let mm = 0; mm <= 70; mm++) {
    const x = leftPad + (mm / 10) * pxPerCm;
    const major = mm % 10 === 0;
    const half = mm % 5 === 0 && !major;
    ctx.strokeStyle = major ? "#f8fafc" : "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(x, mainY);
    ctx.lineTo(x, mainY + (major ? 17 : half ? 12 : 8));
    ctx.stroke();
    if (major) {
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText(`${mm / 10}`, x, mainY + 29);
    }
  }

  const vSpan = 0.9 * pxPerCm;
  const vY = mainY + 44;
  ctx.fillStyle = "#13243d";
  ctx.fillRect(jawX, vY, vSpan, 36);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(jawX, vY, vSpan, 36);

  ctx.font = "10px sans-serif";
  for (let v = 0; v <= 10; v++) {
    const vx = jawX + (v / 10) * vSpan;
    const match = v === vsd && v < 10;
    ctx.strokeStyle = match ? "#4ade80" : "#cbd5e1";
    ctx.lineWidth = match ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo(vx, vY + 36);
    ctx.lineTo(vx, vY + 36 - (v % 5 === 0 ? 14 : 9));
    ctx.stroke();
    if (v % 2 === 0 || match) {
      ctx.fillStyle = match ? "#4ade80" : "#94a3b8";
      ctx.fillText(`${v}`, vx, vY + 13);
    }
    ctx.lineWidth = 1;
  }
}

function drawVernier2D() {
  if (!dom.simCanvas) return;
  const clamped = Math.max(0, Math.min(6.0, Number(vernierState.jawCm.toFixed(2))));
  const hundredths = Math.round(clamped * 100);
  const msrCm = (Math.floor(hundredths / 10) / 10).toFixed(1);
  const vsd = hundredths % 10;
  const vsdAdd = (vsd * 0.01).toFixed(2);
  const targetTrue = vernierState.trueSample[vernierState.mode];
  const isTouching = Math.abs(clamped - targetTrue) <= 0.02;

  dom.mainReadingTitle.textContent = `${getModeLabel(vernierState.mode)} · LC = 0.01 cm`;
  dom.mainReadingVal.innerHTML = `${clamped.toFixed(2)} cm <span style="font-size:13px;color:${
    isTouching ? "#4ade80" : "#94a3b8"
  }">(${
    isTouching
      ? lang === "si"
        ? "නිවැරදි ස්පර්ශය! පාඨාංකය ගත හැක"
        : "Proper contact! Ready to read"
      : lang === "si"
      ? "වස්තුවට ස්පර්ශ වන තෙක් චලනය කරන්න"
      : "Move until contacting object"
  })</span>`;

  dom.subReadings.innerHTML = `
    <div class="reading-box">
      <small>${lang === "si" ? "ප්‍රධාන පරිමාණය (MSR)" : "Main Scale (MSR)"}</small>
      <strong>${msrCm} cm</strong>
    </div>
    <div class="reading-box">
      <small>${lang === "si" ? "සමපාත වර්නියර් කොටස (VSD)" : "Coinciding Vernier Div (VSD)"}</small>
      <strong>${vsd} (+${vsdAdd} cm)</strong>
    </div>
    <div class="reading-box">
      <small>${lang === "si" ? "ස්ථාවර වස්තු මිනුම" : "Fixed Object Actual Size"}</small>
      <strong>${targetTrue.toFixed(2)} cm</strong>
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

  if (vernierState.mode === "external") {
    const cylW = vernierState.trueSample.external * pxPerCm;
    const cylH = 66;
    const cylY = 44;

    const grad = ctx.createLinearGradient(0, cylY, 0, cylY + cylH);
    grad.addColorStop(0, "#56708f");
    grad.addColorStop(0.35, "#93b4d8");
    grad.addColorStop(0.75, "#3e5570");
    grad.addColorStop(1, "#27374b");

    ctx.fillStyle = grad;
    ctx.fillRect(leftPad, cylY, cylW, cylH);
    ctx.strokeStyle = "#bae6fd";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(leftPad, cylY, cylW, cylH);

    ctx.fillStyle = "#475569";
    ctx.fillRect(leftPad - 12, 22, 12, 118);
    ctx.fillStyle = isTouching ? "#4ade80" : "#38bdf8";
    ctx.fillRect(jawX - 10, 22, 10, 118);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "si"
        ? `ලෝහ සිලින්ඩරය (${vernierState.trueSample.external.toFixed(2)} cm)`
        : `Metal Cylinder (${vernierState.trueSample.external.toFixed(2)} cm)`,
      leftPad + cylW / 2,
      cylY + cylH / 2 + 4
    );

    drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
  } else if (vernierState.mode === "internal") {
    const innerSpan = vernierState.trueSample.internal * pxPerCm;
    const wallW = 28;
    const pipeY = 42;
    const pipeH = 72;

    ctx.fillStyle = "#475569";
    ctx.fillRect(leftPad - wallW, pipeY, wallW, pipeH);
    ctx.fillRect(leftPad + innerSpan, pipeY, wallW, pipeH);
    ctx.strokeStyle = "#94a3b8";
    ctx.strokeRect(leftPad - wallW, pipeY, wallW, pipeH);
    ctx.strokeRect(leftPad + innerSpan, pipeY, wallW, pipeH);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(leftPad, pipeY + 10, innerSpan, pipeH - 20);
    ctx.setLineDash([]);

    ctx.fillStyle = "#64748b";
    ctx.fillRect(leftPad, pipeY + 14, 10, 26);
    ctx.fillStyle = isTouching ? "#4ade80" : "#38bdf8";
    ctx.fillRect(Math.max(leftPad, jawX - 10), pipeY + 14, 10, 26);

    ctx.fillStyle = "#bae6fd";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      lang === "si"
        ? `අභ්‍යන්තර කුහරය (${vernierState.trueSample.internal.toFixed(2)} cm)`
        : `Inner Bore (${vernierState.trueSample.internal.toFixed(2)} cm)`,
      leftPad + innerSpan / 2,
      pipeY + 31
    );

    drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
  } else {
    const vesselX = 360;
    const vesselW = 170;
    const wallT = 12;
    const rimY = 56;
    const pxPerDepthCm = 24;
    const trueDepthPx = vernierState.trueSample.depth * pxPerDepthCm;
    const rodDepthPx = clamped * pxPerDepthCm;

    ctx.fillStyle = "#334155";
    ctx.fillRect(vesselX, rimY, wallT, trueDepthPx + wallT);
    ctx.fillRect(vesselX + vesselW - wallT, rimY, wallT, trueDepthPx + wallT);
    ctx.fillRect(vesselX, rimY + trueDepthPx, vesselW, wallT);

    ctx.fillStyle = "#1e293b";
    ctx.fillRect(vesselX - 35, rimY - 10, vesselW + 70, 10);
    ctx.strokeStyle = "#38bdf8";
    ctx.strokeRect(vesselX - 35, rimY - 10, vesselW + 70, 10);

    const rodX = vesselX + vesselW / 2;
    ctx.strokeStyle = isTouching ? "#4ade80" : "#facc15";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(rodX, rimY - 10);
    ctx.lineTo(rodX, rimY + rodDepthPx);
    ctx.stroke();
    ctx.lineWidth = 1;

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(
      lang === "si"
        ? `කෝප්පයේ ගැඹුර = ${vernierState.trueSample.depth.toFixed(2)} cm`
        : `Vessel Depth = ${vernierState.trueSample.depth.toFixed(2)} cm`,
      45,
      42
    );
    ctx.fillText(
      lang === "si"
        ? `කූරේ පහළට ගිය දුර = ${clamped.toFixed(2)} cm`
        : `Depth Rod Extension = ${clamped.toFixed(2)} cm`,
      45,
      64
    );

    drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
  }

  dom.simControls.innerHTML = "";
  const modes = [
    { id: "external", label: lang === "si" ? "බාහිර හනු" : "External Jaws" },
    { id: "internal", label: lang === "si" ? "අභ්‍යන්තර හනු" : "Internal Jaws" },
    { id: "depth", label: lang === "si" ? "ගැඹුර මනින කූර" : "Depth Rod" }
  ];

  modes.forEach((m) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "action-btn" + (vernierState.mode === m.id ? " active" : "");
    b.textContent = m.label;
    b.addEventListener("click", () => {
      vernierState.mode = m.id;
      drawVernier2D();
    });
    dom.simControls.appendChild(b);
  });

  const wrap = document.createElement("label");
  wrap.className = "slider-wrap";
  wrap.innerHTML = `
    <span>${
      vernierState.mode === "depth"
        ? lang === "si"
          ? "ගැඹුර මනින කූර සකසන්න"
          : "Extend Depth Rod"
        : lang === "si"
        ? "වර්නියර් පරිමාණය සකසන්න"
        : "Move Vernier Scale"
    }: ${clamped.toFixed(2)} cm</span>
    <input type="range" min="0" max="6" step="0.01" value="${clamped.toFixed(2)}" />
  `;
  wrap.querySelector("input").addEventListener("input", (e) => {
    vernierState.jawCm = parseFloat(e.target.value);
    drawVernier2D();
  });
  dom.simControls.appendChild(wrap);

  const randBtn = document.createElement("button");
  randBtn.type = "button";
  randBtn.className = "action-btn";
  randBtn.textContent = lang === "si" ? "අලුත් වස්තුවක්" : "New Sample";
  randBtn.addEventListener("click", () => {
    vernierState.trueSample[vernierState.mode] = Number(
      ((Math.floor(Math.random() * 280) + 140) / 100).toFixed(2)
    );
    drawVernier2D();
  });
  dom.simControls.appendChild(randBtn);
}

function drawQueuedPlaceholder(p) {
  const ctx = dom.simCanvas.getContext("2d");
  const w = dom.simCanvas.width;
  const h = dom.simCanvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  dom.simToolbarHint.textContent =
    lang === "si" ? "2D SIMULATION — ඊළඟ BATCH එකේදී එක් කෙරේ" : "2D SIMULATION — QUEUED FOR NEXT BATCH";
  dom.mainReadingTitle.textContent = lang === "si" ? "2D SIMULATION තත්ත්වය" : "2D LAB STATUS";
  dom.mainReadingVal.textContent =
    lang === "si" ? "නිවැරදි උපකරණ සහ පියවර සූදානම්" : "Accurate Apparatus & Steps Ready";
  dom.subReadings.innerHTML = `
    <div class="reading-box">
      <small>${lang === "si" ? "ප්‍රතිපත්තිය" : "PRINCIPLE"}</small>
      <strong>${p.aim[lang] || p.aim.en}</strong>
    </div>
  `;
  dom.simControls.innerHTML = "";

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 18px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`#${String(p.num).padStart(2, "0")} · ${p.name[lang] || p.name.en}`, w / 2, h / 2 - 12);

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
  const t = getText();
  const p = getSelectedPractical();
  if (!p) return;

  dom.backToListBtn.textContent = t.backToList;
  dom.detailBadge.textContent = `PRACTICAL #${String(p.num).padStart(2, "0")}`;
  dom.detailUnit.textContent = p.unit[lang] || p.unit.en;
  dom.detailTitle.textContent = p.name[lang] || p.name.en;
  dom.detailAim.textContent = p.aim[lang] || p.aim.en;
  dom.apparatusHeading.textContent = t.apparatusHeading;
  dom.guardHeading.textContent = t.guardHeading;
  dom.procedureHeading.textContent = t.procedureHeading;
  dom.simControlsTitle.textContent = t.simControlsTitle;

  const appItems = p.apparatus[lang] || p.apparatus.en;
  const guardItems = p.guards[lang] || p.guards.en;
  const procItems = p.procedure[lang] || p.procedure.en;

  dom.apparatusList.innerHTML = appItems.map((item) => `<li>${item}</li>`).join("");
  dom.guardList.innerHTML = guardItems.map((item) => `<li>${item}</li>`).join("");
  dom.procedureList.innerHTML = procItems.map((step) => `<li>${step}</li>`).join("");

  if (p.has2D === "vernier") {
    dom.simToolbarHint.textContent =
      lang === "si"
        ? "බාහිර / අභ්‍යන්තර / ගැඹුර තෝරා 2D CANVAS මත DRAG කරන්න"
        : "SELECT MODE & DRAG DIRECTLY ON 2D CANVAS";
    drawVernier2D();
  } else {
    drawQueuedPlaceholder(p);
  }
}

function render() {
  const t = getText();
  document.documentElement.lang = lang;
  ensureCreatorCredit();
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

function setVernierFromClientX(clientX) {
  const p = getSelectedPractical();
  if (!p || p.has2D !== "vernier" || !dom.simCanvas) return;
  const rect = dom.simCanvas.getBoundingClientRect();
  const scaleX = dom.simCanvas.width / rect.width;
  const x = (clientX - rect.left) * scaleX;
  const leftPad = 65;
  const pxPerCm = 115;
  vernierState.jawCm = Math.max(0, Math.min(6.0, Number(((x - leftPad) / pxPerCm).toFixed(2))));
  drawVernier2D();
}

if (dom.simCanvas) {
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
