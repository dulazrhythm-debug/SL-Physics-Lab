window.PRACTICAL_2D_LABS = window.PRACTICAL_2D_LABS || {};

window.PRACTICAL_2D_LABS["p02-micrometer-screw-gauge"] = {
  specimens: [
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
      si: "තැටි වීදුරු ඝනකම (Glass Plate)",
      en: "Glass Plate Thickness",
      diameterMm: 2.18,
      colorTop: "#38bdf8",
      colorMid: "#bae6fd",
      colorBot: "#0369a1"
    }
  ],

  state: {
    specimenIndex: 0,
    readingMm: 1.24,
    zeroErrorMm: 0.0,
    ratchetClicks: 0
  },

  getSpecimen() {
    return this.specimens[this.state.specimenIndex] || this.specimens[0];
  },

  render(ctx, canvas, currentLang, ui) {
    const spec = this.getSpecimen();
    const clamped = Math.max(0, Math.min(8.0, Number(this.state.readingMm.toFixed(2))));
    const hundredths = Math.round(clamped * 100);
    const msrMm = (Math.floor(hundredths / 50) * 0.5).toFixed(1);
    const csd = hundredths % 50;
    const csdAdd = (csd * 0.01).toFixed(2);
    const correctedMm = Number((clamped - this.state.zeroErrorMm).toFixed(2));
    const targetRaw = Number((spec.diameterMm + this.state.zeroErrorMm).toFixed(2));
    const isTouching = Math.abs(clamped - targetRaw) <= 0.02;

    ui.hintEl.textContent =
      currentLang === "si"
        ? "NIE වස්තු තෝරා 2D CANVAS මත DRAG කරන්න (LC = 0.01 mm)"
        : "SELECT NIE SPECIMEN & DRAG ON 2D CANVAS (LC = 0.01 mm)";

    ui.mainTitleEl.textContent =
      currentLang === "si"
        ? `${spec.si} · LC = 0.01 mm (Pitch = 0.5 mm)`
        : `${spec.en} · LC = 0.01 mm (Pitch = 0.5 mm)`;

    ui.mainValEl.innerHTML = `${correctedMm.toFixed(2)} mm <span style="font-size:13px;color:${
      isTouching ? "#4ade80" : "#94a3b8"
    }">(${
      isTouching
        ? currentLang === "si"
          ? "නිවැරදි ස්පර්ශය! පාඨාංකය ගත හැක"
          : "Proper contact! Ready to read"
        : currentLang === "si"
        ? "වස්තුවට ස්පර්ශ වන තෙක් spindle කරකවන්න"
        : "Turn spindle until touching specimen"
    })</span>`;

    ui.subReadingsEl.innerHTML = `
      <div class="reading-box">
        <small>${currentLang === "si" ? "Sleeve පාඨාංකය (MSR)" : "Sleeve Reading (MSR)"}</small>
        <strong>${msrMm} mm</strong>
      </div>
      <div class="reading-box">
        <small>${currentLang === "si" ? "සමපාත Thimble කොටස (CSD)" : "Coinciding Thimble Div (CSD)"}</small>
        <strong>${csd} (+${csdAdd} mm)</strong>
      </div>
      <div class="reading-box">
        <small>${currentLang === "si" ? "ස්ථාවර වස්තු මිනුම" : "Fixed Specimen Size"}</small>
        <strong>${spec.diameterMm.toFixed(2)} mm</strong>
      </div>
    `;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0b1628";
    ctx.fillRect(0, 0, w, h);

    const frameX = 78;
    const midY = 138;

    // U-frame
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

    // Fixed specimen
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

    // Spindle
    const spindleTipX = anvilX + 18 + clamped * pxPerMm;
    ctx.fillStyle = isTouching ? "#4ade80" : "#38bdf8";
    ctx.fillRect(spindleTipX, midY - 13, 72, 26);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(spindleTipX, midY - 13, 72, 26);

    // Sleeve
    const sleeveX = 375;
    const sleeveW = 200;
    const sleeveH = 58;
    const sleeveY = midY - sleeveH / 2;

    ctx.fillStyle = "#182944";
    ctx.fillRect(sleeveX, sleeveY, sleeveW, sleeveH);
    ctx.strokeStyle = "#47628a";
    ctx.strokeRect(sleeveX, sleeveY, sleeveW, sleeveH);

    ctx.strokeStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(sleeveX, midY);
    ctx.lineTo(sleeveX + sleeveW, midY);
    ctx.stroke();

    const mmStepPx = 14.5;
    for (let mm = 0; mm <= 10; mm++) {
      const x = sleeveX + 12 + mm * mmStepPx;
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

      const halfX = x + mmStepPx * 0.5;
      if (halfX < sleeveX + sleeveW - 6) {
        ctx.strokeStyle = "#94a3b8";
        ctx.beginPath();
        ctx.moveTo(halfX, midY);
        ctx.lineTo(halfX, midY + 11);
        ctx.stroke();
      }
    }

    // Thimble & Ratchet
    const thimbleX = Math.min(w - 125, sleeveX + 12 + clamped * mmStepPx);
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

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "11.5px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(
      currentLang === "si"
        ? `${spec.si} (ස්ථාවර: ${spec.diameterMm.toFixed(2)} mm) · Zero Error: ${
            this.state.zeroErrorMm >= 0 ? "+" : ""
          }${this.state.zeroErrorMm.toFixed(2)} mm`
        : `${spec.en} (Fixed: ${spec.diameterMm.toFixed(2)} mm) · Zero Error: ${
            this.state.zeroErrorMm >= 0 ? "+" : ""
          }${this.state.zeroErrorMm.toFixed(2)} mm`,
      38,
      36
    );

    // Controls
    ui.controlsEl.innerHTML = "";
    this.specimens.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "action-btn" + (idx === this.state.specimenIndex ? " active" : "");
      btn.textContent = currentLang === "si" ? item.si : item.en;
      btn.addEventListener("click", () => {
        this.state.specimenIndex = idx;
        this.state.ratchetClicks = 0;
        ui.redraw();
      });
      ui.controlsEl.appendChild(btn);
    });

    const wrap = document.createElement("label");
    wrap.className = "slider-wrap";
    wrap.innerHTML = `
      <span>${
        currentLang === "si" ? "Spindle / Thimble කරකවන්න" : "Turn Spindle / Thimble"
      }: ${clamped.toFixed(2)} mm</span>
      <input type="range" min="0" max="8" step="0.01" value="${clamped.toFixed(2)}" />
    `;
    wrap.querySelector("input").addEventListener("input", (e) => {
      this.state.readingMm = parseFloat(e.target.value);
      ui.redraw();
    });
    ui.controlsEl.appendChild(wrap);

    const ratchetBtn = document.createElement("button");
    ratchetBtn.type = "button";
    ratchetBtn.className = "action-btn";
    ratchetBtn.textContent =
      currentLang === "si"
        ? `Ratchet Click (${this.state.ratchetClicks})`
        : `Ratchet Click (${this.state.ratchetClicks})`;
    ratchetBtn.addEventListener("click", () => {
      this.state.readingMm = Number((spec.diameterMm + this.state.zeroErrorMm).toFixed(2));
      this.state.ratchetClicks = Math.min(3, this.state.ratchetClicks + 1);
      ui.redraw();
    });
    ui.controlsEl.appendChild(ratchetBtn);

    const zeroBtn = document.createElement("button");
    zeroBtn.type = "button";
    zeroBtn.className = "action-btn";
    zeroBtn.textContent =
      currentLang === "si"
        ? `ශුන්‍ය දෝෂය: ${this.state.zeroErrorMm >= 0 ? "+" : ""}${this.state.zeroErrorMm.toFixed(2)} mm`
        : `Zero Error: ${this.state.zeroErrorMm >= 0 ? "+" : ""}${this.state.zeroErrorMm.toFixed(2)} mm`;
    zeroBtn.addEventListener("click", () => {
      const cycle = [0.0, 0.03, -0.02];
      const nextIdx = (cycle.indexOf(this.state.zeroErrorMm) + 1) % cycle.length;
      this.state.zeroErrorMm = cycle[nextIdx];
      ui.redraw();
    });
    ui.controlsEl.appendChild(zeroBtn);
  },

  onDragX(x, currentLang, ui) {
    const anvilInnerX = 182;
    const pxPerMm = 24;
    this.state.readingMm = Math.max(0, Math.min(8.0, Number(((x - anvilInnerX) / pxPerMm).toFixed(2))));
    ui.redraw();
  }
};

if (typeof window.onPracticalLabLoaded === "function") {
  window.onPracticalLabLoaded("p02-micrometer-screw-gauge");
}
