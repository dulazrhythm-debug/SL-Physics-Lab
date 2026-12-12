window.PRACTICAL_2D_LABS = window.PRACTICAL_2D_LABS || {};

window.PRACTICAL_2D_LABS["p01-vernier-caliper"] = {
  state: {
    mode: "external", // "external" | "internal" | "depth"
    jawCm: 2.48,
    trueSample: {
      external: 2.48,
      internal: 1.64,
      depth: 3.25
    }
  },

  getModeLabel(currentLang) {
    const map = {
      external: { si: "බාහිර හනු — සිලින්ඩර විෂ්කම්භය", en: "External Jaws — Cylinder Diameter" },
      internal: { si: "අභ්‍යන්තර හනු — බට අභ්‍යන්තර විෂ්කම්භය", en: "Internal Jaws — Hollow Pipe Bore" },
      depth: { si: "ගැඹුර මනින කූර — කෝප්ප ගැඹුර", en: "Depth Rod — Vessel Inner Depth" }
    };
    return (map[this.state.mode] && map[this.state.mode][currentLang]) || this.state.mode;
  },

  drawScales(ctx, leftPad, pxPerCm, jawX, vsd) {
    const mainY = 165;
    ctx.fillStyle = "#182944";
    ctx.fillRect(leftPad - 20, mainY, 7.5 * pxPerCm, 38);
    ctx.strokeStyle = "#47628a";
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

    const vSpan = 0.9 * pxPerCm;
    const vY = mainY + 46;
    ctx.fillStyle = "#13243d";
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
  },

  render(ctx, canvas, currentLang, ui) {
    const clamped = Math.max(0, Math.min(6.0, Number(this.state.jawCm.toFixed(2))));
    const hundredths = Math.round(clamped * 100);
    const msrCm = (Math.floor(hundredths / 10) / 10).toFixed(1);
    const vsd = hundredths % 10;
    const vsdAdd = (vsd * 0.01).toFixed(2);
    const targetTrue = this.state.trueSample[this.state.mode];
    const isTouching = Math.abs(clamped - targetTrue) <= 0.02;

    ui.hintEl.textContent =
      currentLang === "si"
        ? "බාහිර / අභ්‍යන්තර / ගැඹුර තෝරා 2D CANVAS මත DRAG කරන්න"
        : "SELECT MODE & DRAG DIRECTLY ON 2D CANVAS";

    ui.mainTitleEl.textContent = `${this.getModeLabel(currentLang)} · LC = 0.01 cm`;
    ui.mainValEl.innerHTML = `${clamped.toFixed(2)} cm <span style="font-size:13px;color:${
      isTouching ? "#4ade80" : "#94a3b8"
    }">(${
      isTouching
        ? currentLang === "si"
          ? "නිවැරදි ස්පර්ශය! පාඨාංකය ගත හැක"
          : "Proper contact! Ready to read"
        : currentLang === "si"
        ? "වස්තුවට ස්පර්ශ වන තෙක් චලනය කරන්න"
        : "Move until contacting object"
    })</span>`;

    ui.subReadingsEl.innerHTML = `
      <div class="reading-box">
        <small>${currentLang === "si" ? "ප්‍රධාන පරිමාණය (MSR)" : "Main Scale (MSR)"}</small>
        <strong>${msrCm} cm</strong>
      </div>
      <div class="reading-box">
        <small>${currentLang === "si" ? "සමපාත වර්නියර් කොටස (VSD)" : "Coinciding Vernier Div (VSD)"}</small>
        <strong>${vsd} (+${vsdAdd} cm)</strong>
      </div>
      <div class="reading-box">
        <small>${currentLang === "si" ? "ස්ථාවර වස්තු මිනුම" : "Fixed Object Actual Size"}</small>
        <strong>${targetTrue.toFixed(2)} cm</strong>
      </div>
    `;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#0b1628";
    ctx.fillRect(0, 0, w, h);

    const leftPad = 65;
    const pxPerCm = 115;
    const jawX = leftPad + clamped * pxPerCm;

    if (this.state.mode === "external") {
      const cylW = this.state.trueSample.external * pxPerCm;
      const cylH = 74;
      const cylY = 52;

      const grad = ctx.createLinearGradient(0, cylY, 0, cylY + cylH);
      grad.addColorStop(0, "#475569");
      grad.addColorStop(0.35, "#94a3b8");
      grad.addColorStop(0.75, "#334155");
      grad.addColorStop(1, "#1e293b");

      ctx.fillStyle = grad;
      ctx.fillRect(leftPad, cylY, cylW, cylH);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(leftPad, cylY, cylW, cylH);

      ctx.fillStyle = "#64748b";
      ctx.fillRect(leftPad - 12, 26, 12, 138);
      ctx.fillStyle = isTouching ? "#4ade80" : "#38bdf8";
      ctx.fillRect(jawX - 10, 26, 10, 138);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "11.5px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        currentLang === "si"
          ? `ලෝහ සිලින්ඩරය (${this.state.trueSample.external.toFixed(2)} cm)`
          : `Metal Cylinder (${this.state.trueSample.external.toFixed(2)} cm)`,
        leftPad + cylW / 2,
        cylY + cylH / 2 + 4
      );

      this.drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
    } else if (this.state.mode === "internal") {
      const innerSpan = this.state.trueSample.internal * pxPerCm;
      const wallW = 28;
      const pipeY = 48;
      const pipeH = 82;

      ctx.fillStyle = "#475569";
      ctx.fillRect(leftPad - wallW, pipeY, wallW, pipeH);
      ctx.fillRect(leftPad + innerSpan, pipeY, wallW, pipeH);
      ctx.strokeStyle = "#94a3b8";
      ctx.strokeRect(leftPad - wallW, pipeY, wallW, pipeH);
      ctx.strokeRect(leftPad + innerSpan, pipeY, wallW, pipeH);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(leftPad, pipeY + 12, innerSpan, pipeH - 24);
      ctx.setLineDash([]);

      ctx.fillStyle = "#64748b";
      ctx.fillRect(leftPad, pipeY + 20, 10, 32);
      ctx.fillStyle = isTouching ? "#4ade80" : "#38bdf8";
      ctx.fillRect(Math.max(leftPad, jawX - 10), pipeY + 20, 10, 32);

      ctx.fillStyle = "#bae6fd";
      ctx.font = "11.5px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        currentLang === "si"
          ? `අභ්‍යන්තර කුහරය (${this.state.trueSample.internal.toFixed(2)} cm)`
          : `Inner Bore (${this.state.trueSample.internal.toFixed(2)} cm)`,
        leftPad + innerSpan / 2,
        pipeY + 40
      );

      this.drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
    } else {
      const vesselX = 365;
      const vesselW = 175;
      const wallT = 12;
      const rimY = 34;
      const pxPerDepthCm = 28;
      const trueDepthPx = this.state.trueSample.depth * pxPerDepthCm;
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
      ctx.font = "11.5px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        currentLang === "si"
          ? `කෝප්පයේ ගැඹුර = ${this.state.trueSample.depth.toFixed(2)} cm`
          : `Vessel Depth = ${this.state.trueSample.depth.toFixed(2)} cm`,
        45,
        44
      );
      ctx.fillText(
        currentLang === "si"
          ? `කූරේ පහළට ගිය දුර = ${clamped.toFixed(2)} cm`
          : `Depth Rod Extension = ${clamped.toFixed(2)} cm`,
        45,
        68
      );

      this.drawScales(ctx, leftPad, pxPerCm, jawX, vsd);
    }

    ui.controlsEl.innerHTML = "";
    const modes = [
      { id: "external", label: currentLang === "si" ? "බාහිර හනු" : "External Jaws" },
      { id: "internal", label: currentLang === "si" ? "අභ්‍යන්තර හනු" : "Internal Jaws" },
      { id: "depth", label: currentLang === "si" ? "ගැඹුර මනින කූර" : "Depth Rod" }
    ];

    modes.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "action-btn" + (this.state.mode === m.id ? " active" : "");
      b.textContent = m.label;
      b.addEventListener("click", () => {
        this.state.mode = m.id;
        ui.redraw();
      });
      ui.controlsEl.appendChild(b);
    });

    const wrap = document.createElement("label");
    wrap.className = "slider-wrap";
    wrap.innerHTML = `
      <span>${
        this.state.mode === "depth"
          ? currentLang === "si"
            ? "ගැඹුර මනින කූර සකසන්න"
            : "Extend Depth Rod"
          : currentLang === "si"
          ? "වර්නියර් පරිමාණය සකසන්න"
          : "Move Vernier Scale"
      }: ${clamped.toFixed(2)} cm</span>
      <input type="range" min="0" max="6" step="0.01" value="${clamped.toFixed(2)}" />
    `;
    wrap.querySelector("input").addEventListener("input", (e) => {
      this.state.jawCm = parseFloat(e.target.value);
      ui.redraw();
    });
    ui.controlsEl.appendChild(wrap);

    const randBtn = document.createElement("button");
    randBtn.type = "button";
    randBtn.className = "action-btn";
    randBtn.textContent = currentLang === "si" ? "අලුත් වස්තුවක්" : "New Sample";
    randBtn.addEventListener("click", () => {
      this.state.trueSample[this.state.mode] = Number(
        ((Math.floor(Math.random() * 280) + 140) / 100).toFixed(2)
      );
      ui.redraw();
    });
    ui.controlsEl.appendChild(randBtn);
  },

  onDragX(x, currentLang, ui) {
    const leftPad = 65;
    const pxPerCm = 115;
    this.state.jawCm = Math.max(0, Math.min(6.0, Number(((x - leftPad) / pxPerCm).toFixed(2))));
    ui.redraw();
  }
};

if (typeof window.onPracticalLabLoaded === "function") {
  window.onPracticalLabLoaded("p01-vernier-caliper");
}
