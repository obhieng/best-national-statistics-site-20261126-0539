// NusaData router — hash routes, currency toggle, chart series toggle,
// regions table sort + search. No network, no libraries.

import { ROUTES, NAV } from './views.js';
import { GROWTH, GDP_CAPITA, ISLAND_GROUPS } from './data.js';
import { lineChart } from './charts.js';

const view = document.getElementById('view');
const nav = document.getElementById('nav');
let currency = 'USD';

function route() {
  const hash = (location.hash || '#/overview').replace(/^#\//, '');
  const key = ROUTES[hash] ? hash : 'overview';
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === key);
    if (a.dataset.route === key) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  view.innerHTML = ROUTES[key].render(currency);
  document.title = `NusaData — ${ROUTES[key].title} · Indonesia in Numbers`;
  window.scrollTo(0, 0);
  wireControls(key);
}

function wireControls(key) {
  // Economy: currency toggle re-renders the economy view.
  view.querySelectorAll('[data-currency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.dataset.currency;
      view.innerHTML = ROUTES.economy.render(currency);
      wireControls('economy');
    });
  });
  // Economy: chart series toggle swaps the chart in place.
  view.querySelectorAll('[data-series]').forEach((btn) => {
    btn.addEventListener('click', () => {
      view.querySelectorAll('[data-series]').forEach((b) => b.classList.toggle('active', b === btn));
      const chart = document.getElementById('econ-chart');
      if (!chart) return;
      chart.innerHTML = btn.dataset.series === 'capita'
        ? lineChart(GDP_CAPITA, { unit: '', min: 3000 })
        : lineChart(GROWTH, { unit: '%' });
    });
  });
  // Regions: sort buttons reorder the table rows.
  view.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      view.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('active', b === btn));
      sortRegions(btn.dataset.sort);
    });
  });
  // Regions: search box filters rows by name.
  const search = document.getElementById('region-search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      view.querySelectorAll('#regions-table tbody tr').forEach((tr) => {
        tr.style.display = tr.dataset.name.includes(q) ? '' : 'none';
      });
    });
  }
}

function sortRegions(by) {
  const tbody = document.querySelector('#regions-table tbody');
  if (!tbody) return;
  const rows = [...ISLAND_GROUPS].sort((a, b) =>
    by === 'name' ? a.name.localeCompare(b.name)
      : by === 'share' ? b.share - a.share
        : b.population - a.population);
  tbody.innerHTML = rows.map((g) =>
    `<tr data-name="${g.name.toLowerCase()}"><td>${g.name}</td>` +
    `<td class="num">${g.population.toFixed(2)}</td><td class="num">${g.share.toFixed(1)}%</td>` +
    `<td class="num">${g.provinces}</td><td>${g.largest}</td></tr>`).join('');
  // Re-apply any active search filter.
  const search = document.getElementById('region-search');
  if (search && search.value.trim()) {
    const q = search.value.trim().toLowerCase();
    tbody.querySelectorAll('tr').forEach((tr) => {
      tr.style.display = tr.dataset.name.includes(q) ? '' : 'none';
    });
  }
}

nav.innerHTML = NAV.map((key) =>
  `<a href="#/${key}" data-route="${key}">${ROUTES[key].title}</a>`).join('');
window.addEventListener('hashchange', route);
route();
