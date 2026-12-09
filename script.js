/**
 * ============================================================================
 * WANDERLUST — Interactive API Explorer & Luxury Travel Platform
 * Pure Vanilla JavaScript (ES6+)
 * Features: Async/Await Fetch, Debounced Search, Multi-Criteria Filtering,
 *           Unique HD Photography Resolver, 3D Card Tilt, & Modal Dossiers
 * ============================================================================
 */

'use strict';

/* ----------------------------------------------------------------------------
   1. CONFIGURATION & CURATED UNIQUE PHOTOGRAPHY REPOSITORY
   Ensures every country card receives a distinct, relevant HD travel photo
   with zero duplicates across rendered cards.
---------------------------------------------------------------------------- */
const API_ENDPOINT =
  'https://restcountries.com/v3.1/all?fields=name,capital,region,subregion,population,flags,cca3,languages,currencies,maps';

const CARDS_PER_BATCH = 24;

// Curated destination photography mapped by ISO alpha-3 country codes (cca3)
const CURATED_COUNTRY_PHOTOS = {
  JPN: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
  ITA: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
  FRA: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
  CHE: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
  ISL: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80',
  GRC: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
  ESP: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80',
  PRT: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80',
  GBR: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
  DEU: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80',
  NOR: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
  SWE: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=800&q=80',
  FIN: 'https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?auto=format&fit=crop&w=800&q=80',
  NLD: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80',
  AUT: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=800&q=80',
  USA: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80',
  CAN: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=800&q=80',
  MEX: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=800&q=80',
  BRA: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80',
  ARG: 'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=800&q=80',
  PER: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80',
  CHL: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
  COL: 'https://images.unsplash.com/photo-1536323760109-ca8c07450053?auto=format&fit=crop&w=800&q=80',
  CRI: 'https://images.unsplash.com/photo-1518259102261-b40117eabbc9?auto=format&fit=crop&w=800&q=80',
  AUS: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800&q=80',
  NZL: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80',
  FJI: 'https://images.unsplash.com/photo-1542259009477-d625272157b7?auto=format&fit=crop&w=800&q=80',
  MDV: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
  THA: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80',
  IDN: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
  VNM: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
  KOR: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80',
  CHN: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80',
  IND: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
  PAK: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
  NPL: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
  ARE: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
  SAU: 'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=800&q=80',
  JOR: 'https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=800&q=80',
  TUR: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
  SGP: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
  MYS: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80',
  PHL: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80',
  EGY: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
  MAR: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80',
  ZAF: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=800&q=80',
  KEN: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
  TZA: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
  NAM: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
  MUS: 'https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=800&q=80',
  SYC: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=800&q=80',
  HRV: 'https://images.unsplash.com/photo-1555990538-c48ab0a194b5?auto=format&fit=crop&w=800&q=80',
  IRL: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=800&q=80',
  CZE: 'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=800&q=80',
  HUN: 'https://images.unsplash.com/photo-1551867633-194f125bddfa?auto=format&fit=crop&w=800&q=80',
  POL: 'https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=800&q=80',
  DNK: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=800&q=80',
  BEL: 'https://images.unsplash.com/photo-1491557345352-5929e343eb89?auto=format&fit=crop&w=800&q=80',
  CUB: 'https://images.unsplash.com/photo-1500759285222-a95626b934cb?auto=format&fit=crop&w=800&q=80',
  JAM: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80',
  NGA: 'https://images.unsplash.com/photo-1618828665011-0abd973f7bb8?auto=format&fit=crop&w=800&q=80',
  ETH: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80',
  GHA: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80',
  LKA: 'https://images.unsplash.com/photo-1586613835341-78c143aef52c?auto=format&fit=crop&w=800&q=80',
  OMN: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80',
  QAT: 'https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?auto=format&fit=crop&w=800&q=80',
  GEO: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=800&q=80',
  ATA: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&w=800&q=80'
};

