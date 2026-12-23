import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe2, Loader2, Map, MapPin, X } from 'lucide-react';
import {
  COUNTRY_ITEMS,
  getCitiesForLocationSync,
  getStatesForCountry,
  loadCityModule,
  resolveCountryMeta,
  resolveStateMeta,
} from '../data/locations';
import { sanitizePlaceInput } from '../utils/resumeHelpers';

const MAX_VISIBLE_ITEMS = 120;

function PlaceSearchCombobox({
  id,
  ariaLabel,
  placeholder,
  value,
  onChange,
  onDigitsRejected,
  items,
  loading = false,
  headerLabel,
  unitLabel,
  customLabel,
  icon: Icon = MapPin,
  className = '',
}) {
  const listboxId = useId();
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const { matchedOptions, visibleOptions } = useMemo(() => {
    const query = String(value || '').trim().toLowerCase();
    if (!query) {
      return {
        matchedOptions: items,
        visibleOptions: items.slice(0, MAX_VISIBLE_ITEMS),
      };
    }

    const startsWithMatches = [];
    const containsMatches = [];

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      const labelLower = item.label.toLowerCase();
      if (labelLower.startsWith(query)) {
        startsWithMatches.push(item);
      } else if (
        labelLower.includes(query) ||
        (item.meta && item.meta.toLowerCase().includes(query))
      ) {
        containsMatches.push(item);
      }
    }

    const combined = [...startsWithMatches, ...containsMatches];
    return {
      matchedOptions: combined,
      visibleOptions: combined.slice(0, MAX_VISIBLE_ITEMS),
    };
  }, [items, value]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [value, items]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (selectedLabel) => {
    onChange(selectedLabel);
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
      handleSelect(visibleOptions[highlightedIndex].label);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Icon className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          placeholder={placeholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            const raw = e.target.value;
            const cleanText = sanitizePlaceInput(raw);
            onChange(cleanText);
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
              aria-label={`Clear ${ariaLabel.toLowerCase()}`}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={`Toggle ${ariaLabel.toLowerCase()} list`}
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
              <Icon className="w-3.5 h-3.5 text-[#268BFF] shrink-0" />
              {headerLabel}
            </span>
            <span className="tabular-nums text-[10.5px] shrink-0 ml-2">
              {loading
                ? 'Loading...'
                : matchedOptions.length > MAX_VISIBLE_ITEMS
                  ? `${visibleOptions.length} of ${matchedOptions.length.toLocaleString()}`
                  : `${matchedOptions.length.toLocaleString()} ${unitLabel}`}
            </span>
          </div>

          <ul className="max-h-56 overflow-y-auto clean-scrollbar divide-y divide-slate-100/80 dark:divide-white/5">
            {loading ? (
              <li className="px-3.5 py-4 text-xs text-slate-500 dark:text-slate-300 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#268BFF]" />
                Loading directory...
              </li>
            ) : visibleOptions.length === 0 ? (
              <li className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-300 flex items-center justify-between gap-2">
                <span className="truncate">
                  Use custom {customLabel}{' '}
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
                  String(value || '').trim().toLowerCase() === item.label.toLowerCase();
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={`${item.label}-${item.meta || idx}`}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(item.label);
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
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.meta && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 shrink-0 max-w-[45%] truncate">
                          {item.meta}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
          {!loading && matchedOptions.length > MAX_VISIBLE_ITEMS && (
            <div className="px-3.5 py-1.5 border-t border-slate-100 dark:border-white/10 bg-slate-50/70 dark:bg-[#080E30] text-[10.5px] text-slate-500 dark:text-slate-400 text-center">
              Showing first {MAX_VISIBLE_ITEMS} matches — type to filter all{' '}
              {matchedOptions.length.toLocaleString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CountrySearchInput({
  value,
  onChange,
  onDigitsRejected,
  placeholder = 'Search or select country',
  className = '',
  id,
}) {
  return (
    <PlaceSearchCombobox
      id={id}
      ariaLabel="Country"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onDigitsRejected={onDigitsRejected}
      items={COUNTRY_ITEMS}
      headerLabel="All Countries"
      unitLabel="countries"
      customLabel="country"
      icon={Globe2}
      className={className}
    />
  );
}

export function StateSearchInput({
  value,
  country,
  onChange,
  onDigitsRejected,
  placeholder,
  className = '',
  id,
}) {
  const countryMeta = useMemo(() => resolveCountryMeta(country), [country]);
  const items = useMemo(
    () => getStatesForCountry(countryMeta?.name || ''),
    [countryMeta],
  );

  return (
    <PlaceSearchCombobox
      id={id}
      ariaLabel="State"
      placeholder={
        placeholder ||
        (countryMeta ? `Select or type state in ${countryMeta.name}` : 'Select or type state')
      }
      value={value}
      onChange={onChange}
      onDigitsRejected={onDigitsRejected}
      items={items}
      headerLabel={countryMeta ? `States in ${countryMeta.name}` : 'All States Worldwide'}
      unitLabel="states"
      customLabel="state"
      icon={Map}
      className={className}
    />
  );
}

export function CitySearchInput({
  value,
  country,
  state,
  onChange,
  onDigitsRejected,
  placeholder,
  className = '',
  id,
}) {
  const [citiesReady, setCitiesReady] = useState(() => Boolean(getCitiesForLocationSync('', '')));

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
  const stateMeta = useMemo(
    () => resolveStateMeta(state, countryMeta?.name || ''),
    [state, countryMeta],
  );

  const items = useMemo(() => {
    if (!citiesReady) return [];
    return getCitiesForLocationSync(countryMeta?.name || '', stateMeta?.name || '') || [];
  }, [citiesReady, countryMeta, stateMeta]);

  const headerLabel = stateMeta
    ? `Cities / Districts in ${stateMeta.name}`
    : countryMeta
      ? `Cities / Districts in ${countryMeta.name}`
      : 'All Cities Worldwide';

  const effectivePlaceholder =
    placeholder ||
    (stateMeta
      ? `Select city in ${stateMeta.name}`
      : countryMeta
        ? `Select city in ${countryMeta.name}`
        : 'Select or type city');

  return (
    <PlaceSearchCombobox
      id={id}
      ariaLabel="City"
      placeholder={effectivePlaceholder}
      value={value}
      onChange={onChange}
      onDigitsRejected={onDigitsRejected}
      items={items}
      loading={!citiesReady}
      headerLabel={headerLabel}
      unitLabel="cities"
      customLabel="city"
      icon={MapPin}
      className={className}
    />
  );
}
