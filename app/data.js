// NusaData — Indonesia in Numbers.
// Every figure below was checked against an official source (World Bank WDI /
// MFMOD, Statistics Indonesia / BPS, UNDP, CIA World Factbook) on 26 Nov 2026.
// Each figure carries its source and year; the Sources page lists them all.

// Headline figures (2024 unless noted).
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '283.5M', note: '4th largest in the world', source: 'World Bank WDI', year: 2024 },
  { key: 'gdp', label: 'GDP', value: '$1.40T', note: '16th largest economy', source: 'World Bank WDI', year: 2024 },
  { key: 'growth', label: 'GDP growth', value: '5.0%', note: 'Real growth, year on year', source: 'World Bank', year: 2024 },
  { key: 'gdpCapita', label: 'GDP per capita', value: '$4,933', note: 'Current US$', source: 'World Bank', year: 2024 },
  { key: 'hdi', label: 'Human Development Index', value: '0.728', note: 'Rank 113 of 193 — High', source: 'UNDP', year: 2023 },
  { key: 'life', label: 'Life expectancy', value: '71.3 yrs', note: 'Women 73.3 · Men 69.0 (2023)', source: 'World Bank WDI', year: 2024 },
];

// GDP growth, real % per year (World Bank).
export const GROWTH = [
  { year: 2015, value: 4.9 }, { year: 2016, value: 5.0 }, { year: 2017, value: 5.1 },
  { year: 2018, value: 5.2 }, { year: 2019, value: 5.0 }, { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 }, { year: 2022, value: 5.3 }, { year: 2023, value: 5.0 },
  { year: 2024, value: 5.0 },
];

// GDP per capita, current US$ (World Bank MFMOD).
export const GDP_CAPITA = [
  { year: 2015, value: 3332 }, { year: 2016, value: 3563 }, { year: 2017, value: 3838 },
  { year: 2018, value: 3894 }, { year: 2019, value: 4135 }, { year: 2020, value: 3872 },
  { year: 2021, value: 4293 }, { year: 2022, value: 4726 }, { year: 2023, value: 4860 },
  { year: 2024, value: 4933 },
];

// Gross value added shares of GDP, % (World Bank, 2024). The remaining 4.3%
// is net taxes on products.
export const SECTORS = [
  { label: 'Services', value: 43.8, color: '#0f766e' },
  { label: 'Industry', value: 39.3, color: '#b45309' },
  { label: 'Agriculture', value: 12.6, color: '#4d7c0f' },
  { label: 'Net taxes on products', value: 4.3, color: '#94a3b8' },
];

// Population structure (World Bank WDI, 2024 unless noted).
export const POPULATION = {
  total: { value: '283.5 million', source: 'World Bank WDI', year: 2024 },
  rank: { value: '4th', note: 'Most populous country', source: 'World Bank', year: 2024 },
  density: { value: '149 per km²', source: 'World Bank WDI', year: 2023 },
  growth: { value: '0.8% a year', source: 'World Bank WDI', year: 2024 },
  urban: { value: '58.8%', note: 'of people live in urban areas', source: 'World Bank WDI', year: 2024 },
  fertility: { value: '2.13', note: 'births per woman', source: 'World Bank WDI', year: 2023 },
  age: [
    { label: 'Ages 0–14', value: 24.6, color: '#0f766e' },
    { label: 'Ages 15–64', value: 68.1, color: '#b45309' },
    { label: 'Ages 65+', value: 7.3, color: '#334155' },
  ],
  life: [
    { label: 'All', value: 71.3 }, { label: 'Women', value: 73.3 }, { label: 'Men', value: 69.0 },
  ],
};

// Economy detail (BPS = Statistics Indonesia; WB = World Bank).
export const ECONOMY = [
  { label: 'GDP', usd: '$1,396.3 billion', idr: 'Rp 22,341 trillion', source: 'World Bank WDI', year: 2024 },
  { label: 'GDP per capita', usd: '$4,933', idr: 'Rp 78.9 million', source: 'World Bank', year: 2024 },
  { label: 'GDP (PPP)', usd: '$4.10 trillion', idr: 'Rp 65,600 trillion', source: 'CIA World Factbook', year: 2024 },
  { label: 'GDP per capita (PPP)', usd: '$14,500', idr: 'Rp 232 million', source: 'CIA World Factbook', year: 2024 },
  { label: 'Inflation (CPI)', usd: '1.57%', idr: '1.57%', source: 'BPS', year: 2024 },
  { label: 'Open unemployment', usd: '4.91%', idr: '4.91%', source: 'BPS, August survey', year: 2024 },
  { label: 'Poverty rate', usd: '8.57%', idr: '8.57%', source: 'BPS, September survey', year: 2024 },
  { label: 'Gini index', usd: '34.9', idr: '34.9', source: 'World Bank WDI', year: 2024 },
  { label: 'Foreign direct investment', usd: '$24.2 billion', idr: 'Rp 387 trillion', source: 'World Bank WDI', year: 2024 },
  { label: 'Labour force', usd: '143.1 million', idr: '143.1 million', source: 'World Bank / ILO', year: 2024 },
];

