# SPEC — best-national-statistics-site-20261126-0539

## Concept
**NusaData — Indonesia in Numbers.** An original national statistics site for
Indonesia (BPS / World Bank / UNDP figures, every figure labelled with source
and year). Single-page app, hash routes, hand-rolled inline SVG charts, zero
network requests, zero libraries, system fonts only — small first load.

## Pages (hash routes, all reached by nav links)
1. `#/overview` — hero stat cards (population, GDP, growth, HDI), GDP-growth
   line chart 2015–2024, sector donut, at-a-glance table.
2. `#/population` — age-structure bars, life expectancy, density, urban share,
   fertility, growth.
3. `#/economy` — GDP, GDP per capita (USD/IDR toggle), GDP-per-capita line
   chart, growth chart, sector bars, inflation / unemployment / poverty
   (BPS), FDI.
4. `#/health` — life expectancy, infant & under-5 mortality, maternal
   mortality, stunting, physicians, beds, health spend, electricity, internet.
5. `#/education` — literacy, enrolment (primary/secondary/tertiary),
   pupil–teacher ratios, education spend.
6. `#/regions` — island-group table (7 groups, mid-2025, sums to 284.4M),
   top-5 provinces bar chart, sort + search controls, Java 55.6% callout.
7. `#/sources` — every figure with source + year + method note.

## Working controls (all real, no placeholders)
- Nav links switch routes (hash router, active state).
- Economy: USD/IDR currency toggle (rate labelled), chart metric toggle
  (growth % ↔ GDP per capita $).
- Regions: sort table by name/population/share, search box filters rows.
- Every chart is drawn from data.js; every figure shows source + year.

## Data (verified live 26 Nov 2026, World Bank WDI/MFMOD, BPS, UNDP, CIA)
- Population 283.5M (2024, WB), 4th in the world; density 149/km²; urban 58.8%.
- GDP $1,396.3B (2024, WB), 16th; per capita $4,933; growth 5.0%; PPP $4.10T.
- Inflation 1.57% (BPS 2024); unemployment 4.91% (BPS Aug 2024);
  poverty 8.57% (BPS Sep 2024); Gini 34.9; FDI $24.2B.
- Life expectancy 71.3 yrs (2024, WB); HDI 0.728 (UNDP 2023, rank 113/193).
- Sectors (GVA 2024): agriculture 12.6%, industry 39.3%, services 43.8%.
- Growth 2015–2024: 4.9, 5.0, 5.1, 5.2, 5.0, −2.1, 3.7, 5.3, 5.0, 5.0.
- GDP/capita 2015–2024 ($): 3332, 3563, 3838, 3894, 4135, 3872, 4293, 4726, 4860, 4933.
- Island groups mid-2025 (BPS): Java 158.08M, Sumatra 62.26M, Sulawesi 21.04M,
  Kalimantan 17.95M, Nusa Tenggara 15.94M, Papua 5.82M, Maluku 3.34M.
- Top provinces 2025 (BPS): Jawa Barat 50.76M, Jawa Timur 42.09M,
  Jawa Tengah 38.23M, Sumatera Utara 15.98M, Banten 12.64M.

## Files
- `main.ts` — copies app/ + screenshots/ to /output, writes dossier.json
  via vendor/makefun-frontend.ts (kit copy, unchanged).
- `app/index.html` — shell, nav, `<div id="view">`, loads main.js (module).
- `app/style.css` — all styling, system fonts, responsive (phone ≤640px).
- `app/data.js` — all figures + sources (single source of truth).
- `app/charts.js` — barChart / lineChart / donutChart (SVG strings).
- `app/views.js` — one render function per route (HTML strings).
- `app/main.js` — router + control wiring (toggle, sort, search).
- `screenshots/` — 4 JPEGs: 1-overview, 2-economy, 3-regions (1280×800),
  4-phone (390×844).

## Title (spec-sheet, 85–104 chars, counted after build)
Draft: "Indonesia in Numbers: 283.5M people, $1.40T GDP, 38 provinces, 7 pages,
12 charts" — verify length + chart count before submit; adjust to reality.
