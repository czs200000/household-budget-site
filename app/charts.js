// Small canvas charts, drawn with plain Canvas 2D — no libraries.
// drawDonut(canvas, slices) and drawBars(canvas, values) both size themselves
// to the canvas element's CSS size times the device pixel ratio.

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

// slices: [{ label, value, color }]. Draws a donut with a hole in the middle
// and a legend-free centre label showing the total.
export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const { ctx, w, h } = setupCanvas(canvas);
  ctx.clearRect(0, 0, w, h);
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 6;
  const inner = outer * 0.62;
  if (total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.fillStyle = "#e8e2d9";
    ctx.fill();
  } else {
    let start = -Math.PI / 2;
    for (const s of slices) {
      const sweep = (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outer, start, start + sweep);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      start += sweep;
    }
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fffdf8";
  ctx.fill();
  ctx.fillStyle = "#5c5648";
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(centerLabel, cx, cy - 4);
  ctx.fillStyle = "#2b2620";
  ctx.font = "bold 17px system-ui, sans-serif";
  ctx.fillText(centerValue, cx, cy + 16);
}

// values: [{ label, value, color }]. Simple vertical bars with value labels.
export function drawBars(canvas, values) {
  const { ctx, w, h } = setupCanvas(canvas);
  ctx.clearRect(0, 0, w, h);
  const max = Math.max(...values.map((v) => v.value), 1);
  const padTop = 26;
  const padBottom = 24;
  const padSide = 8;
  const plotH = h - padTop - padBottom;
  const slot = (w - padSide * 2) / values.length;
  const barW = Math.min(44, slot * 0.55);
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  values.forEach((v, i) => {
    const x = padSide + slot * i + slot / 2;
    const barH = Math.max(2, (v.value / max) * plotH);
    const y = padTop + (plotH - barH);
    ctx.fillStyle = v.color;
    roundRect(ctx, x - barW / 2, y, barW, barH, 5);
    ctx.fill();
    ctx.fillStyle = "#2b2620";
    ctx.fillText(money(v.value), x, y - 6);
    ctx.fillStyle = "#5c5648";
    ctx.fillText(v.label, x, h - 8);
  });
  // baseline
  ctx.strokeStyle = "#d8d0c2";
  ctx.beginPath();
  ctx.moveTo(padSide, padTop + plotH);
  ctx.lineTo(w - padSide, padTop + plotH);
  ctx.stroke();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
