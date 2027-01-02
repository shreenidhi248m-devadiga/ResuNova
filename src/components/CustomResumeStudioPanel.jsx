import { useState } from 'react';
import { Check, Layers, LayoutTemplate, Palette, Plus, Trash2 } from 'lucide-react';
import {
  CUSTOM_ACCENT_PRESETS,
  CUSTOM_BG_PRESETS,
  CUSTOM_FONT_GROUPS,
} from '../utils/resumeHelpers';
import { ColorPickerControl } from './ColorPickerControl';
import { FontSizeControl } from './FontSizeControl';

const STUDIO_SECTIONS = [
  { key: 'summary', label: 'Summary' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' },
  { key: 'certifications', label: 'Certifications' },
];

const CUSTOM_SECTION_SUGGESTIONS = ['Languages', 'Awards', 'Volunteer Work'];

const STUDIO_TABS = [
  { id: 'style', label: 'Style & Font', icon: LayoutTemplate },
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'sections', label: 'Sections', icon: Layers },
];

/**
 * Clean, tabbed Custom Resume configurator used by both CreateResumeView and CreateResumeModal.
 */
export function CustomResumeStudioPanel({
  customStyle,
  setCustomStyle,
  visibleSections,
  setVisibleSections,
  customSections,
  setCustomSections,
  newSectionTitle,
  setNewSectionTitle,
  onAddCustomSection,
  renderCustomSections,
  fontSelectId = 'custom-font-select',
  showSuggestions = false,
  compact = false,
}) {
  const [activeTab, setActiveTab] = useState('style');

  return (
    <div
      className={`rounded-2xl bg-slate-50/85 dark:bg-[#081038]/85 border border-slate-200/85 dark:border-white/12 ${
        compact ? 'p-3.5 space-y-3.5' : 'p-4 space-y-4'
      }`}
    >
      {/* Clean Segmented Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#050922]/80">
        {STUDIO_TABS.map(({ id, label, icon: TabIcon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-white dark:bg-[#13205E] text-[#268BFF] dark:text-[#38D0FF] shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#080D2B] dark:hover:text-white'
              }`}
            >
              <TabIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Style & Typography */}
      {activeTab === 'style' && (
        <div className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                Header Layout
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'banner', label: 'Banner' },
                  { id: 'clean', label: 'Clean' },
                  { id: 'split', label: 'Sidebar' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setCustomStyle((prev) => ({ ...prev, headerStyle: opt.id }))
                    }
                    className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      customStyle.headerStyle === opt.id
                        ? 'bg-[#268BFF] text-white border-transparent shadow-2xs'
                        : 'bg-white dark:bg-[#0B1442] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#268BFF]/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor={fontSelectId}
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5"
              >
                Font Family
              </label>
              <select
                id={fontSelectId}
                value={customStyle.fontFamily || 'inter'}
                onChange={(e) =>
                  setCustomStyle((prev) => ({ ...prev, fontFamily: e.target.value }))
                }
                className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] cursor-pointer"
              >
                {CUSTOM_FONT_GROUPS.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.options.map((fontOpt) => (
                      <option
                        key={fontOpt.id}
                        value={fontOpt.id}
                        style={{
                          fontFamily: fontOpt.cssFamily,
                          fontWeight: fontOpt.fontWeight || 'normal',
                          fontStyle: fontOpt.fontStyle || 'normal',
                        }}
                      >
                        {fontOpt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-1 border-t border-slate-200/70 dark:border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
              Font Size
            </p>
            <FontSizeControl
              value={customStyle.fontScale ?? 1}
              onChange={(nextScale) =>
                setCustomStyle((prev) => ({ ...prev, fontScale: nextScale }))
              }
              variant="studio"
            />
          </div>
        </div>
      )}

      {/* Tab 2: Accent & Background Colors */}
      {activeTab === 'colors' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-3 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#268BFF]" />
              Accent Color
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CUSTOM_ACCENT_PRESETS.map((preset) => {
                const isSelected =
                  customStyle.accentColor?.toUpperCase() === preset.color.toUpperCase();
                return (
                  <button
                    key={preset.color}
                    type="button"
                    title={preset.name}
                    onClick={() =>
                      setCustomStyle((prev) => ({ ...prev, accentColor: preset.color }))
                    }
                    className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-white ring-2 ring-[#268BFF] scale-115 shadow-md'
                        : 'border-white/80 dark:border-white/25 hover:scale-110'
                    }`}
                    style={{
                      backgroundColor: preset.color,
                      boxShadow: isSelected ? `0 0 12px 1px ${preset.color}88` : undefined,
                    }}
                  />
                );
              })}
              <ColorPickerControl
                value={customStyle.accentColor}
                onChange={(nextColor) =>
                  setCustomStyle((prev) => ({ ...prev, accentColor: nextColor }))
                }
                title="Custom Accent Color"
                variant="accent"
              />
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-3 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-emerald-500" />
              Page Background Color
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CUSTOM_BG_PRESETS.map((preset) => {
                const isSelected =
                  (customStyle.backgroundColor || '#FFFFFF').toUpperCase() ===
                  preset.color.toUpperCase();
                return (
                  <button
                    key={preset.color}
                    type="button"
                    title={preset.name}
                    onClick={() =>
                      setCustomStyle((prev) => ({ ...prev, backgroundColor: preset.color }))
                    }
                    className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer shadow-2xs ${
                      isSelected
                        ? 'border-[#268BFF] ring-2 ring-[#268BFF]/55 scale-115 shadow-md'
                        : 'border-slate-300 dark:border-white/25 hover:scale-110'
                    }`}
                    style={{
                      backgroundColor: preset.color,
                      boxShadow: isSelected ? '0 0 10px 1px rgba(38,139,255,0.4)' : undefined,
                    }}
                  />
                );
              })}
              <ColorPickerControl
                value={customStyle.backgroundColor || '#FFFFFF'}
                onChange={(nextColor) =>
                  setCustomStyle((prev) => ({ ...prev, backgroundColor: nextColor }))
                }
                title="Resume Background Color"
                variant="background"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Sections & Custom Blocks */}
      {activeTab === 'sections' && (
        <div className="space-y-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
              Included Sections
            </p>
            <div className="flex flex-wrap gap-1.5">
              {STUDIO_SECTIONS.map((sec) => {
                const on = visibleSections[sec.key];
                return (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() =>
                      setVisibleSections((prev) => ({ ...prev, [sec.key]: !prev[sec.key] }))
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      on
                        ? 'bg-[#268BFF]/12 border-[#268BFF]/40 text-[#268BFF] dark:text-[#38D0FF]'
                        : 'bg-white dark:bg-[#0B1442] border-slate-200 dark:border-white/15 text-slate-400 line-through'
                    }`}
                  >
                    {on && <Check className="w-3 h-3" />}
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
              Custom Block <span className="font-normal text-slate-400">(optional)</span>
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onAddCustomSection();
                  }
                }}
                placeholder="e.g. Languages, Awards, Volunteer Work"
                className="flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-xs text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF]"
              />
              <button
                type="button"
                onClick={() => onAddCustomSection()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#080D2B] dark:bg-[#268BFF] text-white cursor-pointer hover:brightness-110"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>

            {showSuggestions && (
              <div className="flex flex-wrap gap-1.5">
                {CUSTOM_SECTION_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onAddCustomSection(s)}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-medium text-slate-500 dark:text-slate-300 hover:border-[#268BFF] hover:text-[#268BFF] cursor-pointer"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            )}

            {renderCustomSections
              ? renderCustomSections()
              : customSections.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {customSections.map((sec) => (
                      <span
                        key={sec.id}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        {sec.title}
                        <button
                          type="button"
                          onClick={() =>
                            setCustomSections((prev) => prev.filter((item) => item.id !== sec.id))
                          }
                          aria-label={`Remove ${sec.title}`}
                          className="hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
          </div>
        </div>
      )}
    </div>
  );
}
