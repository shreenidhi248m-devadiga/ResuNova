import Country from 'country-state-city/lib/country';
import State from 'country-state-city/lib/state';

const ALL_COUNTRIES = Country.getAllCountries();
const ALL_STATES = State.getAllStates();

export const COUNTRY_ITEMS = ALL_COUNTRIES.map((c) => ({
  label: c.name,
  meta: c.isoCode,
  isoCode: c.isoCode,
})).sort((a, b) => a.label.localeCompare(b.label));

export const COUNTRY_OPTIONS = COUNTRY_ITEMS.map((c) => c.label);

const COUNTRY_BY_LOWER_NAME = new Map(
  ALL_COUNTRIES.map((c) => [c.name.toLowerCase(), c]),
);

const COUNTRY_NAME_BY_ISO = new Map(
  ALL_COUNTRIES.map((c) => [c.isoCode, c.name]),
);

const ALL_STATE_ITEMS = ALL_STATES.map((s) => ({
  label: s.name,
  meta: COUNTRY_NAME_BY_ISO.get(s.countryCode) || s.countryCode,
  isoCode: s.isoCode,
  countryCode: s.countryCode,
})).sort((a, b) => a.label.localeCompare(b.label));

const statesByCountryCache = new Map();

let cachedCityModule = null;
let cityModulePromise = null;
const stateCitiesCache = new Map();
const countryCitiesCache = new Map();
let allCitiesCache = null;

export function loadCityModule() {
  if (cachedCityModule) return Promise.resolve(cachedCityModule);
  if (!cityModulePromise) {
    cityModulePromise = import('country-state-city/lib/city').then((mod) => {
      cachedCityModule = mod.default || mod;
      return cachedCityModule;
    });
  }
  return cityModulePromise;
}

export function resolveCountryMeta(countryName) {
  const clean = String(countryName || '').trim().toLowerCase();
  if (!clean) return null;
  return COUNTRY_BY_LOWER_NAME.get(clean) || null;
}

export function resolveStateMeta(stateName, countryName) {
  const cleanState = String(stateName || '').trim().toLowerCase();
  if (!cleanState) return null;
  const countryMeta = resolveCountryMeta(countryName);
  if (countryMeta) {
    const states = State.getStatesOfCountry(countryMeta.isoCode) || [];
    return states.find((s) => s.name.toLowerCase() === cleanState) || null;
  }
  return ALL_STATES.find((s) => s.name.toLowerCase() === cleanState) || null;
}

export function getStatesForCountry(countryName) {
  const countryMeta = resolveCountryMeta(countryName);
  if (!countryMeta) {
    return ALL_STATE_ITEMS;
  }
  if (statesByCountryCache.has(countryMeta.isoCode)) {
    return statesByCountryCache.get(countryMeta.isoCode);
  }
  const raw = State.getStatesOfCountry(countryMeta.isoCode) || [];
  const seen = new Set();
  const list = [];
  for (let i = 0; i < raw.length; i += 1) {
    const s = raw[i];
    const key = s.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      list.push({
        label: s.name,
        meta: countryMeta.name,
        isoCode: s.isoCode,
        countryCode: s.countryCode,
      });
    }
  }
  list.sort((a, b) => a.label.localeCompare(b.label));
  statesByCountryCache.set(countryMeta.isoCode, list);
  return list;
}

