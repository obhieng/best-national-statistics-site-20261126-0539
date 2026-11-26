// NusaData views — one render function per route. Each returns HTML for #view.
// Figures come from data.js only; every section names its source and year.

import { HEADLINE, GROWTH, GDP_CAPITA, SECTORS, POPULATION, ECONOMY, HEALTH, EDUCATION, ISLAND_GROUPS, TOP_PROVINCES, FACTS, SOURCES_NOTE } from './data.js';
import { barChart, lineChart, donutChart, escapeHtml } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source">Source: ${escapeHtml(source)} · ${year}</p>`;
}

function statCards(items) {
  return `<div class="cards">${items.map((d) =>
    `<div class="card"><div class="card-value">${escapeHtml(d.value)}</div>` +
    `<div class="card-label">${escapeHtml(d.label)}</div>` +
    `<div class="card-note">${escapeHtml(d.note || '')}</div></div>`).join('')}</div>`;
}

function figureTable(rows) {
  return `<table class="figures"><thead><tr><th>Indicator</th><th>Figure</th><th>Source · year</th></tr></thead><tbody>` +
    rows.map((r) => `<tr><td>${escapeHtml(r.label)}</td><td class="num">${escapeHtml(r.value)}</td>` +
      `<td>${escapeHtml(r.source)} · ${r.year}</td></tr>`).join('') + `</tbody></table>`;
}

export function renderOverview() {
  return `<section class="hero"><h1>Indonesia in numbers</h1>` +
    `<p class="lede">The 4th most populous country, the 16th largest economy — ` +
    `17,508 islands, 38 provinces, every figure sourced and dated.</p></section>` +
    `<section><h2>Growth, 2015–2024</h2>` +
    `<p>Real GDP growth held near 5% a year for a decade, with one sharp pandemic ` +
    `contraction in 2020 and a 5.3% rebound in 2022.</p>` +
    lineChart(GROWTH, { unit: '%' }) + sourceLine('World Bank', 2024) + `</section>` +
    statCards(HEADLINE) +
    `<section><h2>What the economy is made of</h2>` +
    donutChart(SECTORS, { centre: 'GDP 2024' }) +
    `<p>Services are the largest slice of gross value added, industry second, ` +
    `agriculture still more than an eighth. The 4.3% remainder is net taxes on products.</p>` +
    sourceLine('World Bank, gross value added shares', 2024) + `</section>` +
    `<section><h2>At a glance</h2>` + figureTable([
      { label: 'Capital', value: FACTS.capital, source: '—', year: '—' },
      { label: 'Official language', value: FACTS.language, source: '—', year: '—' },
      { label: 'Currency', value: FACTS.currency, source: '—', year: '—' },
      { label: 'Land area', value: FACTS.landArea, source: 'World Bank WDI', year: 2024 },
      { label: 'Provinces', value: String(FACTS.provinces), source: 'BPS', year: 2025 },
      { label: 'Islands', value: FACTS.islands, source: 'BPS', year: '—' },
      { label: 'Independence', value: FACTS.independence, source: '—', year: '—' },
    ]) + `</section>`;
}

export function renderPopulation() {
  return `<section class="hero"><h1>People</h1>` +
    `<p class="lede">283.5 million people in 2024 — growing 0.8% a year, more than half ` +
    `in cities, and most of them on one island, Java.</p></section>` +
    statCards([
      { label: 'Population', value: POPULATION.total.value, note: '4th in the world', source: '', year: '' },
      { label: 'Density', value: POPULATION.density.value, note: 'people per km²', source: '', year: '' },
      { label: 'Urban share', value: POPULATION.urban.value, note: POPULATION.urban.note, source: '', year: '' },
      { label: 'Fertility rate', value: POPULATION.fertility.value, note: POPULATION.fertility.note, source: '', year: '' },
    ]) +
    `<section><h2>Age structure, 2024</h2>` +
    `<p>Nearly a quarter of Indonesians are under 15 and two in three are of working ` +
    `age — a young country, with the 65-and-over share still under 8%.</p>` +
    barChart(POPULATION.age, { unit: '%' }) + sourceLine('World Bank WDI', 2024) + `</section>` +
    `<section><h2>Life expectancy, years</h2>` +
    barChart(POPULATION.life, { unit: '', max: 80 }) +
    `<p>Women live about four years longer than men. The national figure, 71.3 years, ` +
    `is below the world average of 73.5.</p>` + sourceLine('World Bank WDI', '2024 (men/women 2023)') + `</section>` +
    `<section><h2>The numbers</h2>` + figureTable([
      { label: 'Population', value: '283.5 million', source: 'World Bank WDI', year: 2024 },
      { label: 'Population growth', value: '0.8% a year', source: 'World Bank WDI', year: 2024 },
      { label: 'Population density', value: '149 per km²', source: 'World Bank WDI', year: 2023 },
      { label: 'Urban population', value: '58.8%', source: 'World Bank WDI', year: 2024 },
      { label: 'Fertility rate', value: '2.13 births per woman', source: 'World Bank WDI', year: 2023 },
      { label: 'Ages 0–14', value: '24.6%', source: 'World Bank WDI', year: 2024 },
      { label: 'Ages 15–64', value: '68.1%', source: 'World Bank WDI', year: 2024 },
      { label: 'Ages 65+', value: '7.3%', source: 'World Bank WDI', year: 2024 },
    ]) + `</section>`;
}

