import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, GraduationCap, Search, X } from 'lucide-react';

export const COURSE_OPTIONS = [
  { name: 'B.Tech in Computer Science & Engineering', category: 'Engineering', keywords: 'btech cse computer science engineering' },
  { name: 'B.E. in Computer Science', category: 'Engineering', keywords: 'be cse computer science engineering' },
  { name: 'B.S. in Computer Science', category: 'Computing', keywords: 'bs bsc computer science' },
  { name: 'B.C.A. (Bachelor of Computer Applications)', category: 'Computing', keywords: 'bca computer applications' },
  { name: 'B.Sc. in Information Technology', category: 'Computing', keywords: 'bsc it information technology' },
  { name: 'B.Sc. in Computer Science', category: 'Computing', keywords: 'bsc cs computer science' },
  { name: 'B.Tech in Information Technology', category: 'Engineering', keywords: 'btech it information technology' },
  { name: 'B.Tech in Artificial Intelligence & Data Science', category: 'Engineering', keywords: 'btech ai ds artificial intelligence data science machine learning' },
  { name: 'B.Tech in Electronics & Communication', category: 'Engineering', keywords: 'btech ece electronics communication' },
  { name: 'B.Tech in Mechanical Engineering', category: 'Engineering', keywords: 'btech mechanical engineering' },
  { name: 'B.Tech in Civil Engineering', category: 'Engineering', keywords: 'btech civil engineering' },
  { name: 'M.Tech in Computer Science', category: 'Postgraduate', keywords: 'mtech cse computer science masters' },
  { name: 'M.C.A. (Master of Computer Applications)', category: 'Postgraduate', keywords: 'mca computer applications masters' },
  { name: 'M.S. in Computer Science', category: 'Postgraduate', keywords: 'ms computer science masters' },
  { name: 'M.Sc. in Data Science', category: 'Postgraduate', keywords: 'msc data science analytics' },
  { name: 'B.B.A. (Bachelor of Business Administration)', category: 'Business', keywords: 'bba business administration management' },
  { name: 'M.B.A. (Master of Business Administration)', category: 'Business', keywords: 'mba business administration finance marketing hr' },
  { name: 'B.Com (Bachelor of Commerce)', category: 'Commerce', keywords: 'bcom commerce accounting finance' },
  { name: 'M.Com (Master of Commerce)', category: 'Commerce', keywords: 'mcom commerce accounting finance' },
  { name: 'B.A. in Economics', category: 'Arts & Humanities', keywords: 'ba economics finance' },
  { name: 'B.A. in English Literature', category: 'Arts & Humanities', keywords: 'ba english literature arts' },
  { name: 'B.Des in UI/UX & Product Design', category: 'Design', keywords: 'bdes design ui ux product' },
  { name: 'B.F.A. in Communication Design', category: 'Design', keywords: 'bfa fine arts communication graphic design' },
  { name: 'B.Sc. in Mathematics', category: 'Science', keywords: 'bsc mathematics maths statistics' },
  { name: 'B.Sc. in Physics', category: 'Science', keywords: 'bsc physics science' },
  { name: 'B.Pharm (Bachelor of Pharmacy)', category: 'Healthcare', keywords: 'bpharm pharmacy medical' },
  { name: 'Diploma in Computer Engineering', category: 'Diploma', keywords: 'diploma polytechnic computer engineering' },
  { name: 'Higher Secondary (12th Grade)', category: 'School', keywords: '12th hsc higher secondary high school' },
];

function normalizeSearch(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[.&()/-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function DegreeSearchInput({
  value,
  onChange,
  placeholder = 'Search course / degree (e.g. B.Tech, BCA, MBA)...',
  className = '',
  id,
}) {
  const listboxId = useId();
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filteredOptions = useMemo(() => {
    const rawQuery = value.trim().toLowerCase();
    const compactQuery = normalizeSearch(value);
    if (!rawQuery) return COURSE_OPTIONS;

    return COURSE_OPTIONS.filter((item) => {
      const nameLower = item.name.toLowerCase();
      const catLower = item.category.toLowerCase();
      const kwLower = item.keywords.toLowerCase();
      const compactName = normalizeSearch(item.name);
      const compactKw = normalizeSearch(item.keywords);

      return (
        nameLower.includes(rawQuery) ||
        catLower.includes(rawQuery) ||
        kwLower.includes(rawQuery) ||
        (compactQuery && (compactName.includes(compactQuery) || compactKw.includes(compactQuery)))
      );
    });
  }, [value]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (courseName) => {
    onChange(courseName);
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
      if (filteredOptions.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredOptions.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length);
      }
    } else if (e.key === 'Enter' && filteredOptions[highlightedIndex]) {
      e.preventDefault();
      handleSelect(filteredOptions[highlightedIndex].name);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          placeholder={placeholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className={`w-full pl-9 pr-14 ${className}`}
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                setOpen(true);
              }}
              aria-label="Clear degree search"
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle course list"
            className="p-1 rounded-md text-slate-400 hover:text-[#268BFF]"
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
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-[#268BFF]" />
              {filteredOptions.length > 0
                ? `${filteredOptions.length} matching course${filteredOptions.length === 1 ? '' : 's'}`
                : 'No preset match — custom course allowed'}
            </span>
          </div>

          <ul className="max-h-56 overflow-y-auto divide-y divide-slate-100/80 dark:divide-white/5">
            {filteredOptions.length === 0 ? (
              <li className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-300 flex items-center justify-between gap-2">
                <span>
                  Keep typing or press Save to use <strong className="text-[#080D2B] dark:text-white">“{value}”</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#268BFF]/10 text-[#268BFF] shrink-0"
                >
                  Use Custom
                </button>
              </li>
            ) : (
              filteredOptions.map((item, idx) => {
                const isSelected = value.trim().toLowerCase() === item.name.toLowerCase();
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelect(item.name);
                      }}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#268BFF]/10 dark:bg-[#268BFF]/20'
                          : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <span className="text-xs font-medium text-[#080D2B] dark:text-white truncate flex items-center gap-2">
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#268BFF] shrink-0" />}
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300 shrink-0">
                        {item.category}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