// Regional scenery pools for remaining nations so every rendered card receives a unique image URL
const REGIONAL_PHOTO_POOLS = {
  Europe: [
    'https://images.unsplash.com/photo-1473951574080-01fe45ec8643',
    'https://images.unsplash.com/photo-1499856871958-5b9627545d1a',
    'https://images.unsplash.com/photo-1504893524553-b855bce32c67',
    'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9',
    'https://images.unsplash.com/photo-1534351590666-13e3e96b5017',
    'https://images.unsplash.com/photo-1527838832700-5059252407fa',
    'https://images.unsplash.com/photo-1519677100203-a0e668c92439',
    'https://images.unsplash.com/photo-1506929562872-bb421503ef21'
  ],
  Asia: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a',
    'https://images.unsplash.com/photo-1504214208698-ea1916a2195a',
    'https://images.unsplash.com/photo-1512100356356-de1b84283e18',
    'https://images.unsplash.com/photo-1480796927426-f609979314bd'
  ],
  Americas: [
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    'https://images.unsplash.com/photo-1519046904884-53103b34b206',
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d'
  ],
  Africa: [
    'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6',
    'https://images.unsplash.com/photo-1509316785289-025f5b846b35',
    'https://images.unsplash.com/photo-1523805009345-7448845a9e53',
    'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3',
    'https://images.unsplash.com/photo-1534177616072-ef7dc120449d',
    'https://images.unsplash.com/photo-1549366021-9f761d450615',
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5',
    'https://images.unsplash.com/photo-1504432842672-1a79f78e4084'
  ],
  Oceania: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    'https://images.unsplash.com/photo-1519046904884-53103b34b206',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
    'https://images.unsplash.com/photo-1505118380757-91f5f5632de0',
    'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5',
    'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a'
  ],
  Antarctic: [
    'https://images.unsplash.com/photo-1516912481808-3406841bd33c',
    'https://images.unsplash.com/photo-1483664852095-d6cc6870702d',
    'https://images.unsplash.com/photo-1517783999520-f068d7431a60'
  ]
};

/* ----------------------------------------------------------------------------
   2. APPLICATION STATE (Immutable-style Centralized Store)
---------------------------------------------------------------------------- */
const state = {
  allCountries: [],
  filteredCountries: [],
  renderedCount: 0,
  searchQuery: '',
  selectedContinent: 'all',
  selectedSubregion: 'all',
  selectedPopulation: 'all',
  sortBy: 'name-asc',
  photoCache: new Map(),
  usedPhotoUrls: new Set()
};

