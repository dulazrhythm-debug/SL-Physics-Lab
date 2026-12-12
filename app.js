let currentLang = "si";
let activePracticalId = PRACTICALS[0].id;
let animFrameId = null;

// Simulation states for all 5 practicals
const state = {
  vernierCm: 2.34,
  micrometerMm: 4.73,
  pendulumLengthCm: 65,
  pendulumRunning: true,
  pendulumPhase: 0,
  sonometerLengthCm: 34.0,
  sonometerFreqHz: 320,
  sonometerTensionN: 19.6, // 2 kg load
  sonometerMu: 0.00042, // kg/m
  bridgeKnownR: 10,
  bridgeJockeyCm: 42.0,
  bridgeUnknownX: 7.5
};

const els = {
  langBtn: document.getElementById("languageBtn"),
  heroEyebrow: document.getElementById("heroEyebrow"),
  heroHeading: document.getElementById("heroHeading"),
  heroDesc: document.getElementById("heroDesc"),
  selectorLabel: document.getElementById("selectorLabel"),
  practicalCount: document.getElementById("practicalCount"),
  practicalTabs: document.getElementById("practicalTabs"),
  unitTag: document.getElementById("unitTag"),
  practicalTitle: document.getElementById("practicalTitle"),
  practicalAim: document.getElementById("practicalAim"),
  liveBadge: document.getElementById("liveBadge"),
  apparatusLabel: document.getElementById("apparatusLabel"),
  labMode: document.getElementById("labMode"),
  canvas: document.getElementById("labCanvas"),
  readingsHeading: document.getElementById("readingsHeading"),
  simulationStatus: document.getElementById("simulationStatus"),
  finalReadingLabel: document.getElementById("finalReadingLabel"),
  finalReadingValue: document.getElementById("finalReadingValue"),
  readingGrid: document.getElementById("readingGrid"),
  controlsHeading: document.getElementById("controlsHeading"),
  controlsRow: document.getElementById("controlsRow"),
  footerDesc: document.getElementById("footerDesc"),
  footerLangNote: document.getElementById("footerLangNote"),
  footerCopy: document.getElementById("footerCopy")
};

function getActivePractical() {
  return PRACTICALS.find((p) => p.id === activePracticalId) || PRACTICALS[0];
}

function setGridCards(cards) {
  els.readingGrid.innerHTML = "";
  cards.forEach((c) => {
    const div = document.createElement("div");
    div.className = "reading-box";
    div.innerHTML = `<small>${c.label}</small><strong>${c.value}</strong>`;
    els.readingGrid.appendChild(div);
  });
}

function addSlider(labelText, min, max, step, value, onChange) {
  const wrap = document.createElement("label");
  wrap.className = "slider-control";
  const span = document.createElement("span");
  span.textContent = labelText;

  const input = document.createElement("input");
  input.type = "range";
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);

  input.addEventListener("input", (e) => {
    onChange(parseFloat(e.target.value), span);
  });

  wrap.appendChild(span);
  wrap.appendChild(input);
  els.controlsRow.appendChild(wrap);
}

function addButton(labelText, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "tool-btn";
  btn.textContent = labelText;
  btn.addEventListener("click", onClick);
  els.controlsRow.appendChild(btn);
}

