// HomeLedger charts — small inline SVG, drawn from the household's own numbers.
// No library, no canvas, no network.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Donut of spending by category. slices: [{label, value, color}]; total is a number.
export function donutChart(slices, total, size = 220) {
  const totalText = "$" + Number(total).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rInner = rOuter - 34;
  let angle = 0;
  const parts = [];
  for (const s of slices) {
    if (s.value <= 0) continue;
    const sweep = (s.value / total) * 360;
    if (sweep >= 359.9) {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${(rOuter + rInner) / 2}" fill="none" stroke="${s.color}" stroke-width="${rOuter - rInner}"/>`);
    } else {
      parts.push(`<path d="${arcPath(cx, cy, rOuter, rInner, angle, angle + sweep - 0.6)}" fill="${s.color}"><title>${escapeHtml(s.label)} — ${escapeHtml(s.value)}</title></path>`);
    }
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${parts.join("")}
<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-center" fill="#22312a">Total spent</text>
<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="15" font-weight="700" fill="#22312a">${escapeHtml(totalText)}</text>
</svg>`;
}

// Grouped monthly bars: income vs spent for the last six months.
export function trendBars(months) {
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  const height = 160;
  const cols = months
    .map((m) => {
      const incomeH = Math.max(4, Math.round((m.income / max) * height));
      const spentH = Math.max(4, Math.round((m.spent / max) * height));
      return `<div class="bar-col">
        <b>$${m.spent.toLocaleString("en-US")}</b>
        <div style="display:flex;align-items:flex-end;justify-content:center;gap:5px;height:${height}px">
          <div style="width:26px;height:${incomeH}px;background:#7ba05b;border-radius:6px 6px 0 0" title="Income $${m.income.toLocaleString("en-US")}"></div>
          <div style="width:26px;height:${spentH}px;background:#c96f3f;border-radius:6px 6px 0 0" title="Spent $${m.spent.toLocaleString("en-US")}"></div>
        </div>
        <label>${m.label}</label>
      </div>`;
    })
    .join("");
  return `<div class="bars" style="height:auto" role="img" aria-label="Monthly income and spending bar chart">${cols}</div>
  <p class="small muted" style="margin:.6rem 0 0"><span style="color:#7ba05b">■</span> Income &nbsp; <span style="color:#c96f3f">■</span> Spent</p>`;
}