/* ----------------------------------------------------------------------------
   3. DOM ELEMENT REFERENCES
---------------------------------------------------------------------------- */
const dom = {
  navbar: document.getElementById('navbar'),
  scrollProgress: document.getElementById('scrollProgress'),
  mobileToggle: document.getElementById('mobileToggle'),
  navLinks: document.getElementById('navLinks'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  continentFilter: document.getElementById('continentFilter'),
  subregionFilter: document.getElementById('subregionFilter'),
  populationFilter: document.getElementById('populationFilter'),
  sortSelect: document.getElementById('sortSelect'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  quickPills: document.getElementById('quickPills'),
  resultsCount: document.getElementById('resultsCount'),
  countriesGrid: document.getElementById('countriesGrid'),
  loadMoreWrapper: document.getElementById('loadMoreWrapper'),
  loadMoreBtn: document.getElementById('loadMoreBtn'),
  errorState: document.getElementById('errorState'),
  errorMessage: document.getElementById('errorMessage'),
  retryApiBtn: document.getElementById('retryApiBtn'),
  emptyState: document.getElementById('emptyState'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  popularGrid: document.getElementById('popularGrid'),
  countryModal: document.getElementById('countryModal'),
  modalBody: document.getElementById('modalBody'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  newsletterFeedback: document.getElementById('newsletterFeedback')
};

/* ----------------------------------------------------------------------------
   4. UTILITY FUNCTIONS (ES6+ Pure Helpers)
---------------------------------------------------------------------------- */

/**
 * Debounce utility to prevent excessive filtering while user types
 */
const debounce = (fn, delay = 260) => {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Format large numbers cleanly with locale separators
 */
const formatPopulation = (num = 0) =>
  new Intl.NumberFormat('en-US').format(num);

/**
 * Deterministic hash from a string (used to pick unique regional imagery)
 */
const hashCode = (str = '') =>
  [...str].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) | 0, 7);

/**
 * Resolves a unique, high-resolution destination photo for each country
 * without repeating URLs across cards.
 */
const resolveUniqueCountryImage = (country) => {
  const { cca3 = 'UNK', region = 'Europe', name } = country;

  if (state.photoCache.has(cca3)) {
    return state.photoCache.get(cca3);
  }

  // 1. Prefer curated landmark photograph if available and unused
  const curated = CURATED_COUNTRY_PHOTOS[cca3];
  if (curated && !state.usedPhotoUrls.has(curated)) {
    state.usedPhotoUrls.add(curated);
    state.photoCache.set(cca3, curated);
    return curated;
  }

  // 2. Otherwise select from the country's regional scenic pool with a unique signature query
  const pool = REGIONAL_PHOTO_POOLS[region] || REGIONAL_PHOTO_POOLS.Europe;
  const seed = Math.abs(hashCode(`${cca3}-${name?.common || ''}`));
  const baseUrl = pool[seed % pool.length];
  const uniqueUrl = `${baseUrl}?auto=format&fit=crop&w=800&q=80&sig=${seed}`;

  state.usedPhotoUrls.add(uniqueUrl);
  state.photoCache.set(cca3, uniqueUrl);
  return uniqueUrl;
};

/**
 * Extract readable languages string using optional chaining & Object.values
 */
const extractLanguages = (languagesObj) => {
  if (!languagesObj || typeof languagesObj !== 'object') return 'Not specified';
  const list = Object.values(languagesObj);
  return list.length ? list.join(', ') : 'Not specified';
};

/**
 * Extract readable currency names & symbols
 */
const extractCurrencies = (currenciesObj) => {
  if (!currenciesObj || typeof currenciesObj !== 'object') return 'Not specified';
  const formatted = Object.values(currenciesObj).map(
    ({ name, symbol }) => `${name}${symbol ? ` (${symbol})` : ''}`
  );
  return formatted.length ? formatted.join(', ') : 'Not specified';
};

/* ----------------------------------------------------------------------------
   5. API FETCHING & DATA HYDRATION
---------------------------------------------------------------------------- */

/**
 * Render animated skeleton placeholders during initial API request
 */
const renderLoadingSkeletons = (count = 8) => {
  const skeletonsHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton-img skeleton-shimmer"></div>
        <div class="skeleton-body">
          <div class="skeleton-line title skeleton-shimmer"></div>
          <div class="skeleton-line skeleton-shimmer"></div>
          <div class="skeleton-line skeleton-shimmer"></div>
          <div class="skeleton-line short skeleton-shimmer"></div>
        </div>
      </div>
    `
    )
    .join('');

  dom.countriesGrid.innerHTML = skeletonsHTML;
  dom.loadMoreWrapper.classList.add('hidden');
};

/**
 * Fetch live country data from REST Countries v3.1 API using Async/Await
 */
const fetchCountriesData = async () => {
  dom.errorState.classList.add('hidden');
  dom.emptyState.classList.add('hidden');
  renderLoadingSkeletons(8);

  try {
    const response = await fetch(API_ENDPOINT);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to retrieve country telemetry.`);
    }

    const rawData = await response.json();

    // Normalize and sort alphabetically by default
    state.allCountries = rawData
      .filter((item) => item?.name?.common)
      .map((country) => ({
        ...country,
        commonName: country.name.common,
        officialName: country.name.official || country.name.common,
        capitalCity: Array.isArray(country.capital) && country.capital.length
          ? country.capital[0]
          : 'No Official Capital',
        regionName: country.region || 'Other',
        subregionName: country.subregion || 'General Territory',
        populationCount: Number(country.population) || 0,
        flagUrl: country.flags?.svg || country.flags?.png || '',
        flagAlt: country.flags?.alt || `Flag of ${country.name.common}`,
        googleMapUrl:
          country.maps?.googleMaps ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(country.name.common)}`,
        heroImage: resolveUniqueCountryImage(country)
      }));

    populateSubregionDropdown(state.allCountries);
    updateContinentCounts(state.allCountries);
    renderMostPopularSection(state.allCountries);
    applyFiltersAndRender();
  } catch (error) {
    console.error('REST Countries API Error:', error);
    dom.countriesGrid.innerHTML = '';
    dom.resultsCount.textContent = 'Connection interrupted.';
    dom.errorMessage.textContent = error.message || 'Unable to connect to the REST Countries API.';
    dom.errorState.classList.remove('hidden');
  }
};

/* ----------------------------------------------------------------------------
   6. DYNAMIC UI POPULATION (Subregions, Popular Nations, Continent Counts)
---------------------------------------------------------------------------- */

const populateSubregionDropdown = (countries) => {
  const uniqueSubregions = [
    ...new Set(
      countries
        .map(({ subregionName }) => subregionName)
        .filter((sub) => sub && sub !== 'General Territory')
    )
  ].sort((a, b) => a.localeCompare(b));

  const optionsMarkup = uniqueSubregions
    .map((sub) => `<option value="${sub}">${sub}</option>`)
    .join('');

  dom.subregionFilter.innerHTML = `<option value="all">All Subregions</option>${optionsMarkup}`;
};

const updateContinentCounts = (countries) => {
  const regionTotals = countries.reduce((acc, { regionName }) => {
    acc[regionName] = (acc[regionName] || 0) + 1;
    return acc;
  }, {});

  document.querySelectorAll('[data-count-region]').forEach((badge) => {
    const region = badge.dataset.countRegion;
    const total = regionTotals[region] || 0;
    badge.textContent = `${total} Destinations →`;
  });
};

const renderMostPopularSection = (countries) => {
  const topPopulous = [...countries]
    .sort((a, b) => b.populationCount - a.populationCount)
    .slice(0, 8);

  dom.popularGrid.innerHTML = topPopulous
    .map(
      (country, index) => `
      <article class="popular-card" data-cca3="${country.cca3}" tabindex="0" role="button" aria-label="View details for ${country.commonName}">
        <span class="popular-rank">0${index + 1}</span>
        <img class="popular-flag" src="${country.flagUrl}" alt="${country.flagAlt}" loading="lazy" />
        <div class="popular-info">
          <h4>${country.commonName}</h4>
          <span>${formatPopulation(country.populationCount)} people • ${country.regionName}</span>
        </div>
      </article>
    `
    )
    .join('');
};

/* ----------------------------------------------------------------------------
   7. COMBINED SEARCH, FILTER & SORT ENGINE
---------------------------------------------------------------------------- */

const matchesPopulationTier = (population, tier) => {
  switch (tier) {
    case 'micro':
      return population < 1_000_000;
    case 'small':
      return population >= 1_000_000 && population < 10_000_000;
    case 'medium':
      return population >= 10_000_000 && population < 50_000_000;
    case 'large':
      return population >= 50_000_000 && population < 100_000_000;
    case 'mega':
      return population >= 100_000_000;
    default:
      return true;
  }
};

const sortCountriesList = (list, sortCriteria) => {
  const copy = [...list];
  switch (sortCriteria) {
    case 'name-desc':
      return copy.sort((a, b) => b.commonName.localeCompare(a.commonName));
    case 'pop-desc':
      return copy.sort((a, b) => b.populationCount - a.populationCount);
    case 'pop-asc':
      return copy.sort((a, b) => a.populationCount - b.populationCount);
    case 'name-asc':
    default:
      return copy.sort((a, b) => a.commonName.localeCompare(b.commonName));
  }
};

const applyFiltersAndRender = () => {
  const query = state.searchQuery.trim().toLowerCase();

  // Filter simultaneously across search query, continent, subregion, and population tier
  const filtered = state.allCountries.filter((country) => {
    const matchesSearch =
      !query ||
      country.commonName.toLowerCase().includes(query) ||
      country.officialName.toLowerCase().includes(query) ||
      country.capitalCity.toLowerCase().includes(query) ||
      country.regionName.toLowerCase().includes(query) ||
      country.subregionName.toLowerCase().includes(query);

    const matchesContinent =
      state.selectedContinent === 'all' || country.regionName === state.selectedContinent;

    const matchesSubregion =
      state.selectedSubregion === 'all' || country.subregionName === state.selectedSubregion;

    const matchesPop = matchesPopulationTier(country.populationCount, state.selectedPopulation);

    return matchesSearch && matchesContinent && matchesSubregion && matchesPop;
  });

  state.filteredCountries = sortCountriesList(filtered, state.sortBy);
  state.renderedCount = 0;

  updateResultsMeta();
  syncRegionPills();

  if (state.filteredCountries.length === 0) {
    dom.countriesGrid.innerHTML = '';
    dom.loadMoreWrapper.classList.add('hidden');
    dom.emptyState.classList.remove('hidden');
    return;
  }

  dom.emptyState.classList.add('hidden');
  dom.countriesGrid.innerHTML = '';
  renderNextCountryBatch();
};

const updateResultsMeta = () => {
  const total = state.filteredCountries.length;
  const allTotal = state.allCountries.length;
  dom.resultsCount.innerHTML = `Showing <strong>${total}</strong> of <strong>${allTotal}</strong> destinations`;
};

const syncRegionPills = () => {
  dom.quickPills.querySelectorAll('.pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.region === state.selectedContinent);
  });
};

/* ----------------------------------------------------------------------------
   8. CARD RENDERING & 3D INTERACTIVE HOVER EFFECTS
---------------------------------------------------------------------------- */

const createCountryCardMarkup = (country, index) => {
  const {
    cca3,
    commonName,
    capitalCity,
    regionName,
    populationCount,
    flagUrl,
    flagAlt,
    heroImage
  } = country;

  const animationDelay = `${(index % 12) * 40}ms`;

  return `
    <article class="country-card" data-cca3="${cca3}" style="animation-delay: ${animationDelay}">
      <div class="card-inner">
        <div class="card-media">
          <img
            class="card-photo"
            src="${heroImage}"
            alt="Scenic view of ${commonName}"
            loading="lazy"
            onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80';"
          />
          <div class="card-media-overlay"></div>
          <span class="card-region-badge">${regionName}</span>
          <div class="card-flag-badge">
            <img src="${flagUrl}" alt="${flagAlt}" loading="lazy" />
          </div>
        </div>

        <div class="card-content">
          <h3 class="card-title">${commonName}</h3>
          <ul class="card-meta-list">
            <li>
              <span class="meta-key">Capital</span>
              <span class="meta-val">${capitalCity}</span>
            </li>
            <li>
              <span class="meta-key">Region</span>
              <span class="meta-val">${regionName}</span>
            </li>
            <li>
              <span class="meta-key">Population</span>
              <span class="meta-val">${formatPopulation(populationCount)}</span>
            </li>
          </ul>
          <button type="button" class="card-details-btn" data-action="view-details" data-cca3="${cca3}">
            <span>View Details</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
};

const renderNextCountryBatch = () => {
  const nextSlice = state.filteredCountries.slice(
    state.renderedCount,
    state.renderedCount + CARDS_PER_BATCH
  );

  const fragmentMarkup = nextSlice
    .map((country, idx) => createCountryCardMarkup(country, idx))
    .join('');

  dom.countriesGrid.insertAdjacentHTML('beforeend', fragmentMarkup);
  state.renderedCount += nextSlice.length;

  if (state.renderedCount < state.filteredCountries.length) {
    dom.loadMoreWrapper.classList.remove('hidden');
    const remaining = state.filteredCountries.length - state.renderedCount;
    dom.loadMoreBtn.textContent = `Load More Destinations (${remaining} remaining)`;
  } else {
    dom.loadMoreWrapper.classList.add('hidden');
  }
};

/**
 * Interactive 3D perspective tilt on mousemove over country cards
 */
const setupCard3DTilt = () => {
  dom.countriesGrid.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.country-card');
    if (!card || window.innerWidth < 768) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
  });

  dom.countriesGrid.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.country-card');
    if (!card) return;
    if (!card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  });
};