/* -------------------- 1. VERNIER CALIPER -------------------- */
function updateVernierUI() {
  const clamped = Math.max(0, Math.min(6.0, Number(state.vernierCm.toFixed(2))));
  const hundredths = Math.round(clamped * 100);
  const msrCm = (Math.floor(hundredths / 10) / 10).toFixed(1);
  const vsd = hundredths % 10;
  const vernierAdd = (vsd * 0.01).toFixed(2);
  const finalCm = clamped.toFixed(2);

  els.finalReadingValue.innerHTML = `${finalCm} <span>cm</span>`;
  setGridCards([
    {
      label: currentLang === "si" ? "ප්‍රධාන පරිමාණ පාඨාංකය (MSR)" : "Main Scale Reading (MSR)",
      value: `${msrCm} cm`
    },
    {
      label: currentLang === "si" ? "සමපාත වර්නියර් කොටස (VSD)" : "Coinciding Vernier Div (VSD)",
      value: `${vsd} (+${vernierAdd} cm)`
    }
  ]);

  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  const leftPad = 60;
  const pxPerCm = 115;
  const mainY = 110;
  const jawX = leftPad + clamped * pxPerCm;

  // Sample object
  ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
  ctx.fillRect(leftPad, 48, Math.max(0, jawX - leftPad), 52);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(leftPad, 48, Math.max(0, jawX - leftPad), 52);

  // Main scale bar
  ctx.fillStyle = "#182944";
  ctx.fillRect(leftPad - 20, mainY, 7.5 * pxPerCm, 38);
  ctx.strokeStyle = "#3b5378";
  ctx.strokeRect(leftPad - 20, mainY, 7.5 * pxPerCm, 38);

  ctx.fillStyle = "#e2e8f0";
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
    if (major) ctx.fillText(`${mm / 10}`, x, mainY + 31);
  }

  // Vernier slider (10 VSD = 9 MSD)
  const vSpan = 0.9 * pxPerCm;
  const vY = mainY + 46;
  ctx.fillStyle = "#14263f";
  ctx.fillRect(jawX, vY, vSpan, 38);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(jawX, vY, vSpan, 38);

  ctx.font = "10px sans-serif";
  for (let v = 0; v <= 10; v++) {
    const vx = jawX + (v / 10) * vSpan;
    const active = v === vsd && v < 10;
    ctx.strokeStyle = active ? "#4ade80" : "#cbd5e1";
    ctx.lineWidth = active ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo(vx, vY + 38);
    ctx.lineTo(vx, vY + 38 - (v % 5 === 0 ? 15 : 10));
    ctx.stroke();
    if (v % 2 === 0 || active) {
      ctx.fillStyle = active ? "#4ade80" : "#94a3b8";
      ctx.fillText(`${v}`, vx, vY + 13);
    }
    ctx.lineWidth = 1;
  }
}

/* -------------------- 2. MICROMETER SCREW GAUGE -------------------- */
function updateMicrometerUI() {
  const val = Math.max(0, Math.min(15.0, Number(state.micrometerMm.toFixed(2))));
  const hundredths = Math.round(val * 100);
  const halfMmSteps = Math.floor(hundredths / 50);
  const msrMm = (halfMmSteps * 0.5).toFixed(1);
  const csd = hundredths % 50; // 0..49
  const circularAdd = (csd * 0.01).toFixed(2);
  const finalMm = val.toFixed(2);

  els.finalReadingValue.innerHTML = `${finalMm} <span>mm</span>`;
  setGridCards([
    {
      label: currentLang === "si" ? "ප්‍රධාන පරිමාණ පාඨාංකය (MSR)" : "Main Scale Reading (MSR)",
      value: `${msrMm} mm`
    },
    {
      label: currentLang === "si" ? "වෘත්තාකාර පරිමාණ කොටස (CSD)" : "Circular Scale Div (CSD)",
      value: `${csd} (+${circularAdd} mm)`
    }
  ]);

  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  // Anvil + sample wire + spindle
  const anvilX = 130;
  const pxPerMm = 22;
  const spindleX = anvilX + val * pxPerMm;

  ctx.fillStyle = "#334155";
  ctx.fillRect(85, 105, 45, 60); // Fixed anvil
  ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
  ctx.fillRect(anvilX, 95, Math.max(0, spindleX - anvilX), 80); // Wire sample
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(anvilX, 95, Math.max(0, spindleX - anvilX), 80);

  // Sleeve (Main Scale)
  const sleeveStart = 470;
  ctx.fillStyle = "#182944";
  ctx.fillRect(sleeveStart, 95, 230, 80);
  ctx.strokeStyle = "#3b5378";
  ctx.strokeRect(sleeveStart, 95, 230, 80);

  // Datum line
  ctx.strokeStyle = "#38bdf8";
  ctx.beginPath();
  ctx.moveTo(sleeveStart, 135);
  ctx.lineTo(sleeveStart + 230, 135);
  ctx.stroke();

  // Main scale ticks (every 0.5 mm up to 15 mm)
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "10px sans-serif";
  ctx.textAlign = "center";
  const thimbleEdgeX = sleeveStart + val * 13;
  for (let hStep = 0; hStep <= 30; hStep++) {
    const x = sleeveStart + hStep * 6.5;
    if (x > thimbleEdgeX) break;
    const isWholeMm = hStep % 2 === 0;
    ctx.strokeStyle = isWholeMm ? "#f8fafc" : "#94a3b8";
    ctx.beginPath();
    if (isWholeMm) {
      ctx.moveTo(x, 135);
      ctx.lineTo(x, 115);
      if ((hStep / 2) % 5 === 0) ctx.fillText(`${hStep / 2}`, x, 108);
    } else {
      ctx.moveTo(x, 135);
      ctx.lineTo(x, 152);
    }
    ctx.stroke();
  }

  // Thimble (Circular Scale)
  ctx.fillStyle = "#14263f";
  ctx.fillRect(thimbleEdgeX, 75, 110, 120);
  ctx.strokeStyle = "#38bdf8";
  ctx.strokeRect(thimbleEdgeX, 75, 110, 120);

  for (let offset = -5; offset <= 5; offset++) {
    const div = (csd + offset + 50) % 50;
    const y = 135 - offset * 10;
    const active = offset === 0;
    ctx.strokeStyle = active ? "#4ade80" : "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(thimbleEdgeX, y);
    ctx.lineTo(thimbleEdgeX + (div % 5 === 0 ? 22 : 14), y);
    ctx.stroke();
    if (div % 5 === 0 || active) {
      ctx.fillStyle = active ? "#4ade80" : "#94a3b8";
      ctx.fillText(`${div}`, thimbleEdgeX + 36, y + 3);
    }
  }
}

