import { Globe, Plus, Trash2 } from 'lucide-react';
import {
  SOCIAL_PLATFORM_OPTIONS,
  formatSocialLinksString,
  parseSocialLinks,
} from '../utils/resumeHelpers';

/**
 * Clean, optional Social Media Links editor used on the Resume Builder page.
 */
export function SocialLinksEditor({
  socialLinks,
  links = '',
  onChange,
  compact = false,
  embedded = false,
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

  const wrapperClass = embedded
    ? 'space-y-3'
    : `rounded-xl border border-slate-200/85 dark:border-white/15 bg-slate-50/75 dark:bg-[#081038] ${
        compact ? 'p-3' : 'p-3.5'
      } space-y-2.5`;

  return (
    <div className={wrapperClass}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`${
              embedded ? 'w-8 h-8 rounded-xl ring-1 ring-[#7C3BFF]/20' : 'w-6 h-6 rounded-lg'
            } bg-[#7C3BFF]/10 text-[#7C3BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0`}
          >
            <Globe className={embedded ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold text-[#060B28] dark:text-white inline">
              Social Media Links
            </h3>
            <span className="ml-2 text-xs font-normal text-slate-400 dark:text-slate-400">
              (Optional)
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleAddLink('linkedin')}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#268BFF]/10 hover:bg-[#268BFF]/18 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Link
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Optional: click <strong className="font-semibold text-[#268BFF] dark:text-[#38D0FF]">+ Add Link</strong> to include LinkedIn, GitHub, portfolio, or any social link.
        </p>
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
                  className="sm:w-44 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-medium text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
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
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#268BFF]"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(idx)}
                    aria-label={`Remove social link ${idx + 1}`}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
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
