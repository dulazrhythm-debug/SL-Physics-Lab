(function () {
  const SPECIMENS = [
    {
      id: "copper-wire",
      si: "තඹ කම්බිය (Copper Wire)",
      en: "Copper Wire",
      diameterMm: 1.24,
      colorTop: "#d97706",
      colorMid: "#fbbf24",
      colorBot: "#78350f"
    },
    {
      id: "nichrome-wire",
      si: "නයික්‍රෝම් කම්බිය (Nichrome Wire)",
      en: "Nichrome Resistance Wire",
      diameterMm: 0.68,
      colorTop: "#64748b",
      colorMid: "#cbd5e1",
      colorBot: "#334155"
    },
    {
      id: "steel-rod",
      si: "සිහින් වානේ කූර (Fine Steel Rod)",
      en: "Fine Steel Rod",
      diameterMm: 3.45,
      colorTop: "#475569",
      colorMid: "#e2e8f0",
      colorBot: "#1e293b"
    },
    {
      id: "glass-plate",
      si: "තැටි වීදුරු ඝනකම (Glass Plate Thickness)",
      en: "Glass Plate Thickness",
      diameterMm: 2.18,
      colorTop: "#38bdf8",
      colorMid: "#bae6fd",
      colorBot: "#0369a1"
    }
  ];

  const state = {
    specimenIndex: 0,
    readingMm: 1.24,
    zeroErrorMm: 0.0, // Positive or negative zero error if practiced
    ratchetClicks: 0
  };

  let isDragging = false;
  let controlsBuiltForSpecimen = null;

  function isP02Active() {
    if (typeof selectedPracticalId !== "undefined") {
      const idStr = String(selectedPracticalId);
      if (
        idStr === "2" ||
        idStr.includes("02") ||
        idStr.toLowerCase().includes("micrometer")
      ) {
        return true;
      }
    }
    const detailEl = document.getElementById("detailView");
    const detailActive = detailEl ? detailEl.classList.contains("active") : true;
    const text = document.body ? document.body.innerText : "";
    return detailActive && /micrometer|මයික්‍රොමීටර/i.test(text) && !/vernier|වර්නියර්/i.test(text.split("2D INTERACTIVE LAB")[1] || "");
  }

  function markP02ReadyInList() {
    if (typeof PRACTICALS_43 !== "undefined" && Array.isArray(PRACTICALS_43)) {
      const p2 = PRACTICALS_43.find(
        (item) =>
          item &&
          (item.num === 2 ||
            String(item.id).includes("02") ||
            String(item.id).toLowerCase().includes("micrometer"))
      );
      if (p2) {
        p2.has2D = "micrometer";
      }
    }

    const cards = document.querySelectorAll(".p-card");
    cards.forEach((card) => {
      const txt = card.innerText || "";
      if (/#02\b/.test(txt) || /micrometer|මයික්‍රොමීටර/i.test(txt)) {
        const queuedTag = card.querySelector(".tag-queued");
        if (queuedTag) {
          queuedTag.className = "tag-ready";
          queuedTag.textContent = "● 2D Ready";
        }
      }
    });
  }

  function findCanvas() {
    return (
      (typeof dom !== "undefined" && dom && dom.simCanvas) ||
      document.getElementById("simCanvas") ||
      document.querySelector("canvas")
    );
  }

  function findControlsContainer() {
    return (
      (typeof dom !== "undefined" && dom && dom.simControls) ||
      document.getElementById("simControls")
    );
  }

  function getSpecimen() {
    return SPECIMENS[state.specimenIndex] || SPECIMENS[0];
  }

  function computeScaleParts(valMm) {
    const clamped = Math.max(0, Math.min(10.0, Number(valMm.toFixed(2))));
    const hundredths = Math.round(clamped * 100);
    const msrMm = (Math.floor(hundredths / 50) * 0.5).toFixed(1);
    const csd = hundredths % 50;
    const csdMm = (csd * 0.01).toFixed(2);
    const correctedMm = Number((clamped - state.zeroErrorMm).toFixed(2));
    return { clamped, msrMm, csd, csdMm, correctedMm };
  }

  function syncControlsUI(clamped, isSi) {
    const box = findControlsContainer();
    if (!box) return;

    const spec = getSpecimen();
    const key = `${spec.id}-${isSi ? "si" : "en"}-${clamped.toFixed(2)}-${state.zeroErrorMm.toFixed(2)}`;
    if (controlsBuiltForSpecimen === key && box.children.length > 0) {
      return;
    }
    controlsBuiltForSpecimen = key;

    box.innerHTML = "";

    // Specimen selector buttons (NIE A/L real objects)
    SPECIMENS.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-btn" + (idx === state.specimenIndex ? " active" : "");
      btn.textContent = isSi ? item.si : item.en;
      btn.addEventListener("click", () => {
        state.specimenIndex = idx;
        state.ratchetClicks = 0;
        controlsBuiltForSpecimen = null;
        drawP02();
      });
      box.appendChild(btn);
    });

    // Fine spindle / thimble slider
    const sliderLabel = document.createElement("label");
    sliderLabel.className = "slider-wrap";
    sliderLabel.innerHTML = `
      <span>${
        isSi ? "Spindle / Thimble සකසන්න" : "Adjust Spindle / Thimble"
      }: ${clamped.toFixed(2)} mm</span>
      <input type="range" min="0" max="8" step="0.01" value="${clamped.toFixed(2)}" />
    `;
    sliderLabel.querySelector("input").addEventListener("input", (e) => {
      state.readingMm = parseFloat(e.target.value);
      controlsBuiltForSpecimen = null;
      drawP02();
    });
    box.appendChild(sliderLabel);

    // Ratchet click button (snug contact on specimen)
    const ratchetBtn = document.createElement("button");
    ratchetBtn.type = "button";
    ratchetBtn.className = "action-btn";
    ratchetBtn.textContent = isSi
      ? `Ratchet Click (${state.ratchetClicks})`
      : `Ratchet Click (${state.ratchetClicks})`;
    ratchetBtn.addEventListener("click", () => {
      state.readingMm = Number((spec.diameterMm + state.zeroErrorMm).toFixed(2));
      state.ratchetClicks = Math.min(3, state.ratchetClicks + 1);
      controlsBuiltForSpecimen = null;
      drawP02();
    });
    box.appendChild(ratchetBtn);

    // Toggle zero error demonstration (0.00 mm vs +0.03 mm vs -0.02 mm)
    const zeroBtn = document.createElement("button");
    zeroBtn.type = "button";
    zeroBtn.className = "action-btn";
    zeroBtn.textContent = isSi
      ? `ශුන්‍ය දෝෂය: ${state.zeroErrorMm >= 0 ? "+" : ""}${state.zeroErrorMm.toFixed(2)} mm`
      : `Zero Error: ${state.zeroErrorMm >= 0 ? "+" : ""}${state.zeroErrorMm.toFixed(2)} mm`;
    zeroBtn.addEventListener("click", () => {
      const cycle = [0.0, 0.03, -0.02];
      const nextIdx = (cycle.indexOf(state.zeroErrorMm) + 1) % cycle.length;
      state.zeroErrorMm = cycle[nextIdx];
      controlsBuiltForSpecimen = null;
      drawP02();
    });
    box.appendChild(zeroBtn);
  }

  function drawP02() {
    markP02ReadyInList();
    if (!isP02Active()) return;

    const canvas = findCanvas();
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spec = getSpecimen();
    const { clamped, msrMm, csd, csdMm, correctedMm } = computeScaleParts(state.readingMm);
    const targetRaw = Number((spec.diameterMm + state.zeroErrorMm).toFixed(2));
    const touching = Math.abs(clamped - targetRaw) <= 0.02;
    const isSi = typeof lang !== "undefined" && lang === "si";

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#0b1628";
    ctx.fillRect(0, 0, w, h);

    const frameX = 78;
    const midY = Math.round(h * 0.48);

    // Cast-iron U-frame with realistic highlight
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(frameX + 86, midY - 46);
    ctx.lineTo(frameX, midY - 46);
    ctx.lineTo(frameX, midY + 74);
    ctx.lineTo(frameX + 195, midY + 74);
    ctx.stroke();

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(frameX + 86, midY - 51);
    ctx.lineTo(frameX - 4, midY - 51);
    ctx.lineTo(frameX - 4, midY + 79);
    ctx.stroke();
    ctx.lineWidth = 1;

    // Fixed Anvil
    const anvilX = frameX + 86;
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(anvilX, midY - 15, 18, 30);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(anvilX, midY - 15, 18, 30);

    // Fixed NIE specimen held between anvil & spindle
    const pxPerMm = 24;
    const specW = Math.max(10, spec.diameterMm * pxPerMm);
    const specX = anvilX + 18;
    const grad = ctx.createLinearGradient(specX, 0, specX + specW, 0);
    grad.addColorStop(0, spec.colorBot);
    grad.addColorStop(0.45, spec.colorMid);
    grad.addColorStop(1, spec.colorTop);

    ctx.fillStyle = grad;
    ctx.fillRect(specX, midY - 44, specW, 88);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(specX, midY - 44, specW, 88);
    ctx.lineWidth = 1;

    // Movable Spindle
    const spindleX = anvilX + 18 + clamped * pxPerMm;
    ctx.fillStyle = touching ? "#4ade80" : "#38bdf8";
    ctx.fillRect(spindleX, midY - 13, 72, 26);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(spindleX, midY - 13, 72, 26);

    // Sleeve (0.5 mm pitch main scale)
    const sleeveX = Math.min(w - 315, 375);
    const sleeveW = 200;
    const sleeveH = 58;
    const sleeveY = midY - sleeveH / 2;

    ctx.fillStyle = "#182944";
    ctx.fillRect(sleeveX, sleeveY, sleeveW, sleeveH);
    ctx.strokeStyle = "#47628a";
    ctx.strokeRect(sleeveX, sleeveY, sleeveW, sleeveH);

    // Datum line
    ctx.strokeStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(sleeveX, midY);
    ctx.lineTo(sleeveX + sleeveW, midY);
    ctx.stroke();

    const mmStep = 14.5;
    for (let mm = 0; mm <= 10; mm++) {
      const x = sleeveX + 12 + mm * mmStep;
      ctx.strokeStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(x, midY);
      ctx.lineTo(x, midY - 14);
      ctx.stroke();

      if (mm % 2 === 0) {
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "10px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${mm}`, x, midY - 17);
      }

      const halfX = x + mmStep * 0.5;
      if (halfX < sleeveX + sleeveW - 6) {
        ctx.strokeStyle = "#94a3b8";
        ctx.beginPath();
        ctx.moveTo(halfX, midY);
        ctx.lineTo(halfX, midY + 11);
        ctx.stroke();
      }
    }

    // Thimble & Ratchet cap
    const thimbleX = Math.min(w - 125, sleeveX + 12 + clamped * mmStep);
    ctx.fillStyle = "#1e3a5f";
    ctx.fillRect(thimbleX, midY - 39, 84, 78);
    ctx.strokeStyle = "#38bdf8";
    ctx.strokeRect(thimbleX, midY - 39, 84, 78);

    ctx.fillStyle = "#29486e";
    ctx.fillRect(thimbleX + 84, midY - 24, 24, 48);
    ctx.strokeStyle = "#94a3b8";
    ctx.strokeRect(thimbleX + 84, midY - 24, 24, 48);

    ctx.fillStyle = "#bae6fd";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("THIMBLE", thimbleX + 42, midY - 17);
    ctx.fillStyle = "#4ade80";
    ctx.fillText(`CSD ${csd}`, thimbleX + 42, midY + 25);

    // Top telemetry line
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(
      isSi
        ? `${spec.si} (ස්ථාවර: ${spec.diameterMm.toFixed(2)} mm)  |  MSR ${msrMm} + CSD ${csd} (${csdMm}) = ${clamped.toFixed(2)} mm  |  Zero-Corrected: ${correctedMm.toFixed(2)} mm`
        : `${spec.en} (Fixed: ${spec.diameterMm.toFixed(2)} mm)  |  MSR ${msrMm} + CSD ${csd} (${csdMm}) = ${clamped.toFixed(2)} mm  |  Zero-Corrected: ${correctedMm.toFixed(2)} mm`,
      32,
      32
    );

    // Bottom status line
    ctx.fillStyle = touching ? "#4ade80" : "#94a3b8";
    ctx.fillText(
      touching
        ? isSi
          ? "නිවැරදි ස්පර්ශය! පාඨාංකය කියවන්න (Ratchet click 2–3 ක් භාවිතා කරන්න)"
          : "Proper snug contact! Read MSR + CSD (use 2–3 ratchet clicks)"
        : isSi
        ? "Canvas මත drag කර හෝ Ratchet Click ඔබා වස්තුවට ස්පර්ශ කරන්න"
        : "Drag on canvas or press Ratchet Click to contact specimen",
      32,
      h - 16
    );

    if (typeof dom !== "undefined" && dom) {
      if (dom.mainReadingTitle) {
        dom.mainReadingTitle.textContent = isSi
          ? `${spec.si} · LC = 0.01 mm (Pitch = 0.5 mm)`
          : `${spec.en} · LC = 0.01 mm (Pitch = 0.5 mm)`;
      }
      if (dom.mainReadingVal) {
        dom.mainReadingVal.textContent = `${correctedMm.toFixed(2)} mm`;
      }
      if (dom.subReadings) {
        dom.subReadings.innerHTML = `
          <div class="reading-box">
            <small>${isSi ? "Sleeve පාඨාංකය (MSR)" : "Sleeve Reading (MSR)"}</small>
            <strong>${msrMm} mm</strong>
          </div>
          <div class="reading-box">
            <small>${isSi ? "සමපාත Thimble කොටස (CSD)" : "Coinciding Thimble Div (CSD)"}</small>
            <strong>${csd} (+${csdMm} mm)</strong>
          </div>
          <div class="reading-box">
            <small>${isSi ? "ස්ථාවර වස්තු මිනුම" : "Fixed Specimen Size"}</small>
            <strong>${spec.diameterMm.toFixed(2)} mm</strong>
          </div>
        `;
      }
      if (dom.simToolbarHint) {
        dom.simToolbarHint.textContent = isSi
          ? "MICROMETER (LC = 0.01 mm) · NIE SPECIMENS & CANVAS DRAG"
          : "MICROMETER (LC = 0.01 mm) · NIE SPECIMENS & CANVAS DRAG";
      }
    }

    syncControlsUI(clamped, isSi);
  }

  function handlePointerX(clientX) {
    const canvas = findCanvas();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const x = (clientX - rect.left) * scaleX;
    const anvilInnerX = 182;
    const pxPerMm = 24;
    state.readingMm = Math.max(0, Math.min(8.0, Number(((x - anvilInnerX) / pxPerMm).toFixed(2))));
    controlsBuiltForSpecimen = null;
    drawP02();
  }

  window.addEventListener("load", () => {
    markP02ReadyInList();

    const canvas = findCanvas();
    if (canvas) {
      canvas.addEventListener("pointerdown", (e) => {
        if (!isP02Active()) return;
        isDragging = true;
        canvas.setPointerCapture(e.pointerId);
        handlePointerX(e.clientX);
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!isDragging || !isP02Active()) return;
        handlePointerX(e.clientX);
      });
      canvas.addEventListener("pointerup", () => {
        isDragging = false;
      });
    }

    setInterval(() => {
      markP02ReadyInList();
      if (isP02Active()) {
        drawP02();
      }
    }, 300);
  });
})();