/* -------------------- 3. SIMPLE PENDULUM -------------------- */
function updatePendulumUI() {
  const gTrue = 9.8; // m/s^2
  const lMeters = state.pendulumLengthCm / 100;
  const periodT = 2 * Math.PI * Math.sqrt(lMeters / gTrue);
  const t20 = periodT * 20;
  const tSquared = periodT * periodT;

  els.finalReadingValue.innerHTML = `${periodT.toFixed(3)} <span>s (T)</span>`;
  setGridCards([
    {
      label: currentLang === "si" ? "දෝලන 20 ක කාලය (t₂₀)" : "Time for 20 Oscillations (t₂₀)",
      value: `${t20.toFixed(2)} s`
    },
    {
      label: currentLang === "si" ? "T² අගය සහ g ඇස්තමේන්තුව" : "T² Value & Calculated g",
      value: `T² = ${tSquared.toFixed(3)} s² · g = ${(4 * Math.PI * Math.PI * lMeters / tSquared).toFixed(2)} m/s²`
    }
  ]);

  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  const pivotX = w / 2;
  const pivotY = 28;
  const drawLen = 50 + state.pendulumLengthCm * 1.65;
  const maxAngle = 0.22; // small angle ~12.6 deg
  const angle = maxAngle * Math.sin(state.pendulumPhase);

  // Support stand
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(pivotX - 90, pivotY);
  ctx.lineTo(pivotX + 90, pivotY);
  ctx.stroke();

  // Vertical equilibrium line
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(pivotX, pivotY + drawLen + 25);
  ctx.stroke();
  ctx.setLineDash([]);

  const bobX = pivotX + drawLen * Math.sin(angle);
  const bobY = pivotY + drawLen * Math.cos(angle);

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pivotX, pivotY);
  ctx.lineTo(bobX, bobY);
  ctx.stroke();

  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(bobX, bobY, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`l = ${state.pendulumLengthCm} cm (${lMeters.toFixed(2)} m)`, 32, 36);
}