export function getCitiesForLocationSync(countryName, stateName) {
  if (!cachedCityModule) return null;

  const countryMeta = resolveCountryMeta(countryName);
  const stateMeta = resolveStateMeta(stateName, countryMeta?.name || '');

  // Case 1: Specific country + state selected
  if (countryMeta && stateMeta) {
    const cacheKey = `${countryMeta.isoCode}|${stateMeta.isoCode}`;
    if (stateCitiesCache.has(cacheKey)) {
      return stateCitiesCache.get(cacheKey);
    }
    const raw =
      cachedCityModule.getCitiesOfState(countryMeta.isoCode, stateMeta.isoCode) || [];
    const seen = new Set();
    const list = [];
    for (let i = 0; i < raw.length; i += 1) {
      const cityName = raw[i].name;
      const key = cityName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ label: cityName, meta: stateMeta.name });
      }
    }
    list.sort((a, b) => a.label.localeCompare(b.label));
    stateCitiesCache.set(cacheKey, list);
    return list;
  }

  // Case 2: State selected without country
  if (!countryMeta && stateMeta) {
    const cacheKey = `${stateMeta.countryCode}|${stateMeta.isoCode}`;
    if (stateCitiesCache.has(cacheKey)) {
      return stateCitiesCache.get(cacheKey);
    }
    const raw =
      cachedCityModule.getCitiesOfState(stateMeta.countryCode, stateMeta.isoCode) || [];
    const countryLabel = COUNTRY_NAME_BY_ISO.get(stateMeta.countryCode) || stateMeta.countryCode;
    const seen = new Set();
    const list = [];
    for (let i = 0; i < raw.length; i += 1) {
      const cityName = raw[i].name;
      const key = cityName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ label: cityName, meta: `${stateMeta.name}, ${countryLabel}` });
      }
    }
    list.sort((a, b) => a.label.localeCompare(b.label));
    stateCitiesCache.set(cacheKey, list);
    return list;
  }

  // Case 3: Country selected without state
  if (countryMeta) {
    if (countryCitiesCache.has(countryMeta.isoCode)) {
      return countryCitiesCache.get(countryMeta.isoCode);
    }
    const raw = cachedCityModule.getCitiesOfCountry(countryMeta.isoCode) || [];
    const seen = new Set();
    const list = [];
    for (let i = 0; i < raw.length; i += 1) {
      const cityName = raw[i].name;
      const key = cityName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ label: cityName, meta: countryMeta.name });
      }
    }
    list.sort((a, b) => a.label.localeCompare(b.label));
    countryCitiesCache.set(countryMeta.isoCode, list);
    return list;
  }

  // Case 4: Neither country nor state selected -> all cities worldwide
  if (!allCitiesCache) {
    const raw = cachedCityModule.getAllCities() || [];
    const seen = new Set();
    const list = [];
    for (let i = 0; i < raw.length; i += 1) {
      const item = raw[i];
      const countryLabel = COUNTRY_NAME_BY_ISO.get(item.countryCode) || item.countryCode;
      const key = `${item.name.toLowerCase()}|${item.countryCode}`;
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ label: item.name, meta: countryLabel });
      }
    }
    list.sort((a, b) => a.label.localeCompare(b.label));
    allCitiesCache = list;
  }

  return allCitiesCache;
}

export function shouldResetStateForCountry(currentState, nextCountry) {
  const cleanState = String(currentState || '').trim().toLowerCase();
  if (!cleanState) return false;
  const nextCountryMeta = resolveCountryMeta(nextCountry);
  if (!nextCountryMeta) return false;

  const nextStates = State.getStatesOfCountry(nextCountryMeta.isoCode) || [];
  if (nextStates.some((s) => s.name.toLowerCase() === cleanState)) {
    return false;
  }
  return ALL_STATES.some((s) => s.name.toLowerCase() === cleanState);
}

export function shouldResetCityForSelection(currentCity, nextCountry, nextState) {
  const cleanCity = String(currentCity || '').trim().toLowerCase();
  if (!cleanCity || !cachedCityModule) return false;
  const nextCountryMeta = resolveCountryMeta(nextCountry);
  const nextStateMeta = resolveStateMeta(nextState, nextCountryMeta?.name || '');
  if (!nextCountryMeta && !nextStateMeta) return false;

  const targetCities =
    getCitiesForLocationSync(nextCountryMeta?.name || '', nextStateMeta?.name || '') || [];
  if (targetCities.some((item) => item.label.toLowerCase() === cleanCity)) {
    return false;
  }

  const allList = getCitiesForLocationSync('', '') || [];
  return allList.some((item) => item.label.toLowerCase() === cleanCity);
}
