// NusaData charts — hand-rolled inline SVG, no libraries, no network.
// Every builder takes plain data and returns an SVG string.

// Horizontal bars with value labels. items: [{label, value, color?}]
export function barChart(items, { max = null, unit = '', width = 640, rowH = 34, labelW = 150 } = {}) {
  const top = Math.max(...items.map((d) => d.value), max ?? 0);
  const barW = width - labelW - 70;
  const height = items.length * rowH + 8;
  const rows = items.map((d, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, Math.round((d.value / top) * barW));
    const color = d.color || '#0f766e';
    return `<g><text x="0" y="${y + 15}" class="chart-label">${escapeHtml(d.label)}</text>` +
      `<rect x="${labelW}" y="${y}" width="${w}" height="20" rx="4" fill="${color}"/>` +
      `<text x="${labelW + w + 8}" y="${y + 15}" class="chart-value">${formatValue(d.value)}${unit}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Bar chart">${rows}</svg>`;
}

// Line chart with dots and year labels. points: [{year, value}]
export function lineChart(points, { width = 640, height = 230, unit = '', min = null, max = null } = {}) {
  const values = points.map((p) => p.value);
  let lo = min ?? Math.min(...values);
  let hi = max ?? Math.max(...values);
  if (lo === hi) { hi = lo + 1; }
  const pad = (hi - lo) * 0.15;
  lo -= pad; hi += pad;
  const left = 44, right = 12, top = 14, bottom = 28;
  const x = (i) => left + (i * (width - left - right)) / (points.length - 1);
  const y = (v) => top + ((hi - v) * (height - top - bottom)) / (hi - lo);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const gy = top + f * (height - top - bottom);
    return `<line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}" class="grid"/>`;
  }).join('');
  const dots = points.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#0f766e"/>` +
    `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" class="chart-value">${formatValue(p.value)}${unit}</text>` +
    `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" class="chart-label">${p.year}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Line chart">${grid}` +
    `<path d="${path}" fill="none" stroke="#0f766e" stroke-width="2.5"/>${dots}</svg>`;
}

// Donut chart with a centre label. items: [{label, value, color}]
export function donutChart(items, { size = 240, hole = 0.62, centre = '' } = {}) {
  const total = items.reduce((s, d) => s + d.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 4;
  let angle = -Math.PI / 2;
  const slices = items.map((d) => {
    const frac = d.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ir = r * hole;
    const ix0 = cx + ir * Math.cos(a0), iy0 = cy + ir * Math.sin(a0);
    const ix1 = cx + ir * Math.cos(a1), iy1 = cy + ir * Math.sin(a1);
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} ` +
      `L${ix1.toFixed(1)},${iy1.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${ix0.toFixed(1)},${iy0.toFixed(1)} Z" fill="${d.color}"/>`;
  }).join('');
  const legend = items.map((d) =>
    `<span class="legend-item"><span class="swatch" style="background:${d.color}"></span>` +
    `${escapeHtml(d.label)} — ${formatValue(d.value)}%</span>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">${slices}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-centre">${escapeHtml(centre)}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="chart-label">of GDP</text></svg>` +
    `<div class="legend">${legend}</div></div>`;
}

export function formatValue(v) {
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 10) / 10);
}

export function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