/* -------------------- 4. SONOMETER -------------------- */
function updateSonometerUI() {
  const lMeters = state.sonometerLengthCm / 100;
  const fWire = (1 / (2 * lMeters)) * Math.sqrt(state.sonometerTensionN / state.sonometerMu);
  const diff = Math.abs(fWire - state.sonometerFreqHz);
  const isResonant = diff <= 4.5;

  els.finalReadingValue.innerHTML = `${state.sonometerLengthCm.toFixed(1)} <span>cm (l)</span>`;
  setGridCards([
    {
      label: currentLang === "si" ? "සුසර කූරු සංඛ්‍යාතය / කම්බි සංඛ්‍යාතය" : "Tuning Fork vs Wire Frequency",
      value: `${state.sonometerFreqHz} Hz / ${fWire.toFixed(1)} Hz`
    },
    {
      label: currentLang === "si" ? "අනුනාද තත්ත්වය (Paper Rider)" : "Resonance Status (Paper Rider)",
      value: isResonant
        ? currentLang === "si" ? "අනුනාද වේ! (ආරෝහකය වැටේ)" : "RESONANCE! (Rider falls)"
        : currentLang === "si" ? "අනුනාද නැත" : "Off resonance"
    }
  ]);

  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  // Sonometer hollow wooden box
  ctx.fillStyle = "#182944";
  ctx.fillRect(90, 145, 660, 58);
  ctx.strokeStyle = "#3b5378";
  ctx.strokeRect(90, 145, 660, 58);

  const leftBridgeX = 140;
  const pxPerCm = 6.2;
  const rightBridgeX = leftBridgeX + state.sonometerLengthCm * pxPerCm;

  // Bridges
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.moveTo(leftBridgeX - 10, 145);
  ctx.lineTo(leftBridgeX + 10, 145);
  ctx.lineTo(leftBridgeX, 118);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(rightBridgeX - 10, 145);
  ctx.lineTo(rightBridgeX + 10, 145);
  ctx.lineTo(rightBridgeX, 118);
  ctx.closePath();
  ctx.fill();

  // Wire + standing wave vibration
  const amp = isResonant ? 14 * Math.sin(state.pendulumPhase * 3) : 2 * Math.sin(state.pendulumPhase * 3);
  ctx.strokeStyle = isResonant ? "#4ade80" : "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(90, 118);
  ctx.lineTo(leftBridgeX, 118);
  const midX = (leftBridgeX + rightBridgeX) / 2;
  ctx.quadraticCurveTo(midX, 118 - amp * 2, rightBridgeX, 118);
  ctx.lineTo(790, 118);
  ctx.stroke();

  // Paper rider at midpoint
  if (!isResonant) {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(midX - 6, 106, 12, 12);
  } else {
    ctx.fillStyle = "#facc15";
    ctx.fillRect(midX + 12, 134, 12, 10);
  }
}

/* -------------------- 5. METRE BRIDGE -------------------- */
function updateMetreBridgeUI() {
  const l1 = state.bridgeJockeyCm;
  const l2 = 100 - l1;
  const trueNullL1 = (100 * state.bridgeUnknownX) / (state.bridgeUnknownX + state.bridgeKnownR);
  const deflection = l1 - trueNullL1; // 0 when balanced
  const isBalanced = Math.abs(deflection) <= 0.4;
  const calcX = (state.bridgeKnownR * l1) / l2;

  els.finalReadingValue.innerHTML = `${calcX.toFixed(2)} <span>Ω (X)</span>`;
  setGridCards([
    {
      label: currentLang === "si" ? "සංතුලන දිග (l₁ : 100 - l₁)" : "Balance Lengths (l₁ : 100 - l₁)",
      value: `${l1.toFixed(1)} cm : ${l2.toFixed(1)} cm`
    },
    {
      label: currentLang === "si" ? "ගැල්වනෝමීටර උත්ක්‍රමය" : "Galvanometer Deflection",
      value: isBalanced
        ? currentLang === "si" ? "0.0 (ශුන්‍ය ලක්ෂ්‍යය!)" : "0.0 (NULL POINT!)"
        : `${deflection > 0 ? "+" : ""}${deflection.toFixed(1)} div`
    }
  ]);

  const ctx = els.canvas.getContext("2d");
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0b1628";
  ctx.fillRect(0, 0, w, h);

  // Copper strips + X & R gaps
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 4;
  ctx.strokeRect(120, 55, 660, 125);

  ctx.fillStyle = "#182944";
  ctx.fillRect(220, 38, 110, 34);
  ctx.fillRect(570, 38, 110, 34);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("X (? Ω)", 275, 59);
  ctx.fillText(`R = ${state.bridgeKnownR} Ω`, 625, 59);

  // 100 cm wire
  const wireStart = 120;
  const wireLen = 660;
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(wireStart, 180);
  ctx.lineTo(wireStart + wireLen, 180);
  ctx.stroke();

  // Jockey marker
  const jockeyX = wireStart + (l1 / 100) * wireLen;
  ctx.fillStyle = isBalanced ? "#4ade80" : "#38bdf8";
  ctx.beginPath();
  ctx.arc(jockeyX, 180, 8, 0, Math.PI * 2);
  ctx.fill();

  // Galvanometer dial
  const gx = w / 2;
  const gy = 115;
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(gx, gy, 28, 0, Math.PI * 2);
  ctx.stroke();

  const needleAngle = Math.max(-0.9, Math.min(0.9, deflection * 0.04));
  ctx.strokeStyle = isBalanced ? "#4ade80" : "#f87171";
  ctx.beginPath();
  ctx.moveTo(gx, gy + 10);
  ctx.lineTo(gx + 22 * Math.sin(needleAngle), gy + 10 - 22 * Math.cos(needleAngle));
  ctx.stroke();
}