export function renderEconomy(currency) {
  const cur = currency === 'IDR' ? 'idr' : 'usd';
  const rows = ECONOMY.map((r) =>
    `<tr><td>${escapeHtml(r.label)}</td><td class="num">${escapeHtml(r[cur])}</td>` +
    `<td>${escapeHtml(r.source)} · ${r.year}</td></tr>`).join('');
  return `<section class="hero"><h1>Economy</h1>` +
    `<p class="lede">A $1.40 trillion economy in 2024 — 16th in the world — growing 5.0% a year, ` +
    `with inflation at 1.57% and open unemployment at 4.91%.</p></section>` +
    `<section><div class="controls"><div class="toggle" role="group" aria-label="Currency">` +
    `<button data-currency="USD" class="${currency === 'USD' ? 'active' : ''}">US dollars</button>` +
    `<button data-currency="IDR" class="${currency === 'IDR' ? 'active' : ''}">Rupiah</button>` +
    `</div><span class="hint">Rupiah at Rp 16,000 per US$ (World Bank, 2024).</span></div>` +
    `<table class="figures"><thead><tr><th>Indicator</th><th>Figure</th><th>Source · year</th></tr></thead>` +
    `<tbody>${rows}</tbody></table></section>` +
    `<section><h2>GDP growth or GDP per capita — pick a series</h2>` +
    `<div class="controls"><div class="toggle" role="group" aria-label="Chart series">` +
    `<button data-series="growth" class="active">GDP growth, %</button>` +
    `<button data-series="capita">GDP per capita, US$</button>` +
    `</div></div><div id="econ-chart">${lineChart(GROWTH, { unit: '%' })}</div>` +
    sourceLine('World Bank', 2024) + `</section>` +
    `<section><h2>Sectors of the economy, 2024</h2>` +
    barChart(SECTORS.slice(0, 3), { unit: '%' }) +
    `<p>Shares of gross value added. Services 43.8%, industry 39.3%, agriculture 12.6%.</p>` +
    sourceLine('World Bank', 2024) + `</section>`;
}

export function renderHealth() {
  return `<section class="hero"><h1>Health</h1>` +
    `<p class="lede">Life expectancy 71.3 years, infant mortality down to 15.2 per 1,000 births — ` +
    `but stunting still touches 22% of children under five.</p></section>` +
    statCards([
      { label: 'Life expectancy', value: '71.3 yrs', note: 'World Bank, 2024', source: '', year: '' },
      { label: 'Infant mortality', value: '15.2', note: 'per 1,000 live births, 2024', source: '', year: '' },
      { label: 'Health spending', value: '2.7%', note: 'of GDP, 2023', source: '', year: '' },
      { label: 'Electricity access', value: '99.4%', note: 'of people, 2023', source: '', year: '' },
    ]) +
    `<section><h2>Mortality, per 1,000 live births</h2>` +
    barChart([
      { label: 'Infant mortality', value: 15.2, color: '#0f766e' },
      { label: 'Under-5 mortality', value: 17.7, color: '#b45309' },
    ], { max: 20 }) + sourceLine('World Bank WDI', 2024) + `</section>` +
    `<section><h2>The numbers</h2>` + figureTable(HEALTH) + `</section>`;
}

export function renderEducation() {
  return `<section class="hero"><h1>Education</h1>` +
    `<p class="lede">Nearly every child is in primary school, 96% of adults can read — but only ` +
    `44.9% of young people reach tertiary education.</p></section>` +
    statCards([
      { label: 'Adult literacy', value: '96%', note: 'World Bank, 2020', source: '', year: '' },
      { label: 'Primary enrolment', value: '100.0%', note: 'World Bank, 2024', source: '', year: '' },
      { label: 'Tertiary enrolment', value: '44.9%', note: 'World Bank, 2023', source: '', year: '' },
      { label: 'Education spending', value: '1.3%', note: 'of GDP, 2023', source: '', year: '' },
    ]) +
    `<section><h2>Enrolment by level, % of the age group</h2>` +
    barChart([
      { label: 'Primary', value: 100.0, color: '#0f766e' },
      { label: 'Secondary', value: 98.8, color: '#b45309' },
      { label: 'Tertiary', value: 44.9, color: '#334155' },
    ], { unit: '%' }) + sourceLine('World Bank WDI', '2024 (tertiary 2023)') + `</section>` +
    `<section><h2>The numbers</h2>` + figureTable(EDUCATION) + `</section>`;
}