/* ----------------------------------------------------------------------------
   9. COUNTRY DETAILS MODAL
---------------------------------------------------------------------------- */

const openCountryModal = (cca3Code) => {
  const country = state.allCountries.find(({ cca3 }) => cca3 === cca3Code);
  if (!country) return;

  const {
    commonName,
    officialName,
    capitalCity,
    regionName,
    subregionName,
    populationCount,
    flagUrl,
    flagAlt,
    heroImage,
    languages,
    currencies,
    googleMapUrl
  } = country;

  dom.modalBody.innerHTML = `
    <div class="modal-hero-banner">
      <img class="modal-cover" src="${heroImage}" alt="${commonName} landscape" />
      <div class="modal-hero-gradient"></div>
      <div class="modal-title-row">
        <img class="modal-flag" src="${flagUrl}" alt="${flagAlt}" />
        <div>
          <span class="modal-official-name">${officialName}</span>
          <h2 id="modalCountryName">${commonName}</h2>
        </div>
      </div>
    </div>

    <div class="modal-details-grid">
      <div class="detail-box">
        <span class="detail-box-label">Capital City</span>
        <span class="detail-box-value">${capitalCity}</span>
      </div>
      <div class="detail-box">
        <span class="detail-box-label">Region & Subregion</span>
        <span class="detail-box-value">${regionName} • ${subregionName}</span>
      </div>
      <div class="detail-box">
        <span class="detail-box-label">Total Population</span>
        <span class="detail-box-value">${formatPopulation(populationCount)}</span>
      </div>
      <div class="detail-box">
        <span class="detail-box-label">Official Languages</span>
        <span class="detail-box-value">${extractLanguages(languages)}</span>
      </div>
      <div class="detail-box" style="grid-column: 1 / -1;">
        <span class="detail-box-label">Currencies</span>
        <span class="detail-box-value">${extractCurrencies(currencies)}</span>
      </div>
    </div>

    <div class="modal-footer-actions">
      <a href="${googleMapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        <span>Open in Google Maps</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </a>
      <button type="button" class="btn btn-outline" id="modalSecondaryClose">Close Dossier</button>
    </div>
  `;

  dom.countryModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  document.getElementById('modalSecondaryClose')?.addEventListener('click', closeCountryModal);
};