/* -------------------- CONTROLS & RENDER LOOP -------------------- */
function buildControlsForActive() {
  els.controlsRow.innerHTML = "";
  const id = activePracticalId;

  if (id === "vernier-caliper") {
    addSlider(
      `${currentLang === "si" ? "හනුව විවෘත කිරීම" : "Jaw Opening"}: ${state.vernierCm.toFixed(2)} cm`,
      0,
      6,
      0.01,
      state.vernierCm,
      (v, span) => {
        state.vernierCm = v;
        span.textContent = `${currentLang === "si" ? "හනුව විවෘත කිරීම" : "Jaw Opening"}: ${v.toFixed(2)} cm`;
        updateVernierUI();
      }
    );
    addButton(currentLang === "si" ? "අලුත් වස්තුවක්" : "Random Sample", () => {
      state.vernierCm = Number(((Math.floor(Math.random() * 540) + 25) / 100).toFixed(2));
      buildControlsForActive();
      updateVernierUI();
    });
  } else if (id === "micrometer-screw-gauge") {
    addSlider(
      `${currentLang === "si" ? "ඉස්කුරුප්පු පාඨාංකය" : "Thimble Position"}: ${state.micrometerMm.toFixed(2)} mm`,
      0,
      15,
      0.01,
      state.micrometerMm,
      (v, span) => {
        state.micrometerMm = v;
        span.textContent = `${currentLang === "si" ? "ඉස්කුරුප්පු පාඨාංකය" : "Thimble Position"}: ${v.toFixed(2)} mm`;
        updateMicrometerUI();
      }
    );
    addButton(currentLang === "si" ? "අලුත් කම්බියක්" : "Random Wire", () => {
      state.micrometerMm = Number(((Math.floor(Math.random() * 1300) + 50) / 100).toFixed(2));
      buildControlsForActive();
      updateMicrometerUI();
    });
  } else if (id === "simple-pendulum") {
    addSlider(
      `${currentLang === "si" ? "අවලම්බයේ දිග (l)" : "Pendulum Length (l)"}: ${state.pendulumLengthCm} cm`,
      30,
      100,
      5,
      state.pendulumLengthCm,
      (v, span) => {
        state.pendulumLengthCm = v;
        span.textContent = `${currentLang === "si" ? "අවලම්බයේ දිග (l)" : "Pendulum Length (l)"}: ${v} cm`;
      }
    );
  } else if (id === "sonometer") {
    addSlider(
      `${currentLang === "si" ? "ආධාරක අතර දිග (l)" : "Bridge Length (l)"}: ${state.sonometerLengthCm.toFixed(1)} cm`,
      15,
      75,
      0.5,
      state.sonometerLengthCm,
      (v, span) => {
        state.sonometerLengthCm = v;
        span.textContent = `${currentLang === "si" ? "ආධාරක අතර දිග (l)" : "Bridge Length (l)"}: ${v.toFixed(1)} cm`;
      }
    );
    addButton(currentLang === "si" ? "සුසර කූර: 320 / 384 / 512 Hz" : "Switch Fork: 320 / 384 / 512 Hz", () => {
      const forks = [320, 384, 512];
      const next = forks[(forks.indexOf(state.sonometerFreqHz) + 1) % forks.length];
      state.sonometerFreqHz = next;
    });
  } else if (id === "metre-bridge") {
    addSlider(
      `${currentLang === "si" ? "ජොකියේ පිහිටීම (l₁)" : "Jockey Position (l₁)"}: ${state.bridgeJockeyCm.toFixed(1)} cm`,
      5,
      95,
      0.5,
      state.bridgeJockeyCm,
      (v, span) => {
        state.bridgeJockeyCm = v;
        span.textContent = `${currentLang === "si" ? "ජොකියේ පිහිටීම (l₁)" : "Jockey Position (l₁)"}: ${v.toFixed(1)} cm`;
        updateMetreBridgeUI();
      }
    );
    addButton(currentLang === "si" ? "නව නොදන්නා ප්‍රතිරෝධයක් (X)" : "New Unknown Resistor (X)", () => {
      state.bridgeUnknownX = Number((Math.random() * 16 + 3).toFixed(1));
      updateMetreBridgeUI();
    });
  }
}

