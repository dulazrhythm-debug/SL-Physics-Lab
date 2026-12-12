(function () {
  const state = {
    readingMm: 2.36,
    trueWireMm: 2.36
  };

  let isDragging = false;

  function isP02Active() {
    const titleText = document.body ? document.body.innerText : "";
    return (
      typeof selectedPracticalId !== "undefined" &&
      (selectedPracticalId === 2 ||
        selectedPracticalId === "2" ||
        String(selectedPracticalId).includes("02") ||
        String(selectedPracticalId).toLowerCase().includes("micrometer"))
    ) || /micrometer|මයික්‍රොමීටර/i.test(titleText);
  }

  function findCanvas() {
    return (
      (typeof dom !== "undefined" && dom && dom.simCanvas) ||
      document.getElementById("simCanvas") ||
      document.querySelector("canvas")
    );
  }

  function computeParts(valMm) {
    const clamped = Math.max(0, Math.min(10.0, Number(valMm.toFixed(2))));
    const hundredths = Math.round(clamped * 100);
    const msrMm = (Math.floor(hundredths / 50) * 0.5).toFixed(1);
    const csd = hundredths % 50;
    const csdMm = (csd * 0.01).toFixed(2);
    return { clamped, msrMm, csd, csdMm };
  }

  function drawP02() {
    const canvas = findCanvas();
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { clamped, msrMm, csd, csdMm } = computeParts(state.readingMm);
    const touching = Math.abs(clamped - state.trueWireMm) <= 0.02;
    const isSi = typeof lang !== "undefined" && lang === "si";

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#0b1628";
    ctx.fillRect(0, 0, w, h);

    const frameX = 80;
    const midY = Math.round(h * 0.48);

    // U-frame
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(frameX + 85, midY - 45);
    ctx.lineTo(frameX, midY - 45);
    ctx.lineTo(frameX, midY + 72);
    ctx.lineTo(frameX + 190, midY + 72);
    ctx.stroke();
    ctx.lineWidth = 1;

    // Anvil
    const anvilX = frameX + 85;
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(anvilX, midY - 14, 18, 28);

    // Fixed test wire
    const pxPerMm = 22;
    const wireW = Math.max(8, state.trueWireMm * pxPerMm);
    const wireX = anvilX + 18;
    const wireGrad = ctx.createLinearGradient(wireX, 0, wireX + wireW, 0);
    wireGrad.addColorStop(0, "#475569");
    wireGrad.addColorStop(0.5, "#cbd5e1");
    wireGrad.addColorStop(1, "#334155");

    ctx.fillStyle = wireGrad;
    ctx.fillRect(wireX, midY - 40, wireW, 80);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(wireX, midY - 40, wireW, 80);

    // Spindle
    const spindleX = anvilX + 18 + clamped * pxPerMm;
    ctx.fillStyle = touching ? "#4ade80" : "#38bdf8";
    ctx.fillRect(spindleX, midY - 12, 70, 24);

    // Sleeve scale (0.5 mm pitch)
    const sleeveX = Math.min(w - 310, 375);
    const sleeveW = 195;
    const sleeveH = 56;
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

    const mmStep = 14;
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

    // Thimble
    const thimbleX = Math.min(w - 120, sleeveX + 12 + clamped * mmStep);
    ctx.fillStyle = "#1e3a5f";
    ctx.fillRect(thimbleX, midY - 38, 92, 76);
    ctx.strokeStyle = "#38bdf8";
    ctx.strokeRect(thimbleX, midY - 38, 92, 76);

    ctx.fillStyle = "#bae6fd";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("THIMBLE", thimbleX + 46, midY - 16);
    ctx.fillStyle = "#4ade80";
    ctx.fillText(`CSD ${csd}`, thimbleX + 46, midY + 24);

    // Top-left & bottom info
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(
      isSi
        ? `ස්ථාවර කම්බිය: ${state.trueWireMm.toFixed(2)} mm  |  MSR: ${msrMm} mm + CSD (${csd}): ${csdMm} mm = ${clamped.toFixed(2)} mm`
        : `Fixed Wire: ${state.trueWireMm.toFixed(2)} mm  |  MSR: ${msrMm} mm + CSD (${csd}): ${csdMm} mm = ${clamped.toFixed(2)} mm`,
      36,
      34
    );

    ctx.fillStyle = touching ? "#4ade80" : "#94a3b8";
    ctx.fillText(
      touching
        ? isSi
          ? "කම්බියට නිවැරදිව ස්පර්ශයි! පාඨාංකය ගත හැක"
          : "Touching wire cleanly! Reading ready"
        : isSi
        ? "Canvas මත drag කර spindle එක කම්බියට ස්පර්ශ කරන්න"
        : "Drag on canvas to bring spindle onto the wire",
      36,
      h - 18
    );

    // Sync existing reading text boxes if present
    if (typeof dom !== "undefined" && dom) {
      if (dom.mainReadingVal) {
        dom.mainReadingVal.textContent = `${clamped.toFixed(2)} mm`;
      }
      if (dom.simToolbarHint) {
        dom.simToolbarHint.textContent = isSi
          ? "MICROMETER (LC = 0.01 mm) · CANVAS මත DRAG කරන්න"
          : "MICROMETER (LC = 0.01 mm) · DRAG ON CANVAS";
      }
    }
  }

  function handlePointerX(clientX) {
    const canvas = findCanvas();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const x = (clientX - rect.left) * scaleX;
    const anvilInnerX = 183;
    const pxPerMm = 22;
    state.readingMm = Math.max(0, Math.min(10.0, Number(((x - anvilInnerX) / pxPerMm).toFixed(2))));
    drawP02();
  }

  window.addEventListener("load", () => {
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
      if (isP02Active()) {
        drawP02();
      }
    }, 250);
  });
})();
