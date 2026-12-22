import Country from 'country-state-city/lib/country';

const ALL_COUNTRIES = Country.getAllCountries();

export const COUNTRY_OPTIONS = ALL_COUNTRIES.map((c) => c.name).sort((a, b) =>
  a.localeCompare(b),
);

const COUNTRY_BY_LOWER_NAME = new Map(
  ALL_COUNTRIES.map((c) => [c.name.toLowerCase(), c]),
);

const COUNTRY_NAME_BY_ISO = new Map(
  ALL_COUNTRIES.map((c) => [c.isoCode, c.name]),
);

let cachedCityModule = null;
let cityModulePromise = null;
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

export function getCitiesForCountrySync(countryName) {
  if (!cachedCityModule) return null;
  const meta = resolveCountryMeta(countryName);

  if (meta) {
    if (countryCitiesCache.has(meta.isoCode)) {
      return countryCitiesCache.get(meta.isoCode);
    }
    const raw = cachedCityModule.getCitiesOfCountry(meta.isoCode) || [];
    const seen = new Set();
    const list = [];
    for (let i = 0; i < raw.length; i += 1) {
      const cityName = raw[i].name;
      const key = cityName.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push({ city: cityName, country: meta.name });
      }
    }
    list.sort((a, b) => a.city.localeCompare(b.city));
    countryCitiesCache.set(meta.isoCode, list);
    return list;
  }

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
        list.push({ city: item.name, country: countryLabel });
      }
    }
    list.sort((a, b) => a.city.localeCompare(b.city));
    allCitiesCache = list;
  }

  return allCitiesCache;
}

export async function getCitiesForCountry(countryName) {
  await loadCityModule();
  return getCitiesForCountrySync(countryName) || [];
}

export function shouldResetCityForCountry(currentCity, nextCountry) {
  const cleanCity = String(currentCity || '').trim().toLowerCase();
  if (!cleanCity || !cachedCityModule) return false;
  const nextMeta = resolveCountryMeta(nextCountry);
  if (!nextMeta) return false;

  const nextList = getCitiesForCountrySync(nextMeta.name) || [];
  if (nextList.some((item) => item.city.toLowerCase() === cleanCity)) {
    return false;
  }

  const allList = getCitiesForCountrySync('') || [];
  return allList.some((item) => item.city.toLowerCase() === cleanCity);
}
