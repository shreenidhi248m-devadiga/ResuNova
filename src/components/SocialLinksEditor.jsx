import { Globe, Plus, Trash2 } from 'lucide-react';
import {
  SOCIAL_PLATFORM_OPTIONS,
  formatSocialLinksString,
  parseSocialLinks,
} from '../utils/resumeHelpers';

const QUICK_PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'github', label: 'GitHub' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'other', label: 'Other' },
];

/**
 * Optional, multi-platform social media link editor used in both Resume Builder and Career Profile.
 */
export function SocialLinksEditor({
  socialLinks,
  links = '',
  onChange,
  compact = false,
}) {
  const items = Array.isArray(socialLinks)
    ? socialLinks
    : parseSocialLinks(undefined, links);

  const emitChange = (nextItems) => {
    if (!onChange) return;
    onChange({
      socialLinks: nextItems,
      links: formatSocialLinksString(nextItems),
    });
  };

  const handleAddLink = (platformId = 'linkedin') => {
    const nextItem = {
      id: `social-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      platform: platformId,
      url: '',
    };
    emitChange([...items, nextItem]);
  };

  const handleUpdateLink = (index, patch) => {
    const nextItems = items.map((item, idx) =>
      idx === index ? { ...item, ...patch } : item,
    );
    emitChange(nextItems);
  };

  const handleRemoveLink = (index) => {
    const nextItems = items.filter((_, idx) => idx !== index);
    emitChange(nextItems);
  };

  return (
    <div
      className={`rounded-xl border border-slate-200/85 dark:border-white/15 bg-slate-50/75 dark:bg-[#081038] ${
        compact ? 'p-3' : 'p-3.5'
      } space-y-2.5`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-6 h-6 rounded-lg bg-[#7C3BFF]/10 text-[#7C3BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0">
            <Globe className="w-3.5 h-3.5" />
          </span>
          <div className="min-w-0">
            <span className="text-xs font-semibold text-[#060B28] dark:text-white">
              Social Media Links
            </span>
            <span className="ml-1.5 text-[11px] font-normal text-slate-400 dark:text-slate-400">
              (optional)
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleAddLink('linkedin')}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#268BFF]/10 hover:bg-[#268BFF]/18 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Link
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Optionally add LinkedIn, GitHub, portfolio, or other social URLs.
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_PLATFORMS.map((plat) => (
              <button
                key={plat.id}
                type="button"
                onClick={() => handleAddLink(plat.id)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-[11px] font-medium text-slate-600 dark:text-slate-200 hover:border-[#268BFF]/50 hover:text-[#268BFF] dark:hover:text-[#38D0FF] transition-colors cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                {plat.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => {
            const meta =
              SOCIAL_PLATFORM_OPTIONS.find((opt) => opt.id === item.platform) ||
              SOCIAL_PLATFORM_OPTIONS[0];
            return (
              <div
                key={item.id || idx}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
              >
                <select
                  aria-label={`Social platform ${idx + 1}`}
                  value={item.platform || 'linkedin'}
                  onChange={(e) =>
                    handleUpdateLink(idx, { platform: e.target.value })
                  }
                  className="sm:w-40 px-2.5 py-2 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs font-medium text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                >
                  {SOCIAL_PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1.5 flex-1">
                  <input
                    type="text"
                    aria-label={`${meta.label} URL ${idx + 1}`}
                    value={item.url || ''}
                    onChange={(e) =>
                      handleUpdateLink(idx, { url: e.target.value })
                    }
                    placeholder={meta.placeholder}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#268BFF]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(idx)}
                    aria-label={`Remove social link ${idx + 1}`}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