export function renderRegions() {
  const rows = ISLAND_GROUPS.map((g) =>
    `<tr data-name="${escapeHtml(g.name.toLowerCase())}"><td>${escapeHtml(g.name)}</td>` +
    `<td class="num">${g.population.toFixed(2)}</td><td class="num">${g.share.toFixed(1)}%</td>` +
    `<td class="num">${g.provinces}</td><td>${escapeHtml(g.largest)}</td></tr>`).join('');
  return `<section class="hero"><h1>Regions</h1>` +
    `<p class="lede">55.6% of Indonesians live on Java — an island smaller than the UK — while ` +
    `Papua, the largest island, holds 2.0%. Seven island groups, 38 provinces, ` +
    `one mid-2025 count of 284.4 million.</p></section>` +
    `<section><h2>Largest provinces, mid-2025</h2>` +
    barChart(TOP_PROVINCES.map((p) => ({ label: p.name, value: p.population, color: '#0f766e' })), { unit: 'M' }) +
    sourceLine('BPS, mid-2025 estimates', 2025) + `</section>` +
    `<section><h2>Island groups</h2>` +
    `<div class="controls"><input id="region-search" type="search" placeholder="Filter island groups…" aria-label="Filter island groups">` +
    `<div class="toggle" role="group" aria-label="Sort table">` +
    `<button data-sort="name">Sort by name</button>` +
    `<button data-sort="population" class="active">Sort by population</button>` +
    `<button data-sort="share">Sort by share</button></div></div>` +
    `<table class="figures" id="regions-table"><thead><tr><th>Island group</th>` +
    `<th>Population (M)</th><th>Share</th><th>Provinces</th><th>Largest city</th></tr></thead>` +
    `<tbody>${rows}</tbody></table>` +
    `<p class="source">Source: BPS mid-2025 estimates, via the provincial counts. ` +
    `Shares are of the 284.4 million national total; they sum to 100%.</p></section>`;
}

export function renderSources() {
  return `<section class="hero"><h1>Sources &amp; method</h1>` +
    `<p class="lede">No figure on this site is unsourced. Each number names the body that ` +
    `published it and the year it describes.</p></section>` +
    `<section><h2>Where the numbers come from</h2><ul class="source-list">` +
    `<li><strong>World Bank, World Development Indicators</strong> — population, GDP, ` +
    `growth, life expectancy, mortality, enrolment, Gini, FDI, labour force (2024 vintage).</li>` +
    `<li><strong>Statistics Indonesia (BPS)</strong> — inflation 1.57% (2024), open ` +
    `unemployment 4.91% (August 2024 survey), poverty 8.57% (September 2024 survey), ` +
    `provincial and island-group populations (mid-2025).</li>` +
    `<li><strong>UNDP, Human Development Report 2023–24</strong> — Human Development ` +
    `Index 0.728, rank 113 of 193.</li>` +
    `<li><strong>CIA World Factbook</strong> — GDP (PPP) $4.10 trillion and GDP per ` +
    `capita (PPP) $14,500 (2024).</li></ul></section>` +
    `<section><h2>Method notes</h2><ul class="source-list">` +
    `<li>Growth and GDP-per-capita series are World Bank figures as published; the ` +
    `per-capita series is the Bank's MFMOD vintage, the headline $4,933 the same vintage.</li>` +
    `<li>Sector shares are shares of gross value added; the 4.3% gap to 100% is net ` +
    `taxes on products.</li>` +
    `<li>Rupiah figures are US-dollar figures converted at Rp 16,000 per US$ ` +
    `(World Bank, 2024 average) and labelled as converted.</li>` +
    `<li>Island-group shares use the mid-2025 national total of 284.4 million; the ` +
    `headline population, 283.5 million, is the World Bank 2024 count — the two ` +
    `totals come from different years, which is why they differ.</li>` +
    `<li>Figures are rounded for display; underlying values are kept to one decimal.</li>` +
    `</ul><p class="source">${escapeHtml(SOURCES_NOTE)}</p></section>`;
}

export const ROUTES = {
  overview: { title: 'Overview', render: renderOverview },
  population: { title: 'People', render: renderPopulation },
  economy: { title: 'Economy', render: (cur) => renderEconomy(cur) },
  health: { title: 'Health', render: renderHealth },
  education: { title: 'Education', render: renderEducation },
  regions: { title: 'Regions', render: renderRegions },
  sources: { title: 'Sources', render: renderSources },
};

export const NAV = ['overview', 'population', 'economy', 'health', 'education', 'regions', 'sources'];