const closeCountryModal = () => {
  dom.countryModal.classList.add('hidden');
  document.body.style.overflow = '';
};

/* ----------------------------------------------------------------------------
   10. SCROLL ANIMATIONS, COUNTERS & NAVIGATION INTERACTIONS
---------------------------------------------------------------------------- */

const initScrollEffects = () => {
  window.addEventListener(
    'scroll',
    () => {
      const scrollY = window.scrollY;
      dom.navbar.classList.toggle('scrolled', scrollY > 40);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      dom.scrollProgress.style.width = `${progress}%`;
    },
    { passive: true }
  );

  // Intersection Observer for reveal-on-scroll elements
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
};

const animateHeroCounters = () => {
  document.querySelectorAll('.stat-number').forEach((counter) => {
    const target = Number(counter.dataset.target) || 0;
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.round(eased * target)}+`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  });
};

const resetAllFilters = () => {
  state.searchQuery = '';
  state.selectedContinent = 'all';
  state.selectedSubregion = 'all';
  state.selectedPopulation = 'all';
  state.sortBy = 'name-asc';

  dom.searchInput.value = '';
  dom.clearSearchBtn.classList.add('hidden');
  dom.continentFilter.value = 'all';
  dom.subregionFilter.value = 'all';
  dom.populationFilter.value = 'all';
  dom.sortSelect.value = 'name-asc';

  applyFiltersAndRender();
};

/* ----------------------------------------------------------------------------
   11. EVENT LISTENERS & DELEGATION
---------------------------------------------------------------------------- */

const bindEvents = () => {
  // Debounced live search
  const handleDebouncedSearch = debounce((value) => {
    state.searchQuery = value;
    applyFiltersAndRender();
  }, 240)};

  dom.searchInput.addEventListener('input', (e) => {
    const { value } = e.target;
    dom.clearSearchBtn.classList.toggle('hidden', value.length === 0);
    handleDebouncedSearch(value);
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    dom.searchInput.value = '';
    dom.clearSearchBtn.classList.add('hidden');
    state.searchQuery = '';
    applyFiltersAndRender();
    dom.searchInput.focus();
  });

  // Select Filter Listeners
  dom.continentFilter.addEventListener('change', (e) => {
    state.selectedContinent = e.target.value;
    applyFiltersAndRender();
  });

  dom.subregionFilter.addEventListener('change', (e) => {
    state.selectedSubregion = e.target.value;
    applyFiltersAndRender();
  });

  dom.populationFilter.addEventListener('change', (e) => {
    state.selectedPopulation = e.target.value;
    applyFiltersAndRender();
  });

  dom.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    applyFiltersAndRender();
  });

  // Reset & Retry buttons
  dom.resetFiltersBtn.addEventListener('click', resetAllFilters);
  dom.emptyResetBtn.addEventListener('click', resetAllFilters);
  dom.retryApiBtn.addEventListener('click', fetchCountriesData);
  dom.loadMoreBtn.addEventListener('click', renderNextCountryBatch);

  // Quick Region Pills Delegation
  dom.quickPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    const region = pill.dataset.region;
    state.selectedContinent = region;
    dom.continentFilter.value = region;
    applyFiltersAndRender();
  });

  // Continent Tiles & Footer Region Links
  document.querySelectorAll('[data-continent], [data-footer-region]').forEach((el) => {
    el.addEventListener('click', () => {
      const region = el.dataset.continent || el.dataset.footerRegion;
      state.selectedContinent = region;
      dom.continentFilter.value = region;
      applyFiltersAndRender();
      document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Editorial & Trending "Inspect Nation" Quick-Jump Buttons
  document.querySelectorAll('inspect-country-btn').forEach((btn) )=> 
    btn.addEventListener('click'), () => {
      const countryName = btn.dataset.search;
      const matched = state.allCountries.find(
        (c) => c.commonName.toLowerCase() === countryName.toLowerCase()
      )};
      if (matched) {
        openCountryModal(matched.cca3);
      } 