// Health (World Bank WDI unless noted).
export const HEALTH = [
  { label: 'Life expectancy at birth', value: '71.3 years', source: 'World Bank WDI', year: 2024 },
  { label: 'Infant mortality', value: '15.2 per 1,000 live births', source: 'World Bank WDI', year: 2024 },
  { label: 'Under-5 mortality', value: '17.7 per 1,000 live births', source: 'World Bank WDI', year: 2024 },
  { label: 'Maternal mortality', value: '140 per 100,000 live births', source: 'World Bank WDI', year: 2023 },
  { label: 'Stunting, children under 5', value: '22%', source: 'World Bank WDI', year: 2023 },
  { label: 'Physicians', value: '0.5 per 1,000 people', source: 'World Bank WDI', year: 2023 },
  { label: 'Hospital beds', value: '14 per 10,000 people', source: 'World Bank WDI', year: 2023 },
  { label: 'Health spending', value: '2.7% of GDP', source: 'World Bank WDI', year: 2023 },
  { label: 'Access to electricity', value: '99.4% of people', source: 'World Bank WDI', year: 2023 },
  { label: 'Internet users', value: '72.8% of people', source: 'World Bank WDI', year: 2024 },
];

// Education (World Bank WDI).
export const EDUCATION = [
  { label: 'Adult literacy', value: '96%', source: 'World Bank WDI', year: 2020 },
  { label: 'Youth literacy (ages 15–24)', value: '93.8%', source: 'World Bank WDI', year: 2022 },
  { label: 'Primary school enrolment', value: '100.0%', source: 'World Bank WDI', year: 2024 },
  { label: 'Secondary school enrolment', value: '98.8%', source: 'World Bank WDI', year: 2024 },
  { label: 'Tertiary enrolment', value: '44.9%', source: 'World Bank WDI', year: 2023 },
  { label: 'Pupil–teacher ratio, primary', value: '20 pupils per teacher', source: 'World Bank WDI', year: 2023 },
  { label: 'Pupil–teacher ratio, secondary', value: '21 pupils per teacher', source: 'World Bank WDI', year: 2023 },
  { label: 'Public spending on education', value: '1.3% of GDP', source: 'World Bank WDI', year: 2023 },
];

// Island groups, mid-2025 population (BPS). Shares are of the 284.4M total.
export const ISLAND_GROUPS = [
  { name: 'Java', population: 158.08, share: 55.6, provinces: 6, largest: 'Jakarta' },
  { name: 'Sumatra', population: 62.26, share: 21.9, provinces: 10, largest: 'Medan' },
  { name: 'Sulawesi', population: 21.04, share: 7.4, provinces: 6, largest: 'Makassar' },
  { name: 'Kalimantan', population: 17.95, share: 6.3, provinces: 5, largest: 'Samarinda' },
  { name: 'Nusa Tenggara', population: 15.94, share: 5.6, provinces: 3, largest: 'Denpasar' },
  { name: 'Papua', population: 5.82, share: 2.0, provinces: 6, largest: 'Jayapura' },
  { name: 'Maluku', population: 3.34, share: 1.2, provinces: 2, largest: 'Ambon' },
];

// Largest provinces, mid-2025 population in millions (BPS).
export const TOP_PROVINCES = [
  { name: 'Jawa Barat', population: 50.76 },
  { name: 'Jawa Timur', population: 42.09 },
  { name: 'Jawa Tengah', population: 38.23 },
  { name: 'Sumatera Utara', population: 15.98 },
  { name: 'Banten', population: 12.64 },
];

// Country facts.
export const FACTS = {
  capital: 'Jakarta',
  language: 'Indonesian',
  currency: 'Rupiah (IDR)',
  landArea: '1,892,555 km²',
  provinces: 38,
  islands: '17,508',
  independence: '17 August 1945',
  totalPopulation2025: '284.4 million',
};

export const USD_IDR_RATE = 16000; // World Bank, 2024 average, rupiah per US$.
export const SOURCES_NOTE =
  'Figures: World Bank World Development Indicators (2024), Statistics Indonesia ' +
  '(BPS) 2024 surveys, UNDP Human Development Report 2023–24, CIA World Factbook. ' +
  'Compiled 26 November 2026. Where two official series differ by a rounding vintage, ' +
  'the page names the series it uses.';