function renderTabs() {
  els.practicalTabs.innerHTML = "";
  PRACTICALS.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab-btn" + (p.id === activePracticalId ? " active" : "");
    btn.textContent = p.tabName[currentLang];
    btn.addEventListener("click", () => {
      activePracticalId = p.id;
      renderAll();
    });
    els.practicalTabs.appendChild(btn);
  });
}

function tickAnimation() {
  if (activePracticalId === "simple-pendulum") {
    const omega = Math.sqrt(9.8 / (state.pendulumLengthCm / 100));
    state.pendulumPhase += omega * 0.025;
    updatePendulumUI();
  } else if (activePracticalId === "sonometer") {
    state.pendulumPhase += 0.25;
    updateSonometerUI();
  }
  animFrameId = requestAnimationFrame(tickAnimation);
}

function renderAll() {
  const t = TRANSLATIONS[currentLang];
  const p = getActivePractical();

  document.documentElement.lang = currentLang;
  els.langBtn.textContent = t.langBtn;
  els.heroEyebrow.textContent = t.eyebrow;
  els.heroHeading.innerHTML = t.heroTitleHtml;
  els.heroDesc.textContent = t.heroDesc;
  els.selectorLabel.textContent = t.selectorLabel;
  els.practicalCount.textContent = t.countText(PRACTICALS.length);
  els.liveBadge.textContent = t.liveBadge;

  els.unitTag.textContent = p.unit[currentLang];
  els.practicalTitle.textContent = p.title[currentLang];
  els.practicalAim.textContent = p.aim[currentLang];
  els.apparatusLabel.textContent = p.apparatus[currentLang];
  els.labMode.textContent = p.mode[currentLang];

  els.readingsHeading.textContent = t.readingsHeading;
  els.simulationStatus.textContent = t.simulationStatus;
  els.finalReadingLabel.textContent = t.finalReadingLabel;
  els.controlsHeading.textContent = t.controlsHeading;

  els.footerDesc.textContent = t.footerDesc;
  els.footerLangNote.textContent = t.footerLangNote;
  els.footerCopy.textContent = t.footerCopy;

  renderTabs();
  buildControlsForActive();

  if (activePracticalId === "vernier-caliper") updateVernierUI();
  if (activePracticalId === "micrometer-screw-gauge") updateMicrometerUI();
  if (activePracticalId === "simple-pendulum") updatePendulumUI();
  if (activePracticalId === "sonometer") updateSonometerUI();
  if (activePracticalId === "metre-bridge") updateMetreBridgeUI();
}

els.langBtn.addEventListener("click", () => {
  currentLang = currentLang === "si" ? "en" : "si";
  renderAll();
});

renderAll();
tickAnimation();
