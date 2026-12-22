import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Loader2, MapPin, X } from 'lucide-react';
import {
  getCitiesForCountrySync,
  loadCityModule,
  resolveCountryMeta,
} from '../data/locations';
import { sanitizePlaceInput } from '../utils/resumeHelpers';

const MAX_VISIBLE_CITIES = 120;

export function CitySearchInput({
  value,
  country,
  onChange,
  onDigitsRejected,
  placeholder,
  className = '',
  id,
  ariaLabel = 'City',
}) {
  const listboxId = useId();
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [citiesReady, setCitiesReady] = useState(() => Boolean(getCitiesForCountrySync('')));

  useEffect(() => {
    if (citiesReady) return undefined;
    let active = true;
    loadCityModule().then(() => {
      if (active) setCitiesReady(true);
    });
    return () => {
      active = false;
    };
  }, [citiesReady]);

  const countryMeta = useMemo(() => resolveCountryMeta(country), [country]);
  const hasKnownCountry = Boolean(countryMeta);

  const baseOptions = useMemo(() => {
    if (!citiesReady) return [];
    return getCitiesForCountrySync(countryMeta?.name || '') || [];
  }, [citiesReady, countryMeta]);

  const { matchedOptions, visibleOptions } = useMemo(() => {
    const query = String(value || '').trim().toLowerCase();
    if (!query) {
      return {
        matchedOptions: baseOptions,
        visibleOptions: baseOptions.slice(0, MAX_VISIBLE_CITIES),
      };
    }

    const startsWithMatches = [];
    const containsMatches = [];

    for (let i = 0; i < baseOptions.length; i += 1) {
      const item = baseOptions[i];
      const cityLower = item.city.toLowerCase();
      if (cityLower.startsWith(query)) {
        startsWithMatches.push(item);
      } else if (
        cityLower.includes(query) ||
        (!hasKnownCountry && item.country.toLowerCase().includes(query))
      ) {
        containsMatches.push(item);
      }
    }

    const combined = [...startsWithMatches, ...containsMatches];
    return {
      matchedOptions: combined,
      visibleOptions: combined.slice(0, MAX_VISIBLE_CITIES),
    };
  }, [baseOptions, value, hasKnownCountry]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [value, country]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (cityName) => {
    onChange(cityName);
    onDigitsRejected?.(false);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleOptions.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % visibleOptions.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleOptions.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + visibleOptions.length) % visibleOptions.length);
      }
    } else if (e.key === 'Enter' && visibleOptions[highlightedIndex]) {
      e.preventDefault();
      handleSelect(visibleOptions[highlightedIndex].city);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const effectivePlaceholder =
    placeholder ||
    (hasKnownCountry ? `Select or type city in ${countryMeta.name}` : 'Select or type any city');

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <MapPin className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          placeholder={effectivePlaceholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            const raw = e.target.value;
            const cleanCity = sanitizePlaceInput(raw);
            onChange(cleanCity);
            onDigitsRejected?.(/\d/.test(raw));
            if (!open) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className={`w-full pl-9 pr-14 ${className}`}
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                onDigitsRejected?.(false);
                setOpen(true);
              }}
              aria-label="Clear city"
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle city list"
            className="p-1 rounded-md text-slate-400 hover:text-[#268BFF] cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute z-40 mt-1.5 w-full rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
        >
          <div className="px-3.5 py-2 border-b border-slate-100 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-[#080E30]">
            <span className="inline-flex items-center gap-1.5 font-semibold truncate">
              <MapPin className="w-3.5 h-3.5 text-[#268BFF] shrink-0" />
              {hasKnownCountry ? `Cities in ${countryMeta.name}` : 'All Cities Worldwide'}
            </span>
            <span className="tabular-nums text-[10.5px] shrink-0 ml-2">
              {!citiesReady
                ? 'Loading...'
                : matchedOptions.length > MAX_VISIBLE_CITIES
                  ? `${visibleOptions.length} of ${matchedOptions.length.toLocaleString()}`
                  : `${matchedOptions.length.toLocaleString()} cities`}
            </span>
          </div>

          <ul className="max-h-56 overflow-y-auto clean-scrollbar divide-y divide-slate-100/80 dark:divide-white/5">
            {!citiesReady ? (
              <li className="px-3.5 py-4 text-xs text-slate-500 dark:text-slate-300 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#268BFF]" />
                Loading cities directory...
              </li>
            ) : visibleOptions.length === 0 ? (
              <li className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-300 flex items-center justify-between gap-2">
                <span className="truncate">
                  Use custom city{' '}
                  <strong className="text-[#080D2B] dark:text-white">“{value}”</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#268BFF]/10 text-[#268BFF] shrink-0 cursor-pointer"
                >
                  Done
                </button>
              </li>
            ) : (
              visibleOptions.map((item, idx) => {
                const isSelected =
                  String(value || '').trim().toLowerCase() === item.city.toLowerCase();
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={`${item.city}-${item.country}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(item.city);
                      }}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      className={`w-full px-3.5 py-2 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#268BFF]/10 dark:bg-[#268BFF]/20'
                          : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className="text-xs font-medium text-[#080D2B] dark:text-white truncate flex items-center gap-2">
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#268BFF] shrink-0" />}
                        <span className="truncate">{item.city}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 shrink-0 max-w-[45%] truncate">
                        {item.country}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
          {citiesReady && matchedOptions.length > MAX_VISIBLE_CITIES && (
            <div className="px-3.5 py-1.5 border-t border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#080E30] text-[10.5px] text-slate-500 dark:text-slate-400 text-center">
              Showing first {MAX_VISIBLE_CITIES} matches — type city name to filter all{' '}
              {matchedOptions.length.toLocaleString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
