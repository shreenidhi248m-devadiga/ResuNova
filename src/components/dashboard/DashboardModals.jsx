import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Download,
  Edit3,
  FilePlus2,
  FileText,
  LayoutTemplate,
  Palette,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../../data/templates';
import {
  CUSTOM_ACCENT_PRESETS,
  CUSTOM_BG_PRESETS,
  CUSTOM_FONT_GROUPS,
  DEFAULT_CUSTOM_STYLE,
  DEFAULT_SECTION_VISIBILITY,
  isCursiveFontId,
} from '../../utils/resumeHelpers';
import { ResumeDocument } from '../ResumeDocument';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          {destructive && (
            <span className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </span>
          )}
          <div>
            <h3
              id="confirm-dialog-title"
              className="font-display text-base font-bold text-[#080D2B] dark:text-white"
            >
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all ${
              destructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function RenameResumeModal({ resume, onClose, onSave }) {
  const [title, setTitle] = useState(resume?.title || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(resume?.title || '');
    setError('');
  }, [resume]);

  useEffect(() => {
    if (!resume) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [resume, onClose]);

  if (!resume) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a resume title.');
      return;
    }
    onSave(resume.id, title.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rename-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            id="rename-modal-title"
            className="font-display text-base font-bold text-[#080D2B] dark:text-white"
          >
            Rename Resume
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rename dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="rename-resume-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Resume Title
            </label>
            <input
              id="rename-resume-input"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Software Developer Resume"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15"
            />
            {error && <p className="text-xs text-rose-600 mt-1.5">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105"
            >
              Save Title
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const QUICK_TITLE_PRESETS = [
  'Software Developer Resume',
  'Frontend Engineer Resume',
  'Data Analyst Resume',
  'Product Intern Resume',
];

const CUSTOM_SECTION_SUGGESTIONS = ['Languages', 'Achievements', 'Volunteer Work', 'Publications'];

const SECTION_LABELS = [
  { key: 'summary', label: 'Summary' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' },
  { key: 'certifications', label: 'Certifications' },
];

export function CreateResumeModal({ open, initialMode = 'template', initialTemplateId, onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState(initialMode);
  const [templateId, setTemplateId] = useState(initialTemplateId || RESUME_TEMPLATES[0].id);
  const [customStyle, setCustomStyle] = useState(() => ({ ...DEFAULT_CUSTOM_STYLE }));
  const [visibleSections, setVisibleSections] = useState(() => ({ ...DEFAULT_SECTION_VISIBILITY }));
  const [customSections, setCustomSections] = useState([]);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setTemplateId(initialTemplateId || RESUME_TEMPLATES[0].id);
    setCustomStyle({ ...DEFAULT_CUSTOM_STYLE });
    setVisibleSections({ ...DEFAULT_SECTION_VISIBILITY });
    setCustomSections([]);
    setNewSectionTitle('');
    setTitle('');
    setError('');
  }, [open, initialMode, initialTemplateId]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const selectedTemplate =
    RESUME_TEMPLATES.find((item) => item.id === templateId) || RESUME_TEMPLATES[0];

  const handleAddCustomSection = (rawTitle) => {
    const clean = String(rawTitle ?? newSectionTitle).trim();
    if (!clean) return;
    if (customSections.some((s) => s.title.toLowerCase() === clean.toLowerCase())) {
      setNewSectionTitle('');
      return;
    }
    setCustomSections((prev) => [
      ...prev,
      { id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: clean, items: [`Details for ${clean}`] },
    ]);
    setNewSectionTitle('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a name for your new resume.');
      return;
    }
    onCreate({
      title: title.trim(),
      templateId: mode === 'custom' ? 'custom' : templateId,
      mode,
      customConfig:
        mode === 'custom'
          ? { customStyle, visibleSections, customSections }
          : undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-resume-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 shadow-[0_28px_70px_-18px_rgba(8,13,43,0.45)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Studio Header Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#080D2B] via-[#0F1B57] to-[#132269] px-6 py-5 text-white border-b border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-6 w-40 h-40 rounded-full bg-[#38C8FF]/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 left-12 w-36 h-36 rounded-full bg-[#743BFF]/25 blur-2xl"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#743BFF] via-[#268BFF] to-[#38C8FF] flex items-center justify-center shadow-[0_8px_22px_-4px_rgba(38,139,255,0.6)] shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </span>
              <div>
                <h3
                  id="create-resume-title"
                  className="font-display text-lg sm:text-xl font-bold text-white leading-tight"
                >
                  Create New Resume
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Name your resume, pick a starting mode, and choose a layout style.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Resume Title + Quick Presets */}
          <div className="space-y-2">
            <label
              htmlFor="new-resume-title"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
            >
              Resume Title
            </label>
            <div className="relative">
              <FileText className="pointer-events-none w-4 h-4 text-[#268BFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="new-resume-title"
                type="text"
                autoFocus
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Software Developer Resume"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50/90 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm font-medium text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="text-[11px] font-medium text-slate-400 mr-0.5">Quick fill:</span>
              {QUICK_TITLE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setTitle(preset);
                    if (error) setError('');
                  }}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    title === preset
                      ? 'bg-[#268BFF]/12 border-[#268BFF]/40 text-[#268BFF] dark:text-[#38D0FF]'
                      : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:border-[#268BFF]/40 hover:text-[#268BFF]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}
          </div>

          {/* Starting Mode */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Starting Point
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setMode('template')}
                className={`relative p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                  mode === 'template'
                    ? 'border-[#268BFF] bg-gradient-to-br from-[#268BFF]/[0.09] to-[#38C8FF]/[0.12] dark:from-[#268BFF]/20 dark:to-[#38C8FF]/15 text-[#080D2B] dark:text-white ring-2 ring-[#268BFF]/20 shadow-xs'
                    : 'border-slate-200/90 dark:border-white/15 bg-slate-50/60 dark:bg-[#081038] text-slate-600 dark:text-slate-300 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#268BFF] to-[#38C8FF] text-white flex items-center justify-center shadow-xs shrink-0">
                  <LayoutTemplate className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">Template Sample</p>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Pre-filled sections
                  </p>
                </div>
                {mode === 'template' && (
                  <span className="w-4 h-4 rounded-full bg-[#268BFF] text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMode('blank')}
                className={`relative p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                  mode === 'blank'
                    ? 'border-[#743BFF] bg-gradient-to-br from-[#743BFF]/[0.09] to-[#268BFF]/[0.08] dark:from-[#743BFF]/20 dark:to-[#268BFF]/15 text-[#080D2B] dark:text-white ring-2 ring-[#743BFF]/20 shadow-xs'
                    : 'border-slate-200/90 dark:border-white/15 bg-slate-50/60 dark:bg-[#081038] text-slate-600 dark:text-slate-300 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#743BFF] to-[#5B5BFF] text-white flex items-center justify-center shadow-xs shrink-0">
                  <FilePlus2 className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">Start from Scratch</p>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Clean blank slate
                  </p>
                </div>
                {mode === 'blank' && (
                  <span className="w-4 h-4 rounded-full bg-[#743BFF] text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMode('custom')}
                className={`relative p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                  mode === 'custom'
                    ? 'border-emerald-500 bg-gradient-to-br from-emerald-500/[0.09] to-cyan-500/[0.1] dark:from-emerald-500/20 dark:to-cyan-500/15 text-[#080D2B] dark:text-white ring-2 ring-emerald-500/20 shadow-xs'
                    : 'border-slate-200/90 dark:border-white/15 bg-slate-50/60 dark:bg-[#081038] text-slate-600 dark:text-slate-300 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-xs shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">Custom Resume</p>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Your layout &amp; sections
                  </p>
                </div>
                {mode === 'custom' && (
                  <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </button>
            </div>
          </div>

          {mode === 'custom' ? (
            <div className="rounded-2xl bg-slate-50/90 dark:bg-[#081038] border border-slate-200/85 dark:border-white/15 p-4 space-y-4 max-h-60 overflow-y-auto clean-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Header Layout */}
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
                        onClick={() => setCustomStyle((prev) => ({ ...prev, headerStyle: opt.id }))}
                        className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                          customStyle.headerStyle === opt.id
                            ? 'bg-[#268BFF] text-white border-transparent shadow-2xs'
                            : 'bg-white dark:bg-[#0B1442] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Style */}
                <div>
                  <label
                    htmlFor="modal-font-select"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5"
                  >
                    Font Family
                  </label>
                  <select
                    id="modal-font-select"
                    value={customStyle.fontFamily || 'inter'}
                    onChange={(e) => {
                      const nextFont = e.target.value;
                      setCustomStyle((prev) => ({
                        ...prev,
                        fontFamily: nextFont,
                        isCursive: isCursiveFontId(nextFont),
                      }));
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] cursor-pointer"
                  >
                    {CUSTOM_FONT_GROUPS.map((group) => (
                      <optgroup key={group.category} label={group.category}>
                        {group.options.map((fontOpt) => (
                          <option
                            key={fontOpt.id}
                            value={fontOpt.id}
                            style={{ fontFamily: fontOpt.cssFamily }}
                          >
                            {fontOpt.label}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>

              {/* Text Emphasis: Bold, Italic, Cursive */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                  Text Style
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomStyle((prev) => ({ ...prev, isBold: !prev.isBold }))}
                    aria-pressed={Boolean(customStyle.isBold)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      customStyle.isBold
                        ? 'bg-[#080D2B] dark:bg-[#268BFF] text-white border-transparent shadow-2xs'
                        : 'bg-white dark:bg-[#0B1442] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
                    }`}
                  >
                    B · Bold
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomStyle((prev) => ({ ...prev, isItalic: !prev.isItalic }))}
                    aria-pressed={Boolean(customStyle.isItalic)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold italic border transition-all cursor-pointer ${
                      customStyle.isItalic
                        ? 'bg-[#743BFF] text-white border-transparent shadow-2xs'
                        : 'bg-white dark:bg-[#0B1442] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
                    }`}
                  >
                    I · Italic
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const currentlyCursive =
                        Boolean(customStyle.isCursive) || isCursiveFontId(customStyle.fontFamily);
                      setCustomStyle((prev) => ({
                        ...prev,
                        isCursive: !currentlyCursive,
                        fontFamily: !currentlyCursive
                          ? isCursiveFontId(prev.fontFamily)
                            ? prev.fontFamily
                            : 'dancing-script'
                          : isCursiveFontId(prev.fontFamily)
                            ? 'inter'
                            : prev.fontFamily,
                      }));
                    }}
                    aria-pressed={Boolean(customStyle.isCursive) || isCursiveFontId(customStyle.fontFamily)}
                    style={{ fontFamily: '"Dancing Script", cursive' }}
                    className={`px-3 py-1.5 rounded-lg text-sm font-bold border transition-all cursor-pointer ${
                      customStyle.isCursive || isCursiveFontId(customStyle.fontFamily)
                        ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white border-transparent shadow-2xs'
                        : 'bg-white dark:bg-[#0B1442] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
                    }`}
                  >
                    Cursive
                  </button>
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-[#268BFF]" />
                  Accent Color
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {CUSTOM_ACCENT_PRESETS.map((preset) => (
                    <button
                      key={preset.color}
                      type="button"
                      title={preset.name}
                      onClick={() => setCustomStyle((prev) => ({ ...prev, accentColor: preset.color }))}
                      className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                        customStyle.accentColor === preset.color
                          ? 'border-[#080D2B] dark:border-white scale-110 shadow-sm'
                          : 'border-white dark:border-white/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.color }}
                    />
                  ))}
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                    <input
                      type="color"
                      value={customStyle.accentColor}
                      onChange={(e) => setCustomStyle((prev) => ({ ...prev, accentColor: e.target.value }))}
                      className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer p-0"
                    />
                    Custom
                  </label>
                </div>
              </div>

              {/* Background Color */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <Palette className="w-3.5 h-3.5 text-emerald-500" />
                  Background Color
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {CUSTOM_BG_PRESETS.map((preset) => (
                    <button
                      key={preset.color}
                      type="button"
                      title={preset.name}
                      onClick={() => setCustomStyle((prev) => ({ ...prev, backgroundColor: preset.color }))}
                      className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer shadow-2xs ${
                        (customStyle.backgroundColor || '#FFFFFF') === preset.color
                          ? 'border-[#268BFF] ring-2 ring-[#268BFF]/35 scale-110 shadow-sm'
                          : 'border-slate-300 dark:border-white/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.color }}
                    />
                  ))}
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                    <input
                      type="color"
                      value={customStyle.backgroundColor || '#FFFFFF'}
                      onChange={(e) => setCustomStyle((prev) => ({ ...prev, backgroundColor: e.target.value }))}
                      className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer p-0"
                    />
                    Custom
                  </label>
                </div>
              </div>

              {/* Sections to Include */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                  Sections Included
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SECTION_LABELS.map((sec) => {
                    const active = visibleSections[sec.key];
                    return (
                      <button
                        key={sec.key}
                        type="button"
                        onClick={() =>
                          setVisibleSections((prev) => ({ ...prev, [sec.key]: !prev[sec.key] }))
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#268BFF]/12 border-[#268BFF]/40 text-[#268BFF] dark:text-[#38D0FF]'
                            : 'bg-white dark:bg-[#0B1442] border-slate-200 dark:border-white/15 text-slate-400 line-through'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                        {sec.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add Custom Sections */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                  Add Custom Sections <span className="font-normal text-slate-400">(optional)</span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSectionTitle}
                    onChange={(e) => setNewSectionTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomSection();
                      }
                    }}
                    placeholder="e.g. Languages, Awards, Volunteer Work"
                    className="flex-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 text-xs text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddCustomSection()}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#080D2B] dark:bg-[#268BFF] text-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {CUSTOM_SECTION_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleAddCustomSection(s)}
                      className="px-2 py-0.5 rounded-md bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[10.5px] font-medium text-slate-500 dark:text-slate-300 hover:border-[#268BFF] hover:text-[#268BFF] cursor-pointer"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
                {customSections.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {customSections.map((sec) => (
                      <span
                        key={sec.id}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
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
          ) : (
            /* Template Picker */
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Select Resume Style
                </p>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F4F7FF] dark:bg-white/10 text-[11px] font-semibold text-[#268BFF] dark:text-[#38D0FF] tabular-nums">
                  {RESUME_TEMPLATES.length} Designs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto clean-scrollbar pr-1">
                {RESUME_TEMPLATES.map((tpl) => {
                  const isSelected = templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setTemplateId(tpl.id)}
                      className={`group relative overflow-hidden p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'border-[#268BFF] bg-gradient-to-r from-[#268BFF]/[0.09] to-[#38C8FF]/[0.07] dark:from-[#268BFF]/20 dark:to-[#38C8FF]/15 text-[#080D2B] dark:text-white ring-2 ring-[#268BFF]/18 shadow-2xs'
                          : 'border-slate-200/85 dark:border-white/15 bg-slate-50/50 dark:bg-[#081038] text-slate-700 dark:text-slate-200 hover:border-[#268BFF]/40 hover:bg-white dark:hover:bg-[#0D174A]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-8 h-10 rounded-lg border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#050922] overflow-hidden flex flex-col shrink-0 shadow-2xs"
                      >
                        <span
                          className="h-2.5 w-full block"
                          style={{
                            background: `linear-gradient(90deg, ${tpl.secondaryColor}, ${tpl.accentColor})`,
                          }}
                        />
                        <span className="p-1 space-y-1 flex-1">
                          <span
                            className="block h-1 w-4 rounded-full"
                            style={{ backgroundColor: tpl.accentColor }}
                          />
                          <span className="block h-0.5 w-5 rounded-full bg-slate-200 dark:bg-white/20" />
                          <span className="block h-0.5 w-3.5 rounded-full bg-slate-200 dark:bg-white/20" />
                        </span>
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate">{tpl.name}</p>
                        <p className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {tpl.category}
                        </p>
                      </div>

                      {isSelected && (
                        <span className="w-5 h-5 rounded-full bg-[#268BFF] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer Action Bar */}
          <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11.5px] text-slate-500 dark:text-slate-300 flex items-center gap-1.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{
                  backgroundColor:
                    mode === 'custom' ? customStyle.accentColor : selectedTemplate.accentColor,
                }}
              />
              <span className="truncate">
                Selected:{' '}
                <strong className="text-[#080D2B] dark:text-white">
                  {mode === 'custom'
                    ? `Custom (${customStyle.headerStyle}, ${customStyle.fontFamily})`
                    : selectedTemplate.name}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.5)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                Open Editor
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ResumePreviewModal({ resume, onClose, onEdit, onExport }) {
  useEffect(() => {
    if (!resume) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [resume, onClose]);

  if (!resume) return null;

  const tpl = RESUME_TEMPLATES.find((t) => t.id === resume.templateId) || RESUME_TEMPLATES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080D2B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white dark:bg-[#09113B] border border-white/20 dark:border-white/15 shadow-[0_32px_90px_-20px_rgba(5,9,34,0.75)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h3
              id="resume-preview-modal-title"
              className="font-display text-base sm:text-lg font-extrabold text-white truncate"
            >
              {resume.title}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {tpl.name} · {resume.isCompleted ? 'Completed' : 'In Progress'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 rounded-xl bg-white/10 border border-white/15 text-slate-200 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_rgba(38,139,255,0.08),_transparent_60%),linear-gradient(180deg,_#EEF2FB_0%,_#E8EEF9_100%)] dark:bg-[#050922] p-5 sm:p-8 flex justify-center items-start">
          <div className="w-full max-w-[680px] self-start rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(8,13,43,0.28)] ring-1 ring-slate-200/90 bg-white">
            <ResumeDocument templateId={resume.templateId} data={resume.data} />
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#060B28] flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onExport(resume)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#080D2B] dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15"
          >
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(resume.id);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Resume
          </button>
        </div>
      </div>
    </div>
  );
}
