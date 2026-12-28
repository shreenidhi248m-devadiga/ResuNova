import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Bug,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Edit3,
  FilePlus2,
  FileText,
  Files,
  Info,
  Layers,
  LayoutTemplate,
  LifeBuoy,
  MessageSquareText,
  Palette,
  Plus,
  Save,
  ScanSearch,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  Trash2,
  Upload,
  UserCheck,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../../data/templates';
import {
  CUSTOM_ACCENT_PRESETS,
  CUSTOM_BG_PRESETS,
  CUSTOM_FONT_GROUPS,
  DEFAULT_CUSTOM_STYLE,
  DEFAULT_SECTION_VISIBILITY,
  analyzeResumeData,
  calculateProfileProgress,
  calculateResumeProgress,
  combineLocationParts,
  formatRelativeDate,
  isCursiveFontId,
  processCertificatePhotoFile,
  processResumePhotoFile,
  sanitizePhoneInput,
  sanitizePlaceInput,
  shouldResetCityForSelection,
  shouldResetStateForCountry,
  splitLocationParts,
} from '../../utils/resumeHelpers';
import { ResumeCard } from './ResumeCard';
import { SectionHeroBanner } from './SectionHeroBanner';
import { TemplateCard } from './TemplateCard';
import { DegreeSearchInput } from '../DegreeSearchInput';
import {
  CitySearchInput,
  CountrySearchInput,
  StateSearchInput,
} from '../LocationPickers';

function EmptyWorkspaceState({ icon: Icon, badge, title, description, actionLabel, onAction }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/10 shadow-[0_6px_26px_-14px_rgba(8,13,43,0.1)] px-6 py-10 sm:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#268BFF_0.75px,transparent_0.75px)] [background-size:20px_20px] opacity-[0.06] dark:opacity-[0.08]"
      />
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#743BFF]/15 via-[#268BFF]/15 to-[#38C8FF]/20 ring-1 ring-[#268BFF]/25 flex items-center justify-center shrink-0">
            <Icon className="w-7 h-7 text-[#268BFF] dark:text-[#38D0FF]" />
          </div>
          <div>
            {badge && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F6F4FF] dark:bg-white/10 text-[11px] font-semibold text-[#743BFF] dark:text-[#38D0FF] mb-2">
                {badge}
              </span>
            )}
            <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-md mt-1 leading-relaxed">
              {description}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

export function MyResumesView({
  resumes,
  searchQuery,
  onOpenCreateModal,
  onEditResume,
  onPreviewResume,
  onDuplicateResume,
  onRenameResume,
  onToggleCompleteResume,
  onDeleteResume,
}) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updated');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resumes
      .filter((r) => {
        if (statusFilter === 'completed' && !r.isCompleted) return false;
        if (statusFilter === 'in-progress' && r.isCompleted) return false;
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          (r.data?.role || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [resumes, statusFilter, sortBy, searchQuery]);

  return (
    <div className="space-y-6">
      <SectionHeroBanner
        badge="Resume Library"
        icon={Files}
        title="Manage Your"
        highlight="Saved Resumes"
        description="Edit, preview, duplicate, rename, or mark versions complete for every role you apply to."
        rightContent={
          <button
            type="button"
            onClick={() => onOpenCreateModal('template')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.55)] hover:brightness-105 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create New Resume
          </button>
        }
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: `All (${resumes.length})` },
            { id: 'completed', label: `Completed (${resumes.filter((r) => r.isCompleted).length})` },
            { id: 'in-progress', label: `In Progress (${resumes.filter((r) => !r.isCompleted).length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${statusFilter === tab.id
                ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white shadow-xs'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-resumes" className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Sort by:
          </label>
          <select
            id="sort-resumes"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white"
          >
            <option value="updated">Last Edited</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>

      {resumes.length === 0 ? (
        <EmptyWorkspaceState
          icon={FileText}
          badge="Ready in minutes"
          title="Your career story starts here"
          description="Create your first resume to organize tailored versions for different roles and companies."
          actionLabel="Create Your First Resume"
          onAction={() => onOpenCreateModal('template')}
        />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/10 p-10 text-center">
          <p className="text-sm font-semibold text-[#080D2B] dark:text-white">
            No resumes match your current filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onEdit={onEditResume}
              onPreview={onPreviewResume}
              onDuplicate={onDuplicateResume}
              onRename={onRenameResume}
              onToggleComplete={onToggleCompleteResume}
              onDelete={onDeleteResume}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function TemplatesGalleryView({ searchQuery, onPreviewTemplate, onUseTemplate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(RESUME_TEMPLATES.map((t) => t.category))];

  const filtered = RESUME_TEMPLATES.filter((tpl) => {
    const matchesCat = selectedCategory === 'All' || tpl.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      tpl.name.toLowerCase().includes(q) ||
      tpl.audience.toLowerCase().includes(q) ||
      tpl.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <SectionHeroBanner
        badge="Curated Layouts"
        icon={LayoutTemplate}
        title="Find Your Perfect"
        highlight="Resume Style"
        description="Every template is built for clean visual hierarchy, crisp ATS parsing, and print-sharp PDF export."
      />

      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${selectedCategory === cat
              ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {filtered.map((tpl) => (
          <TemplateCard
            key={tpl.id}
            template={tpl}
            onPreview={onPreviewTemplate}
            onUse={onUseTemplate}
          />
        ))}
      </div>
    </div>
  );
}

const SUMMARY_STYLES = [
  { id: 'balanced', label: 'Balanced' },
  { id: 'impact', label: 'Impact & Results' },
  { id: 'concise', label: 'Concise ATS' },
];

export function AssistantView({ resumes, onUpdateResume, onOpenCreateModal, onEditResume }) {
  const [selectedId, setSelectedId] = useState(resumes[0]?.id || '');
  const [summaryStyle, setSummaryStyle] = useState('balanced');
  const [appliedNotice, setAppliedNotice] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (resumes.length > 0 && !resumes.some((r) => r.id === selectedId)) {
      setSelectedId(resumes[0].id);
    }
  }, [resumes, selectedId]);

  const activeResume = resumes.find((r) => r.id === selectedId) || null;
  const progress = activeResume ? calculateResumeProgress(activeResume.data) : null;

  const detectedSkills = (activeResume?.data?.skills || []).slice(0, 5);
  const roleLabel = activeResume?.data?.role?.trim() || 'professional';
  const skillText = detectedSkills.slice(0, 3).join(', ') || 'modern tools and team collaboration';
  const projectOrCompany =
    activeResume?.data?.experience?.[0]?.company?.trim() ||
    activeResume?.data?.projects?.[0]?.name?.trim() ||
    'cross-functional teams';
  const degreeContext =
    activeResume?.data?.education?.degree?.trim() || 'structured problem-solving';

  const suggestedSummary = useMemo(() => {
    if (!activeResume) return '';
    if (summaryStyle === 'impact') {
      return `Results-driven ${roleLabel} skilled in ${skillText}, proven at turning requirements into reliable, high-impact outcomes with ${projectOrCompany}.`;
    }
    if (summaryStyle === 'concise') {
      return `${roleLabel} specializing in ${skillText}, combining ${degreeContext} with clean execution and measurable delivery.`;
    }
    return `Detail-oriented ${roleLabel} with hands-on experience in ${skillText}, focused on delivering reliable, high-impact results.`;
  }, [activeResume, summaryStyle, roleLabel, skillText, projectOrCompany, degreeContext]);

  const handleApplySummary = () => {
    if (!activeResume) return;
    onUpdateResume(activeResume.id, {
      data: {
        ...activeResume.data,
        summary: suggestedSummary,
      },
    });
    setAppliedNotice(`Updated summary on "${activeResume.title}".`);
    setTimeout(() => setAppliedNotice(''), 3000);
  };

  const handleCopyDraft = async () => {
    if (!suggestedSummary) return;
    try {
      await navigator.clipboard.writeText(suggestedSummary);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const currentSummaryText = activeResume?.data?.summary?.trim() || '';
  const missingChecks = progress ? progress.checks.filter((c) => !c.pass) : [];

  return (
    <div className="space-y-6">
      <SectionHeroBanner
        badge="Built-in Writing Helper"
        icon={Sparkles}
        title="AI Resume"
        highlight="Assistant"
        description="Inspects your real resume fields locally to suggest tailored summary rewrites and highlight missing sections."
        rightContent={
          resumes.length > 0 ? (
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label="Select resume to improve"
              className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white backdrop-blur-md focus:outline-none focus:border-[#38C8FF]"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.id} className="text-[#080D2B]">
                  {r.title}
                </option>
              ))}
            </select>
          ) : null
        }
      />

      {resumes.length === 0 ? (
        <EmptyWorkspaceState
          icon={Sparkles}
          badge="Rule-based suggestions"
          title="No saved resumes to improve yet"
          description="Create or save a resume first to receive instant section completeness tips and one-click summary improvements."
          actionLabel="Create Resume to Get Started"
          onAction={() => onOpenCreateModal('template')}
        />
      ) : (
        <>
          {appliedNotice && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-200 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {appliedNotice}
            </div>
          )}

          {activeResume && progress && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Summary Rewrite Studio */}
                  <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_30px_-14px_rgba(8,13,43,0.1)] p-6 flex flex-col gap-5">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                    />

                      {/* Card Header + Style Tabs */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                            <Wand2 className="w-4 h-4" />
                          </span>
                          <div>
                            <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white leading-tight">
                              Suggested Professional Summary
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                              Tailored from your role and top listed skills
                            </p>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-[#081038] border border-slate-200/75 dark:border-white/10 self-start sm:self-auto">
                          {SUMMARY_STYLES.map((styleOpt) => (
                            <button
                              key={styleOpt.id}
                              type="button"
                              onClick={() => setSummaryStyle(styleOpt.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${summaryStyle === styleOpt.id
                                  ? 'bg-white dark:bg-[#13205E] text-[#268BFF] dark:text-[#38D0FF] shadow-xs'
                                  : 'text-slate-500 dark:text-slate-300 hover:text-[#080D2B] dark:hover:text-white'
                                }`}
                            >
                              {styleOpt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                          {/* Current Summary */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Current Summary
                              </p>
                              <span className="text-[11px] text-slate-400 tabular-nums">
                                {currentSummaryText ? `${currentSummaryText.length} chars` : 'Empty'}
                              </span>
                            </div>
                            <p className="p-3.5 rounded-xl bg-slate-50/90 dark:bg-[#081038] border border-slate-200/70 dark:border-white/10 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                              {currentSummaryText || 'No summary written yet.'}
                            </p>
                          </div>

                          {/* Tailored Draft */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#268BFF] dark:text-[#38D0FF]">
                                  Tailored Draft
                                </p>
                                  <span className="px-2 py-0.5 rounded-full bg-[#268BFF]/10 text-[10.5px] font-bold text-[#268BFF] dark:text-[#38D0FF]">
                                    Recommended
                                  </span>
                              </div>
                              <button
                                type="button"
                                onClick={handleCopyDraft}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold text-slate-500 dark:text-slate-300 hover:text-[#268BFF] hover:bg-[#268BFF]/10 transition-colors cursor-pointer"
                              >
                                {copiedDraft ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-500" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="p-4 rounded-xl bg-gradient-to-br from-[#743BFF]/[0.06] via-[#268BFF]/[0.06] to-[#38C8FF]/[0.09] dark:from-[#743BFF]/18 dark:via-[#268BFF]/15 dark:to-[#38C8FF]/15 border border-[#268BFF]/30 text-[13px] font-medium text-[#080D2B] dark:text-slate-100 leading-relaxed">
                              {suggestedSummary}
                            </p>
                          </div>

                            {/* Detected Context Pills */}
                            <div className="rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/65 dark:border-white/10 px-3.5 py-2.5 flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mr-1">
                                Keywords included:
                              </span>
                              {detectedSkills.length > 0 ? (
                                detectedSkills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 text-[11px] font-medium text-[#080D2B] dark:text-slate-200"
                                  >
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="text-[11px] text-slate-400">
                                  Add skills in the editor to personalize further
                                </span>
                              )}
                            </div>

                          {/* Bottom Action Buttons */}
                          <div className="mt-auto pt-2 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={handleApplySummary}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_8px_20px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                            >
                              <Wand2 className="w-3.5 h-3.5" />
                              Apply Summary to Resume
                            </button>
                            <button
                              type="button"
                              onClick={() => onEditResume(activeResume.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 hover:bg-slate-200/75 dark:hover:bg-white/15 transition-colors cursor-pointer"
                            >
                              Open Full Editor
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                      </div>

                            {/* Right: Completeness Checklist */}
                            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_30px_-14px_rgba(8,13,43,0.1)] p-6 flex flex-col gap-4">
                              <div
                                aria-hidden="true"
                                className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] to-[#38C8FF]"
                              />

                              <div className="space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-center gap-2.5">
                                    <span className="w-9 h-9 rounded-xl bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                                      <ShieldCheck className="w-4 h-4" />
                                    </span>
                                    <div>
                                      <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white leading-tight">
                                        Completeness Checklist
                                      </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5 tabular-nums">
                                          {progress.completedCount} of {progress.totalCount} sections ready
                                        </p>
                                      </div>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-[#743BFF]/12 to-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF] border border-[#268BFF]/20 tabular-nums shrink-0">
                                      {progress.score}%
                                    </span>
                                  </div>

                                    <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                                      <div
                                        className="h-full rounded-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] transition-all duration-500"
                                        style={{ width: `${progress.score}%` }}
                                      />
                                    </div>
                                  </div>

                                        <ul className="space-y-2">
                                          {progress.checks.map((item) => (
                                            <li
                                              key={item.key}
                                              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-xs transition-colors ${item.pass
                                                  ? 'bg-emerald-50/45 dark:bg-emerald-500/[0.06] border-emerald-200/65 dark:border-emerald-400/20'
                                                  : 'bg-amber-50/60 dark:bg-amber-500/[0.08] border-amber-200/80 dark:border-amber-400/25'
                                                }`}
                                            >
                                              <span className="flex items-center gap-2.5 font-medium text-[#080D2B] dark:text-slate-100">
                                                {item.pass ? (
                                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                ) : (
                                                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                                                )}
                                                {item.label}
                                              </span>
                                              <span
                                                className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums shrink-0 ${item.pass
                                                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                                                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                                  }`}
                                              >
                                                {item.pass ? 'Ready' : `+${item.pts}%`}
                                              </span>
                                            </li>
                                          ))}
                                      </ul>

                {
                                      missingChecks.length > 0 ? (
                                        <button
                                          type="button"
                                          onClick={() => onEditResume(activeResume.id)}
                                          className="mt-auto w-full rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-400/25 px-3.5 py-2.5 text-left flex items-center justify-between gap-2 hover:brightness-98 transition-all cursor-pointer group"
                                        >
                                          <span className="text-xs font-semibold text-amber-800 dark:text-amber-200 truncate">
                                            Add {missingChecks[0].label} to boost score
                                          </span>
                                          <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0 transition-transform group-hover:translate-x-0.5" />
                                        </button>
                                      ) : (
                                        <div className="mt-auto rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-2.5 flex items-center gap-2">
                                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                            All {progress.totalCount} resume sections are complete!
                                          </span>
                                        </div>
                                      )
                                    }
              </div>
                            </div>
          )}
                        </>
      )}
                    </div>
                    );
}

                    export function AnalyzerView({resumes, onEditResume, onOpenCreateModal}) {
  const [selectedId, setSelectedId] = useState(resumes[0]?.id || '');
                    const [findingFilter, setFindingFilter] = useState('all');

  useEffect(() => {
    if (resumes.length > 0 && !resumes.some((r) => r.id === selectedId)) {
                      setSelectedId(resumes[0].id);
    }
  }, [resumes, selectedId]);

  const activeResume = resumes.find((r) => r.id === selectedId) || null;
                    const report = useMemo(
    () => (activeResume ? analyzeResumeData(activeResume.data) : null),
                    [activeResume],
                    );

  const summaryStats = useMemo(() => {
    if (!report) return null;
    const passed = report.findings.filter((f) => f.status === 'pass').length;
    const warnings = report.findings.filter((f) => f.status === 'warning').length;
    const tips = report.findings.filter((f) => f.status === 'info').length;
                    const nextPriority =
      report.findings.find((f) => f.status === 'warning') ||
      report.findings.find((f) => f.status === 'info') ||
                    null;
                    const score = report.overallScore;
                    const tier =
      score >= 80
                    ? {
                      label: 'Strong',
                    badge:
                    'bg-emerald-500/12 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300 border-emerald-500/25',
                    dot: 'bg-emerald-500',
                    caption: 'Recruiter & ATS ready',
        }
        : score >= 55
                    ? {
                      label: 'Good',
                    badge:
                    'bg-[#268BFF]/12 text-[#268BFF] dark:bg-[#268BFF]/20 dark:text-[#38D0FF] border-[#268BFF]/25',
                    dot: 'bg-[#268BFF]',
                    caption: 'Solid foundation, polish a few items',
          }
                    : {
                      label: 'Needs Work',
                    badge:
                    'bg-amber-500/12 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300 border-amber-500/25',
                    dot: 'bg-amber-500',
                    caption: 'Add key details to raise readiness',
          };

                    return {
                      passed,
                      warnings,
                      tips,
                      total: report.findings.length,
                    nextPriority,
                    tier,
    };
  }, [report]);

  const filteredFindings = useMemo(() => {
    if (!report) return [];
                    if (findingFilter === 'all') return report.findings;
                    if (findingFilter === 'attention') {
      return report.findings.filter((f) => f.status !== 'pass');
    }
    return report.findings.filter((f) => f.status === 'pass');
  }, [report, findingFilter]);

                    const ringRadius = 46;
                    const ringCircumference = 2 * Math.PI * ringRadius;
                    const ringOffset = report
                    ? ringCircumference - (report.overallScore / 100) * ringCircumference
                    : ringCircumference;

                    return (
                    <div className="space-y-6">
                      <SectionHeroBanner
                        badge="Structure & Readability"
                        icon={ScanSearch}
                        title="Resume"
                        highlight="Analyzer"
                        description="Real-time client-side diagnostic checking structure, action verbs, quantified impact, and ATS readiness."
                        rightContent={
                          resumes.length > 0 ? (
                            <select
                              value={selectedId}
                              onChange={(e) => setSelectedId(e.target.value)}
                              aria-label="Select resume to analyze"
                              className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white backdrop-blur-md focus:outline-none focus:border-[#38C8FF]"
                            >
                              {resumes.map((r) => (
                                <option key={r.id} value={r.id} className="text-[#080D2B]">
                                  {r.title}
                                </option>
                              ))}
                            </select>
                          ) : null
                        }
                      />

                      {resumes.length === 0 ? (
                        <EmptyWorkspaceState
                          icon={ScanSearch}
                          badge="Instant diagnostics"
                          title="Save a resume to run analysis"
                          description="Create or save a resume first to inspect structure, readability, action verbs, and ATS keyword coverage."
                          actionLabel="Create Your First Resume"
                          onAction={() => onOpenCreateModal('template')}
                        />
                      ) : (
                        activeResume &&
                        report &&
                        summaryStats && (
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                            {/* Readiness Score Card */}
                            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#F7F9FF] to-[#EFF5FF] dark:from-[#0C1647] dark:via-[#0A1340] dark:to-[#070E33] border border-slate-200/85 dark:border-white/12 shadow-[0_12px_34px_-16px_rgba(8,13,43,0.16)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]">
                              <div
                                aria-hidden="true"
                                className="h-1 w-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#268BFF]/10 dark:bg-[#268BFF]/15 blur-2xl"
                              />

                              <div className="relative p-5 sm:p-6 space-y-5">
                                {/* Card Header */}
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#268BFF] dark:text-[#38D0FF]">
                                      Overall Readiness Score
                                    </p>
                                    <p className="text-xs font-medium text-slate-500 dark:text-slate-300 truncate mt-0.5">
                                      {activeResume.title}
                                    </p>
                                  </div>
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${summaryStats.tier.badge}`}
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full ${summaryStats.tier.dot}`} />
                                    {summaryStats.tier.label}
                                  </span>
                                </div>

                                {/* Radial Gauge + Score Readout */}
                                <div className="rounded-2xl bg-white/80 dark:bg-[#081038]/80 border border-slate-200/75 dark:border-white/10 p-4 flex items-center gap-4">
                                  <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                                    <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112" aria-hidden="true">
                                      <defs>
                                        <linearGradient id="analyzerScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                          <stop offset="0%" stopColor="#743BFF" />
                                          <stop offset="55%" stopColor="#268BFF" />
                                          <stop offset="100%" stopColor="#38C8FF" />
                                        </linearGradient>
                                      </defs>
                                      <circle
                                        cx="56"
                                        cy="56"
                                        r={ringRadius}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="10"
                                        className="text-slate-200/80 dark:text-white/10"
                                      />
                                      <circle
                                        cx="56"
                                        cy="56"
                                        r={ringRadius}
                                        fill="none"
                                        stroke="url(#analyzerScoreGradient)"
                                        strokeWidth="10"
                                        strokeLinecap="round"
                                        strokeDasharray={ringCircumference}
                                        strokeDashoffset={ringOffset}
                                        className="transition-all duration-500 ease-out"
                                      />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                      <span className="font-display text-2xl font-extrabold text-[#080D2B] dark:text-white tabular-nums leading-none">
                                        {report.overallScore}%
                                      </span>
                                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400 mt-1">
                                        Score
                                      </span>
                                    </div>
                                  </div>

                                  <div className="min-w-0 flex-1 space-y-2">
                                    <p className="font-display text-sm font-bold text-[#080D2B] dark:text-white leading-snug">
                                      {summaryStats.tier.caption}
                                    </p>
                                    <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                                      <div
                                        className="h-full rounded-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] transition-all duration-500"
                                        style={{ width: `${report.overallScore}%` }}
                                      />
                                    </div>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-300 tabular-nums">
                                      {summaryStats.passed} of {summaryStats.total} checks passed
                                    </p>
                                  </div>
                                </div>

                                {/* 3 Content Metric Tiles */}
                                <div className="grid grid-cols-3 gap-2.5">
                                  <div className="rounded-xl bg-[#743BFF]/[0.06] dark:bg-[#743BFF]/15 border border-[#743BFF]/15 dark:border-[#743BFF]/30 p-3 text-center">
                                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#743BFF]/15 text-[#743BFF] dark:text-[#C4B5FD] mb-1">
                                      <FileText className="w-3.5 h-3.5" />
                                    </div>
                                    <p className="font-display text-base font-extrabold text-[#080D2B] dark:text-white tabular-nums leading-tight">
                                      {report.wordCount}
                                    </p>
                                    <p className="text-[10.5px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">
                                      Words
                                    </p>
                                  </div>

                                  <div className="rounded-xl bg-[#268BFF]/[0.07] dark:bg-[#268BFF]/15 border border-[#268BFF]/15 dark:border-[#268BFF]/30 p-3 text-center">
                                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#268BFF]/15 text-[#268BFF] dark:text-[#60A5FA] mb-1">
                                      <Layers className="w-3.5 h-3.5" />
                                    </div>
                                    <p className="font-display text-base font-extrabold text-[#080D2B] dark:text-white tabular-nums leading-tight">
                                      {report.bulletCount}
                                    </p>
                                    <p className="text-[10.5px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">
                                      Bullets
                                    </p>
                                  </div>

                                  <div className="rounded-xl bg-[#38C8FF]/[0.08] dark:bg-[#38C8FF]/15 border border-[#38C8FF]/20 dark:border-[#38C8FF]/30 p-3 text-center">
                                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#38C8FF]/20 text-[#0284C7] dark:text-[#38D0FF] mb-1">
                                      <Zap className="w-3.5 h-3.5" />
                                    </div>
                                    <p className="font-display text-base font-extrabold text-[#080D2B] dark:text-white tabular-nums leading-tight">
                                      {report.skillCount}
                                    </p>
                                    <p className="text-[10.5px] font-medium text-slate-500 dark:text-slate-300 mt-0.5">
                                      Skills
                                    </p>
                                  </div>
                                </div>

                                {/* Breakdown Bars */}
                                <div className="rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 p-3.5 space-y-2.5">
                                  <div className="flex items-center justify-between text-[11px]">
                                    <span className="font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                      Passed Checks
                                    </span>
                                    <span className="font-bold text-[#080D2B] dark:text-white tabular-nums">
                                      {summaryStats.passed}/{summaryStats.total}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between text-[11px]">
                                    <span className="font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-[#268BFF]" />
                                      Optimization Tips
                                    </span>
                                    <span className="font-bold text-[#080D2B] dark:text-white tabular-nums">
                                      {summaryStats.tips}/{summaryStats.total}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between text-[11px]">
                                    <span className="font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                                      Needs Attention
                                    </span>
                                    <span className="font-bold text-[#080D2B] dark:text-white tabular-nums">
                                      {summaryStats.warnings}/{summaryStats.total}
                                    </span>
                                  </div>
                                </div>

                                {/* Top Priority / Next Focus Callout */}
                                {summaryStats.nextPriority ? (
                                  <div className="rounded-xl bg-gradient-to-r from-[#743BFF]/[0.07] via-[#268BFF]/[0.07] to-[#38C8FF]/[0.09] dark:from-[#743BFF]/18 dark:via-[#268BFF]/15 dark:to-[#38C8FF]/15 border border-[#268BFF]/25 px-3.5 py-3 flex items-start gap-2.5">
                                    <Target className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF] shrink-0 mt-0.5" />
                                    <div className="min-w-0">
                                      <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#268BFF] dark:text-[#38D0FF]">
                                        Top Focus Next
                                      </p>
                                      <p className="text-xs font-semibold text-[#080D2B] dark:text-white mt-0.5">
                                        {summaryStats.nextPriority.title}
                                      </p>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-3 flex items-center gap-2.5">
                                    <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                                      All core structure and ATS checks passed!
                                    </p>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  onClick={() => onEditResume(activeResume.id)}
                                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 transition-all cursor-pointer"
                                >
                                  Fix Issues in Editor
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Diagnostic Checks Card */}
                            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_30px_-15px_rgba(8,13,43,0.12)] dark:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.55)] p-5 sm:p-6 space-y-4">
                              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/10">
                                <div>
                                  <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                                    Diagnostic Checks
                                  </h3>
                                  <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                                    Section-by-section readability, impact metrics, and ATS checks
                                  </p>
                                </div>

                                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-[#081038] border border-slate-200/70 dark:border-white/10">
                                  {[
                                    { id: 'all', label: `All (${summaryStats.total})` },
                                    { id: 'attention', label: `Improve (${summaryStats.warnings + summaryStats.tips})` },
                                    { id: 'passed', label: `Passed (${summaryStats.passed})` },
                                  ].map((tab) => (
                                    <button
                                      key={tab.id}
                                      type="button"
                                      onClick={() => setFindingFilter(tab.id)}
                                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${findingFilter === tab.id
                                        ? 'bg-white dark:bg-[#13205E] text-[#268BFF] dark:text-[#38D0FF] shadow-xs'
                                        : 'text-slate-500 dark:text-slate-300 hover:text-[#080D2B] dark:hover:text-white'
                                        }`}
                                    >
                                      {tab.label}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-3">
                                {filteredFindings.length === 0 ? (
                                  <div className="rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 p-6 text-center">
                                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                      No diagnostic items match this filter.
                                    </p>
                                  </div>
                                ) : (
                                  filteredFindings.map((finding) => {
                                    const isPass = finding.status === 'pass';
                                    const isWarn = finding.status === 'warning';
                                    const statusStyle = isPass
                                      ? {
                                        card: 'bg-emerald-50/45 dark:bg-emerald-500/[0.06] border-emerald-200/75 dark:border-emerald-400/20',
                                        iconWrap: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
                                        pill: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
                                        label: 'Passed',
                                      }
                                      : isWarn
                                        ? {
                                          card: 'bg-amber-50/55 dark:bg-amber-500/[0.07] border-amber-200/80 dark:border-amber-400/25',
                                          iconWrap: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
                                          pill: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
                                          label: 'Action Needed',
                                        }
                                        : {
                                          card: 'bg-[#F4F8FF] dark:bg-[#268BFF]/[0.08] border-[#268BFF]/20 dark:border-[#268BFF]/25',
                                          iconWrap: 'bg-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF]',
                                          pill: 'bg-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF]',
                                          label: 'Tip',
                                        };

                                    return (
                                      <div
                                        key={finding.id}
                                        className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors ${statusStyle.card}`}
                                      >
                                        <div
                                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${statusStyle.iconWrap}`}
                                        >
                                          {isPass ? (
                                            <CheckCircle2 className="w-4 h-4" />
                                          ) : isWarn ? (
                                            <AlertCircle className="w-4 h-4" />
                                          ) : (
                                            <Info className="w-4 h-4" />
                                          )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="text-xs sm:text-[13px] font-bold text-[#080D2B] dark:text-white">
                                              {finding.title}
                                            </p>
                                            <span
                                              className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${statusStyle.pill}`}
                                            >
                                              {statusStyle.label}
                                            </span>
                                          </div>
                                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                                            {finding.detail}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                    );
}

                    export function SettingsProfileView({profile, latestResume, onUpdateProfile}) {
  const photoInputRef = useRef(null);
  const certPhotosInputRef = useRef(null);
  const [form, setForm] = useState(() => {
    const {city, state, country} = splitLocationParts(
                    profile.location,
                    profile.city,
                    profile.country,
                    profile.state,
                    );
                    return {
                      fullName: profile.fullName || '',
                    email: profile.email || '',
                    phone: sanitizePhoneInput(profile.phone || ''),
                    photo: profile.photo || '',
                    city,
                    state,
                    country,
                    headline: profile.headline || '',
                    degree: profile.education?.[0]?.degree || '',
                    school: profile.education?.[0]?.school || '',
                    skillsText: (profile.skills || []).join(', '),
                    projectName: profile.projects?.[0]?.name || '',
                    projectDetail: profile.projects?.[0]?.detail || '',
                    expTitle: profile.experience?.[0]?.title || '',
                    expCompany: profile.experience?.[0]?.company || '',
                    certName: profile.certifications?.[0]?.name || '',
                    certIssuer: profile.certifications?.[0]?.issuer || '',
                    certificatePhotos: Array.isArray(profile.certificatePhotos)
                      ? profile.certificatePhotos
                      : [],
    };
  });
                    const [savedMsg, setSavedMsg] = useState('');
                    const [phoneError, setPhoneError] = useState('');
                    const [locationError, setLocationError] = useState('');
                    const [photoError, setPhotoError] = useState('');
                    const [certPhotoError, setCertPhotoError] = useState('');

                    const handleProfilePhotoUpload = async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (!file) return;
                      setPhotoError('');
                      try {
                        const dataUrl = await processResumePhotoFile(file);
                        setForm((prev) => ({ ...prev, photo: dataUrl }));
                      } catch (err) {
                        setPhotoError(err?.message || 'Unable to process this image.');
                      }
                    };

                    const handleCertPhotosUpload = async (e) => {
                      const files = Array.from(e.target.files || []);
                      e.target.value = '';
                      if (files.length === 0) return;
                      setCertPhotoError('');

                      const existingCount = form.certificatePhotos.length;
                      const remainingSlots = Math.max(0, 8 - existingCount);
                      if (remainingSlots === 0) {
                        setCertPhotoError('You can attach up to 8 certificate photos.');
                        return;
                      }

                      const selectedFiles = files.slice(0, remainingSlots);
                      try {
                        const processed = await Promise.all(
                          selectedFiles.map(async (file) => ({
                            id: `cert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                            name: file.name.replace(/\.[^.]+$/, '') || 'Certificate',
                            dataUrl: await processCertificatePhotoFile(file),
                          })),
                        );
                        setForm((prev) => ({
                          ...prev,
                          certificatePhotos: [...prev.certificatePhotos, ...processed],
                        }));
                        if (files.length > remainingSlots) {
                          setCertPhotoError('Maximum 8 certificate photos reached.');
                        }
                      } catch (err) {
                        setCertPhotoError(
                          err?.message || 'Unable to process one or more certificate images.',
                        );
                      }
                    };

                    const handleRemoveCertPhoto = (photoId) => {
                      setCertPhotoError('');
                      setForm((prev) => ({
                        ...prev,
                        certificatePhotos: prev.certificatePhotos.filter(
                          (item) => item.id !== photoId,
                        ),
                      }));
                    };

                    const liveProfilePayload = useMemo(
    () => ({
                      fullName: form.fullName,
                    email: form.email,
                    phone: form.phone,
                    photo: form.photo || '',
                    country: sanitizePlaceInput(form.country).trim(),
                    state: sanitizePlaceInput(form.state).trim(),
                    city: sanitizePlaceInput(form.city).trim(),
                    location: combineLocationParts(form.city, form.state, form.country),
                    headline: form.headline,
                    education:
                    form.degree.trim() || form.school.trim()
                    ? [{degree: form.degree.trim(), school: form.school.trim() }]
                    : [],
                    skills: form.skillsText
                    .split(',')
        .map((s) => s.trim())
                    .filter(Boolean),
                    projects:
                    form.projectName.trim()
                    ? [{name: form.projectName.trim(), detail: form.projectDetail.trim() }]
                    : [],
                    experience:
                    form.expTitle.trim()
                    ? [{title: form.expTitle.trim(), company: form.expCompany.trim() }]
                    : [],
                    certifications:
                    form.certName.trim()
                    ? [{name: form.certName.trim(), issuer: form.certIssuer.trim() }]
                    : [],
                    certificatePhotos: form.certificatePhotos,
    }),
                    [form],
                    );

                    const progress = calculateProfileProgress(liveProfilePayload, latestResume);

  const handleSave = (e) => {
                      e.preventDefault();
                    if (form.phone && form.phone.length !== 10) {
                      setPhoneError('Phone number must be exactly 10 digits.');
                    return;
    }
                    setPhoneError('');
                    onUpdateProfile(liveProfilePayload);
                    setSavedMsg('Career profile saved successfully.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

                    return (
                    <div className="space-y-6">
                      <SectionHeroBanner
                        badge="Account & Career Profile"
                        icon={UserCheck}
                        title="Career Profile &"
                        highlight="Settings"
                        description="Details saved here power your Complete Your Profile indicator across the dashboard."
                        rightContent={
                          <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3 text-right">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
                              Profile Readiness
                            </p>
                            <p className="font-display text-xl font-extrabold text-white tabular-nums mt-0.5">
                              {progress.percentage}%{' '}
                              <span className="text-xs font-medium text-slate-300">
                                ({progress.completedCount}/{progress.totalCount})
                              </span>
                            </p>
                          </div>
                        }
                      />

                      {savedMsg && (
                        <div
                          role="status"
                          className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-200 flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          {savedMsg}
                        </div>
                      )}

                      <form onSubmit={handleSave} className="space-y-5">
                        <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
                          <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                            1. Contact Information
                          </h3>

                          {/* Optional Resume / Profile Photo */}
                          <div className="rounded-xl bg-slate-50/80 dark:bg-[#081038] border border-slate-200/80 dark:border-white/15 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5 min-w-0">
                              <div className="w-14 h-14 rounded-xl overflow-hidden bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 flex items-center justify-center shrink-0">
                                {form.photo ? (
                                  <img
                                    src={form.photo}
                                    alt={form.fullName || 'Profile'}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <Camera className="w-5 h-5 text-slate-400" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                                  Resume Photo <span className="font-normal text-slate-400">(optional)</span>
                                </p>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                  {form.photo
                                    ? 'Included automatically in new resumes — you can remove anytime'
                                    : 'Add a portrait (JPG, PNG, or WebP) if you want a photo on your resume'}
                                </p>
                                {photoError && (
                                  <p className="text-[11px] text-rose-600 font-medium mt-0.5">{photoError}</p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <input
                                ref={photoInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleProfilePhotoUpload}
                                className="hidden"
                                aria-label="Upload optional resume photo"
                              />
                              <button
                                type="button"
                                onClick={() => photoInputRef.current?.click()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 transition-all cursor-pointer"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                {form.photo ? 'Change Photo' : 'Add Photo'}
                              </button>
                              {form.photo && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPhotoError('');
                                    setForm((prev) => ({ ...prev, photo: '' }));
                                  }}
                                  aria-label="Remove optional photo"
                                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15 hover:bg-rose-100 dark:hover:bg-rose-500/25 transition-colors cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <input
                              type="text"
                              placeholder="Full Name"
                              value={form.fullName}
                              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                              className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            <input
                              type="email"
                              placeholder="Email Address"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            <div>
                              <input
                                type="tel"
                                inputMode="numeric"
                                maxLength={10}
                                pattern="[0-9]{10}"
                                placeholder="Phone Number (10 digits)"
                                value={form.phone}
                                onChange={(e) => {
                                  const digits = sanitizePhoneInput(e.target.value);
                                  setForm({ ...form, phone: digits });
                                  if (phoneError) setPhoneError('');
                                }}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                              {phoneError && (
                                <p className="text-xs text-rose-600 mt-1 font-medium">{phoneError}</p>
                              )}
                            </div>
                            <div className="sm:col-span-2">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                                <CountrySearchInput
                                  value={form.country}
                                  onChange={(nextCountry) => {
                                    const nextState = shouldResetStateForCountry(form.state, nextCountry)
                                      ? ''
                                      : form.state;
                                    const nextCity = shouldResetCityForSelection(form.city, nextCountry, nextState)
                                      ? ''
                                      : form.city;
                                    setForm({ ...form, country: nextCountry, state: nextState, city: nextCity });
                                    if (locationError) setLocationError('');
                                  }}
                                  onDigitsRejected={(hadDigits) => {
                                    if (hadDigits) {
                                      setLocationError('Country, state, and city names cannot contain numbers.');
                                    } else if (locationError) {
                                      setLocationError('');
                                    }
                                  }}
                                  className="py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                                />
                                <StateSearchInput
                                  value={form.state}
                                  country={form.country}
                                  onChange={(nextState) => {
                                    const nextCity = shouldResetCityForSelection(form.city, form.country, nextState)
                                      ? ''
                                      : form.city;
                                    setForm({ ...form, state: nextState, city: nextCity });
                                    if (locationError) setLocationError('');
                                  }}
                                  onDigitsRejected={(hadDigits) => {
                                    if (hadDigits) {
                                      setLocationError('Country, state, and city names cannot contain numbers.');
                                    } else if (locationError) {
                                      setLocationError('');
                                    }
                                  }}
                                  className="py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                                />
                                <CitySearchInput
                                  value={form.city}
                                  country={form.country}
                                  state={form.state}
                                  onChange={(cleanCity) => setForm({ ...form, city: cleanCity })}
                                  onDigitsRejected={(hadDigits) => {
                                    if (hadDigits) {
                                      setLocationError('Country, state, and city names cannot contain numbers.');
                                    } else if (locationError) {
                                      setLocationError('');
                                    }
                                  }}
                                  className="py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                                />
                              </div>
                              {locationError && (
                                <p className="text-xs text-rose-600 mt-1.5 font-medium">{locationError}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-3">
                            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                              2. Education &amp; Skills
                            </h3>
                            <DegreeSearchInput
                              value={form.degree}
                              onChange={(nextDegree) => setForm({ ...form, degree: nextDegree })}
                              placeholder="Search course / degree (e.g. B.Tech, BCA, MBA)..."
                              className="py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            <input
                              type="text"
                              placeholder="School / University"
                              value={form.school}
                              onChange={(e) => setForm({ ...form, school: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            <input
                              type="text"
                              placeholder="Skills (comma-separated, e.g. React, Python, SQL)"
                              value={form.skillsText}
                              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                          </div>

                          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-3">
                            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                              3. Experience, Projects &amp; Certifications
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="Recent Role Title"
                                value={form.expTitle}
                                onChange={(e) => setForm({ ...form, expTitle: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                              <input
                                type="text"
                                placeholder="Company / Organization"
                                value={form.expCompany}
                                onChange={(e) => setForm({ ...form, expCompany: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="Featured Project Name"
                                value={form.projectName}
                                onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                              <input
                                type="text"
                                placeholder="Project Short Detail"
                                value={form.projectDetail}
                                onChange={(e) => setForm({ ...form, projectDetail: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="Certification Name"
                                value={form.certName}
                                onChange={(e) => setForm({ ...form, certName: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                              <input
                                type="text"
                                placeholder="Issuing Organization"
                                value={form.certIssuer}
                                onChange={(e) => setForm({ ...form, certIssuer: e.target.value })}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                              />
                            </div>

                            {/* Optional Certificate Photos */}
                            <div className="rounded-xl bg-slate-50/80 dark:bg-[#081038] border border-slate-200/80 dark:border-white/15 p-3.5 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2.5">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="w-8 h-8 rounded-lg bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0">
                                    <Award className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                                      Certificate Photos{' '}
                                      <span className="font-normal text-slate-400">(optional)</span>
                                    </p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                      {form.certificatePhotos.length > 0
                                        ? `${form.certificatePhotos.length} certificate photo(s) attached`
                                        : 'Attach PNG, JPG, or WebP copies of certificates (up to 8)'}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <input
                                    ref={certPhotosInputRef}
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleCertPhotosUpload}
                                    className="hidden"
                                    aria-label="Upload optional certificate photos"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => certPhotosInputRef.current?.click()}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 transition-all cursor-pointer"
                                  >
                                    <Upload className="w-3.5 h-3.5" />
                                    Add Photos
                                  </button>
                                </div>
                              </div>

                              {certPhotoError && (
                                <p className="text-[11px] text-rose-600 font-medium">{certPhotoError}</p>
                              )}

                              {form.certificatePhotos.length > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                                  {form.certificatePhotos.map((certImg) => (
                                    <div
                                      key={certImg.id}
                                      className="group relative rounded-xl overflow-hidden bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 shadow-2xs"
                                    >
                                      <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-[#050922]">
                                        <img
                                          src={certImg.dataUrl}
                                          alt={certImg.name}
                                          className="w-full h-full object-cover"
                                        />
                                      </div>
                                      <p className="px-2 py-1.5 text-[10.5px] font-medium text-[#080D2B] dark:text-slate-200 truncate">
                                        {certImg.name}
                                      </p>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveCertPhoto(certImg.id)}
                                        aria-label={`Remove ${certImg.name}`}
                                        className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#080D2B]/75 text-white hover:bg-rose-600 flex items-center justify-center transition-colors cursor-pointer"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          Save Career Profile
                        </button>
                      </form>
                    </div>
                    );
}

                    const FEEDBACK_TOPICS = [
                    {
                      id: 'Feature Request',
                    label: 'Feature Request',
                    icon: Sparkles,
                    badge: 'bg-[#743BFF]/12 text-[#743BFF] dark:text-[#A78BFA]',
                    activeCard: 'border-[#743BFF] bg-gradient-to-br from-[#743BFF]/10 to-[#A855F7]/10 ring-2 ring-[#743BFF]/15',
                    pill: 'bg-[#743BFF]/10 text-[#743BFF] dark:text-[#A78BFA]',
  },
                    {
                      id: 'Template Design',
                    label: 'Template Design',
                    icon: LayoutTemplate,
                    badge: 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]',
                    activeCard: 'border-[#268BFF] bg-gradient-to-br from-[#268BFF]/10 to-[#38C8FF]/12 ring-2 ring-[#268BFF]/15',
                    pill: 'bg-[#268BFF]/10 text-[#268BFF] dark:text-[#38D0FF]',
  },
                    {
                      id: 'Editor Experience',
                    label: 'Editor Experience',
                    icon: Edit3,
                    badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300',
                    activeCard: 'border-emerald-500 bg-gradient-to-br from-emerald-500/10 to-teal-400/10 ring-2 ring-emerald-500/15',
                    pill: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300',
  },
                    {
                      id: 'Bug Report',
                    label: 'Bug Report',
                    icon: Bug,
                    badge: 'bg-rose-500/12 text-rose-600 dark:text-rose-400',
                    activeCard: 'border-rose-500 bg-gradient-to-br from-rose-500/10 to-orange-400/10 ring-2 ring-rose-500/15',
                    pill: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
                    ];

                    const FEEDBACK_TAGS = ['Templates', 'Resume Builder', 'PDF Export', 'Dashboard', 'Analyzer'];

                    const IDEA_STARTERS = [
                    {
                      category: 'Template Design',
                    title: 'Add accent color picker for templates',
                    tag: 'Templates',
                    message: 'Would love a quick color swatch selector inside the builder to customize template accents.',
  },
                    {
                      category: 'Feature Request',
                    title: 'One-click tailored resume checklist',
                    tag: 'Analyzer',
                    message: 'Adding a job-description keyword check inside Resume Analyzer would make tailoring faster.',
  },
                    {
                      category: 'Editor Experience',
                    title: 'Reorder experience and project items',
                    tag: 'Resume Builder',
                    message: 'Being able to move experience or project cards up and down in the editor would be helpful.',
  },
                    ];

                    const RATING_LABELS = {
                      1: 'Needs work',
                    2: 'Fair',
                    3: 'Good',
                    4: 'Great',
                    5: 'Excellent!',
};

                    export function FeedbackView({feedbacks, onSubmitFeedback, onDeleteFeedback}) {
  const [category, setCategory] = useState('Feature Request');
                    const [rating, setRating] = useState(5);
                    const [hoverRating, setHoverRating] = useState(0);
                    const [title, setTitle] = useState('');
                    const [selectedTags, setSelectedTags] = useState([]);
                    const [message, setMessage] = useState('');
                    const [error, setError] = useState('');
                    const [sent, setSent] = useState(false);
                    const [historyFilter, setHistoryFilter] = useState('All');

                    const maxChars = 500;
                    const activeRating = hoverRating || rating;

  const avgRating = useMemo(() => {
    if (feedbacks.length === 0) return null;
    const sum = feedbacks.reduce((acc, item) => acc + (Number(item.rating) || 0), 0);
                    return (sum / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  const filteredFeedbacks = useMemo(() => {
    if (historyFilter === 'All') return feedbacks;
    return feedbacks.filter((item) => item.category === historyFilter);
  }, [feedbacks, historyFilter]);

  const toggleTag = (tag) => {
                      setSelectedTags((prev) =>
                        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
                      );
  };

  const handleUseIdeaStarter = (starter) => {
                      setCategory(starter.category);
                    setTitle(starter.title);
                    setSelectedTags([starter.tag]);
                    setMessage(starter.message);
                    setError('');
  };

  const handleSubmit = (e) => {
                      e.preventDefault();
                    if (message.trim().length < 8) {
                      setError('Please enter at least 8 characters describing your feedback.');
                    return;
    }
                    setError('');
                    onSubmitFeedback({
                      category,
                      rating,
                      title,
                      tags: selectedTags,
                    message,
    });
                    setTitle('');
                    setSelectedTags([]);
                    setMessage('');
                    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

                    return (
                    <div className="space-y-6">
                      <SectionHeroBanner
                        badge="Product Feedback"
                        icon={MessageSquareText}
                        title="Help Us Improve"
                        highlight="ResuNova"
                        description="Share feature ideas, template suggestions, or issues directly from your workspace."
                        rightContent={
                          <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3 flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-cyan-200">
                                Notes Saved
                              </p>
                              <p className="font-display text-xl font-extrabold text-white tabular-nums mt-0.5">
                                {feedbacks.length}
                              </p>
                            </div>
                            {avgRating && (
                              <div className="pl-4 border-l border-white/15 text-right">
                                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-cyan-200">
                                  Avg Rating
                                </p>
                                <p className="font-display text-xl font-extrabold text-amber-300 tabular-nums mt-0.5 inline-flex items-center gap-1">
                                  {avgRating}
                                  <Star className="w-4 h-4 fill-current" />
                                </p>
                              </div>
                            )}
                          </div>
                        }
                      />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left: Highlighted Overall Feedback Box */}
                        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-gradient-to-b from-white via-[#FAFBFD] to-[#F4F8FF] dark:from-[#0E184E] dark:via-[#0B1442] dark:to-[#081038] border-2 border-[#268BFF]/35 dark:border-[#38C8FF]/35 shadow-[0_16px_42px_-16px_rgba(38,139,255,0.32)] dark:shadow-[0_18px_44px_-16px_rgba(0,0,0,0.7)] ring-4 ring-[#268BFF]/[0.07] dark:ring-[#38C8FF]/[0.09] p-6 space-y-5">
                          <div
                            aria-hidden="true"
                            className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                          />

                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                              <MessageSquareText className="w-5 h-5" />
                            </span>
                            <div>
                              <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
                                Share Product Feedback
                              </h3>
                              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                                Select a topic and rate your experience below.
                              </p>
                            </div>
                          </div>

                          {sent && (
                            <div
                              role="status"
                              className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-emerald-200 flex items-center gap-2"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              Thank you! Your feedback has been saved to your workspace.
                            </div>
                          )}

                          <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Color-Coded Topic Selector */}
                            <div>
                              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                Topic
                              </span>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                {FEEDBACK_TOPICS.map(({ id, label, icon: Icon, badge, activeCard }) => {
                                  const active = category === id;
                                  return (
                                    <button
                                      key={id}
                                      type="button"
                                      onClick={() => setCategory(id)}
                                      className={`flex flex-col items-start gap-2 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${active
                                        ? `${activeCard} text-[#080D2B] dark:text-white shadow-xs`
                                        : 'border-slate-200/90 dark:border-white/15 bg-slate-50/70 dark:bg-[#081038] text-slate-600 dark:text-slate-300 hover:border-slate-300 hover:bg-white'
                                        }`}
                                    >
                                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${badge}`}>
                                        <Icon className="w-4 h-4" />
                                      </span>
                                      <span className="text-[13px] font-semibold leading-tight">{label}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Overall Experience Rating Card */}
                            <div className="rounded-2xl bg-gradient-to-br from-[#F7F8FF] via-white to-[#EFF6FF] dark:from-[#0E184E] dark:via-[#0B1442] dark:to-[#081038] border border-indigo-200/75 dark:border-white/15 p-4 shadow-2xs space-y-3.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span className="w-8 h-8 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-500 dark:text-amber-300 flex items-center justify-center shrink-0">
                                    <Star className="w-4 h-4 fill-current" />
                                  </span>
                                  <div>
                                    <p className="text-sm font-bold text-[#080D2B] dark:text-white leading-tight">
                                      Overall Experience
                                    </p>
                                    <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                                      Tap a rating from 1 to 5 stars
                                    </p>
                                  </div>
                                </div>

                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#081038] border border-[#268BFF]/25 text-xs font-bold text-[#268BFF] dark:text-[#38D0FF] shadow-2xs tabular-nums">
                                  <span>{activeRating}/5</span>
                                  <span className="text-slate-300 dark:text-slate-600">·</span>
                                  <span>{RATING_LABELS[activeRating]}</span>
                                </span>
                              </div>

                              <div
                                className="grid grid-cols-5 gap-2"
                                onMouseLeave={() => setHoverRating(0)}
                              >
                                {[1, 2, 3, 4, 5].map((num) => {
                                  const isFilled = num <= activeRating;
                                  const isExact = num === activeRating;
                                  return (
                                    <button
                                      key={num}
                                      type="button"
                                      onClick={() => setRating(num)}
                                      onMouseEnter={() => setHoverRating(num)}
                                      aria-label={`Rate ${num} out of 5: ${RATING_LABELS[num]}`}
                                      aria-pressed={rating === num}
                                      className={`group flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border transition-all cursor-pointer ${isExact
                                        ? 'bg-gradient-to-br from-amber-50 to-orange-50/80 dark:from-amber-500/20 dark:to-orange-500/15 border-amber-400/80 dark:border-amber-400/50 shadow-xs ring-2 ring-amber-400/20'
                                        : isFilled
                                          ? 'bg-amber-50/60 dark:bg-amber-500/10 border-amber-200/80 dark:border-amber-400/25'
                                          : 'bg-white/90 dark:bg-[#081038] border-slate-200/90 dark:border-white/10 hover:border-[#268BFF]/40'
                                        }`}
                                    >
                                      <Star
                                        className={`w-5 h-5 transition-transform group-hover:scale-110 ${isFilled
                                          ? 'text-amber-400 fill-current drop-shadow-[0_2px_6px_rgba(251,191,36,0.38)]'
                                          : 'text-slate-300 dark:text-slate-600'
                                          }`}
                                      />
                                      <span
                                        className={`text-[11px] font-semibold leading-none ${isFilled
                                          ? 'text-[#080D2B] dark:text-amber-100'
                                          : 'text-slate-500 dark:text-slate-400'
                                          }`}
                                      >
                                        {RATING_LABELS[num]}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Optional Subject */}
                            <div>
                              <label
                                htmlFor="fb-title"
                                className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                              >
                                Summary <span className="font-normal text-slate-400">(optional)</span>
                              </label>
                              <input
                                id="fb-title"
                                type="text"
                                maxLength={80}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Add spacing controls in Creative Edge template"
                                className="w-full px-4 py-3 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[15px] text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 transition-all"
                              />
                            </div>

                            {/* Quick Area Tags */}
                            <div>
                              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                Related Area <span className="font-normal text-slate-400">(optional)</span>
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {FEEDBACK_TAGS.map((tag) => {
                                  const selected = selectedTags.includes(tag);
                                  return (
                                    <button
                                      key={tag}
                                      type="button"
                                      onClick={() => toggleTag(tag)}
                                      className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-all cursor-pointer ${selected
                                        ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white border-transparent shadow-xs'
                                        : 'bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#268BFF]/50 hover:text-[#268BFF]'
                                        }`}
                                    >
                                      {tag}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Details Textarea */}
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <label
                                  htmlFor="fb-message"
                                  className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
                                >
                                  Details
                                </label>
                                <span className="text-xs text-slate-400 tabular-nums">
                                  {message.length} / {maxChars}
                                </span>
                              </div>
                              <textarea
                                id="fb-message"
                                rows={4}
                                maxLength={maxChars}
                                value={message}
                                onChange={(e) => {
                                  setMessage(e.target.value);
                                  if (error) setError('');
                                }}
                                placeholder="Tell us what works well or what we should improve..."
                                className="w-full px-4 py-3 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[15px] text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 transition-all"
                              />
                              {error && <p className="text-sm text-rose-600 mt-1.5 font-medium">{error}</p>}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                              <span className="text-xs text-slate-400">
                                Saved privately in your workspace history
                              </span>
                              <button
                                type="submit"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[15px] font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
                              >
                                <Send className="w-4 h-4" />
                                Submit Feedback
                              </button>
                            </div>
                          </form>
                        </div>

                        {/* Right: Submitted Notes + Quick Idea Starters */}
                        <div className="lg:col-span-5 space-y-5">
                          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_10px_30px_-14px_rgba(8,13,43,0.12)] p-6 space-y-4">
                            <div
                              aria-hidden="true"
                              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] to-[#38C8FF]"
                            />

                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
                                Your Submitted Notes ({feedbacks.length})
                              </h3>
                              {feedbacks.length > 0 && (
                                <select
                                  value={historyFilter}
                                  onChange={(e) => setHistoryFilter(e.target.value)}
                                  aria-label="Filter submitted feedback"
                                  className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white"
                                >
                                  <option value="All">All Topics</option>
                                  {FEEDBACK_TOPICS.map((t) => (
                                    <option key={t.id} value={t.id}>
                                      {t.label}
                                    </option>
                                  ))}
                                </select>
                              )}
                            </div>

                            {feedbacks.length === 0 ? (
                              <div className="rounded-2xl bg-gradient-to-br from-[#F4F7FF] to-[#F7F3FF] dark:from-white/[0.04] dark:to-white/[0.02] border border-indigo-100 dark:border-white/10 px-5 py-8 text-center space-y-2.5">
                                <span className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white flex items-center justify-center shadow-md">
                                  <MessageSquareText className="w-5 h-5" />
                                </span>
                                <p className="text-sm font-bold text-[#080D2B] dark:text-white">
                                  No feedback submitted yet
                                </p>
                                <p className="text-[13px] text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                                  Submit your thoughts on the left or pick a quick starter below.
                                </p>
                              </div>
                            ) : filteredFeedbacks.length === 0 ? (
                              <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
                                No notes found for “{historyFilter}”.
                              </p>
                            ) : (
                              <ul className="space-y-3 max-h-[360px] overflow-y-auto pr-0.5">
                                {filteredFeedbacks.map((item) => {
                                  const topicMeta = FEEDBACK_TOPICS.find((t) => t.id === item.category);
                                  return (
                                    <li
                                      key={item.id}
                                      className="group p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 space-y-2"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <span
                                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${topicMeta?.pill || 'bg-[#268BFF]/10 text-[#268BFF]'
                                            }`}
                                        >
                                          {item.category}
                                        </span>

                                        <div className="flex items-center gap-2">
                                          <span className="inline-flex items-center gap-0.5 text-amber-400 text-xs font-bold">
                                            <Star className="w-3.5 h-3.5 fill-current" />
                                            <span className="text-slate-600 dark:text-slate-300 ml-0.5">
                                              {item.rating}/5
                                            </span>
                                          </span>
                                          {onDeleteFeedback && (
                                            <button
                                              type="button"
                                              onClick={() => onDeleteFeedback(item.id)}
                                              aria-label="Delete feedback note"
                                              className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
                                            >
                                              <Trash2 className="w-4 h-4" />
                                            </button>
                                          )}
                                        </div>
                                      </div>

                                      {item.title && (
                                        <p className="text-sm font-bold text-[#080D2B] dark:text-white">
                                          {item.title}
                                        </p>
                                      )}

                                      <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {item.message}
                                      </p>

                                      <div className="flex items-center justify-between gap-2 pt-1">
                                        <div className="flex flex-wrap gap-1.5">
                                          {Array.isArray(item.tags) &&
                                            item.tags.map((tag) => (
                                              <span
                                                key={tag}
                                                className="px-2 py-0.5 rounded-md bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[11px] font-medium text-slate-500 dark:text-slate-300"
                                              >
                                                {tag}
                                              </span>
                                            ))}
                                        </div>
                                        <span className="text-xs text-slate-400 shrink-0">
                                          {formatRelativeDate(item.createdAt)}
                                        </span>
                                      </div>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>

                          {/* Quick Idea Starters Studio Card */}
                          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white border border-white/10 shadow-[0_18px_40px_-20px_rgba(8,13,43,0.45)] p-5 space-y-3">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-12 -right-10 w-36 h-36 rounded-full bg-[#38C8FF]/20 blur-2xl"
                            />
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                                <Wand2 className="w-4 h-4 text-[#38C8FF]" />
                                Quick Idea Starters
                              </span>
                              <span className="text-xs text-cyan-200/80">Tap to pre-fill</span>
                            </div>

                            <div className="relative z-10 space-y-2.5">
                              {IDEA_STARTERS.map((starter) => (
                                <button
                                  key={starter.title}
                                  type="button"
                                  onClick={() => handleUseIdeaStarter(starter)}
                                  className="w-full text-left p-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 hover:border-[#38C8FF]/45 transition-all flex items-center justify-between gap-2 cursor-pointer group"
                                >
                                  <div className="min-w-0">
                                    <p className="text-[13.5px] font-semibold text-white truncate">
                                      {starter.title}
                                    </p>
                                    <p className="text-xs text-slate-300/85 truncate mt-0.5">
                                      {starter.category} · {starter.tag}
                                    </p>
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-[#38C8FF] shrink-0 transition-transform group-hover:translate-x-0.5" />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    );
}

const HELP_FAQS = [
  {
    q: 'How do I export my resume as a PDF?',
    a: 'Open any resume in the Builder or Preview modal and choose Export PDF for a direct download, or Print Document for crisp browser A4/Letter output without dashboard chrome.',
    category: 'Exports',
    icon: Download,
    badge: 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]',
  },
  {
    q: 'Where are my saved resumes stored?',
    a: 'Your resumes, career profile, certificate photos, and activity logs are saved privately per signed-in account in your browser workspace.',
    category: 'Privacy',
    icon: ShieldCheck,
    badge: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300',
  },
  {
    q: 'Can I switch templates without losing my text?',
    a: 'Yes. Selecting any of the 12 template designs inside the Resume Builder updates the visual layout immediately while preserving all your entered sections.',
    category: 'Templates',
    icon: LayoutTemplate,
    badge: 'bg-[#743BFF]/12 text-[#743BFF] dark:text-[#C4B5FD]',
  },
  {
    q: 'How do optional profile and certificate photos work?',
    a: 'In Career Profile & Settings (or Section 2 of the Resume Builder), you can optionally upload a portrait photo or up to 8 certificate images and remove them anytime.',
    category: 'Profile',
    icon: Camera,
    badge: 'bg-amber-500/12 text-amber-600 dark:text-amber-300',
  },
  {
    q: 'How does Resume Analyzer calculate my readiness score?',
    a: 'Resume Analyzer evaluates contact completeness, summary clarity, action verbs, quantified outcomes, ATS skills coverage, and balanced one-page word count.',
    category: 'Exports',
    icon: ScanSearch,
    badge: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-300',
  },
];

const HELP_CATEGORIES = ['All', 'Exports', 'Templates', 'Profile', 'Privacy'];

const HELP_TIPS = [
  'Keep total word count between 90–550 words for clean one-page scans.',
  'Lead bullets with action verbs like Built, Led, Designed, or Optimized.',
  'List 5–8 role-relevant skills to strengthen ATS keyword matching.',
];

export function HelpSupportView() {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_FAQS.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="space-y-6">
      <SectionHeroBanner
        badge="Help Center"
        icon={LifeBuoy}
        title="Help &"
        highlight="Support"
        description="Quick answers for building, styling, and exporting your resumes."
        rightContent={
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.55)] hover:brightness-105"
          >
            Contact Support
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Searchable FAQ Knowledge Card */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_12px_32px_-16px_rgba(8,13,43,0.14)] p-6 space-y-5">
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white leading-tight">
                  Common Questions
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                  Search topics or select a guide below to expand answers.
                </p>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-[#F4F7FF] dark:bg-white/10 border border-[#268BFF]/20 text-[11px] font-bold text-[#268BFF] dark:text-[#38D0FF] tabular-nums">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Guide' : 'Guides'}
            </span>
          </div>

          {/* Search + Topic Chips */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder="Search help topics (e.g. PDF, templates, photo)..."
                aria-label="Search help questions"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50/85 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs sm:text-[13px] text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-4 focus:ring-[#268BFF]/15 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {HELP_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setOpenIndex(0);
                    }}
                    className={`px-3 py-1 rounded-full text-[11.5px] font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white border-transparent shadow-xs'
                        : 'bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#268BFF]/45 hover:text-[#268BFF]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FAQ Accordion Cards */}
          <div className="space-y-2.5">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/75 dark:border-white/10 p-6 text-center space-y-2">
                <p className="text-sm font-bold text-[#080D2B] dark:text-white">
                  No matching help articles
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Try another search keyword or reset the topic filter.
                </p>
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const Icon = item.icon;
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'bg-gradient-to-br from-[#F7F9FF] via-white to-[#EFF6FF] dark:from-[#0F1B54] dark:via-[#0D174A] dark:to-[#09123B] border-[#268BFF]/40 shadow-[0_8px_22px_-12px_rgba(38,139,255,0.3)]'
                        : 'bg-white dark:bg-[#0B1442] border-slate-200/85 dark:border-white/12 hover:border-[#268BFF]/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.badge}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13.5px] font-bold text-[#080D2B] dark:text-white leading-snug">
                            {item.q}
                          </span>
                          <span className="inline-block text-[10.5px] font-semibold text-slate-400 dark:text-slate-400 mt-0.5">
                            {item.category}
                          </span>
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#268BFF]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pl-[64px] text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Support Channels + Quick Tips */}
        <div className="lg:col-span-5 space-y-5">
          <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_12px_32px_-16px_rgba(8,13,43,0.14)] p-6 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] to-[#38C8FF]"
            />

            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#268BFF]/15 to-[#38C8FF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                <LifeBuoy className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white leading-tight">
                  Need Direct Help?
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                  Reach our team or review workspace policies.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                to="/contact"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#743BFF]/[0.08] via-[#268BFF]/[0.08] to-[#38C8FF]/[0.1] dark:from-[#743BFF]/20 dark:to-[#268BFF]/20 border border-[#268BFF]/30 hover:border-[#268BFF]/65 shadow-2xs transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(38,139,255,0.5)]">
                    <Send className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#080D2B] dark:text-white">
                      Message Support
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      Questions about templates or exports
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#268BFF] transition-transform group-hover:translate-x-0.5 shrink-0" />
              </Link>

              <Link
                to="/privacy"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/85 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-[#268BFF]/45 hover:bg-white dark:hover:bg-white/[0.07] transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[#268BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#080D2B] dark:text-white">
                      Privacy Policy
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      How your resume data is handled
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#268BFF] transition-transform group-hover:translate-x-0.5 shrink-0" />
              </Link>

              <Link
                to="/terms"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/85 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-[#743BFF]/45 hover:bg-white dark:hover:bg-white/[0.07] transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[#743BFF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#080D2B] dark:text-white">
                      Terms of Service
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Content ownership &amp; usage
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#743BFF] transition-transform group-hover:translate-x-0.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Studio Quick Tips Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white border border-white/10 shadow-[0_18px_40px_-20px_rgba(8,13,43,0.45)] p-5 space-y-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#38C8FF]/20 blur-2xl"
            />
            <div className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#38C8FF] shrink-0" />
              <p className="font-display text-sm font-bold text-white">
                Quick Resume Export Tips
              </p>
            </div>
            <ul className="relative z-10 space-y-2">
              {HELP_TIPS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-xs text-slate-200/90 leading-relaxed"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#38C8FF] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const CUSTOM_CREATE_SECTIONS = [
  { key: 'summary', label: 'Summary' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' },
  { key: 'certifications', label: 'Certifications' },
];

                    export function CreateResumeView({onCreateResume, onPreviewTemplate}) {
  const [title, setTitle] = useState('');
                    const [error, setError] = useState('');
                    const [customTitle, setCustomTitle] = useState('');
                    const [customError, setCustomError] = useState('');
                    const [customStyle, setCustomStyle] = useState(() => ({...DEFAULT_CUSTOM_STYLE }));
                    const [visibleSections, setVisibleSections] = useState(() => ({...DEFAULT_SECTION_VISIBILITY }));
                    const [customSections, setCustomSections] = useState([]);
                    const [newCustomSec, setNewCustomSec] = useState('');

  const handleStartBlank = (e) => {
                      e.preventDefault();
                    if (!title.trim()) {
                      setError('Please enter a resume title to get started.');
                    return;
    }
                    setError('');
                    onCreateResume({
                      title: title.trim(),
                    templateId: RESUME_TEMPLATES[0].id,
                    mode: 'blank',
    });
  };

  const handleAddCustomSection = (raw) => {
    const clean = String(raw ?? newCustomSec).trim();
    if (!clean) return;
    if (customSections.some((s) => s.title.toLowerCase() === clean.toLowerCase())) {
      setNewCustomSec('');
      return;
    }
    setCustomSections((prev) => [
      ...prev,
      { id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title: clean, items: [`Add details for ${clean}`] },
    ]);
    setNewCustomSec('');
  };

  const handleCreateCustom = (e) => {
    e.preventDefault();
    if (!customTitle.trim()) {
      setCustomError('Please enter a title for your custom resume.');
      return;
    }
    setCustomError('');
    onCreateResume({
      title: customTitle.trim(),
      templateId: 'custom',
      mode: 'custom',
      customConfig: {
        customStyle,
        visibleSections,
        customSections,
      },
    });
  };

                    return (
                    <div className="space-y-6">
                      <SectionHeroBanner
                        badge="New Document"
                        icon={FilePlus2}
                        title="Create a"
                        highlight="New Resume"
                        description="Build your own custom resume, start from a clean blank slate, or pick a curated template below."
                      />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        {/* Custom Resume Builder Card */}
                        <form
                          onSubmit={handleCreateCustom}
                          className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border-2 border-[#268BFF]/30 dark:border-[#38C8FF]/30 shadow-[0_12px_32px_-16px_rgba(38,139,255,0.22)] p-6 space-y-4"
                        >
                          <div
                            aria-hidden="true"
                            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                          />

                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white flex items-center justify-center shrink-0 shadow-sm">
                                <SlidersHorizontal className="w-5 h-5" />
                              </span>
                              <div>
                                <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                                  Create Custom Resume
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-300">
                                  Customize layout, colors, typography, and your own sections.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <input
                              type="text"
                              value={customTitle}
                              onChange={(e) => {
                                setCustomTitle(e.target.value);
                                if (customError) setCustomError('');
                              }}
                              placeholder="Custom resume title (e.g. Full-Stack Portfolio Resume)"
                              aria-label="Custom resume title"
                              className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            {customError && <p className="text-xs text-rose-600 mt-1.5">{customError}</p>}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                                Header Style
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
                                    className={`px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                                      customStyle.headerStyle === opt.id
                                        ? 'bg-[#268BFF] text-white border-transparent'
                                        : 'bg-slate-50 dark:bg-[#081038] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15'
                                    }`}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label
                                htmlFor="create-view-font-select"
                                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5"
                              >
                                Font Family
                              </label>
                              <select
                                id="create-view-font-select"
                                value={customStyle.fontFamily || 'inter'}
                                onChange={(e) => {
                                  const nextFont = e.target.value;
                                  setCustomStyle((prev) => ({
                                    ...prev,
                                    fontFamily: nextFont,
                                    isCursive: isCursiveFontId(nextFont),
                                  }));
                                }}
                                className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] cursor-pointer"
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
                                    ? 'bg-[#080D2B] dark:bg-[#268BFF] text-white border-transparent'
                                    : 'bg-slate-50 dark:bg-[#081038] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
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
                                    ? 'bg-[#743BFF] text-white border-transparent'
                                    : 'bg-slate-50 dark:bg-[#081038] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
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
                                    ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white border-transparent'
                                    : 'bg-slate-50 dark:bg-[#081038] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-white/15'
                                }`}
                              >
                                Cursive
                              </button>
                            </div>
                          </div>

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
                                      ? 'border-[#080D2B] dark:border-white scale-110'
                                      : 'border-white dark:border-white/20'
                                  }`}
                                  style={{ backgroundColor: preset.color }}
                                />
                              ))}
                              <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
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
                                      ? 'border-[#268BFF] ring-2 ring-[#268BFF]/35 scale-110'
                                      : 'border-slate-300 dark:border-white/25'
                                  }`}
                                  style={{ backgroundColor: preset.color }}
                                />
                              ))}
                              <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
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

                          <div className="space-y-2">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                              Sections &amp; Custom Blocks
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {CUSTOM_CREATE_SECTIONS.map((sec) => {
                                const on = visibleSections[sec.key];
                                return (
                                  <button
                                    key={sec.key}
                                    type="button"
                                    onClick={() =>
                                      setVisibleSections((prev) => ({ ...prev, [sec.key]: !prev[sec.key] }))
                                    }
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                                      on
                                        ? 'bg-[#268BFF]/12 border-[#268BFF]/40 text-[#268BFF] dark:text-[#38D0FF]'
                                        : 'bg-slate-50 dark:bg-[#081038] border-slate-200 dark:border-white/15 text-slate-400 line-through'
                                    }`}
                                  >
                                    {on && <Check className="w-3 h-3" />}
                                    {sec.label}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="flex gap-2 pt-1">
                              <input
                                type="text"
                                value={newCustomSec}
                                onChange={(e) => setNewCustomSec(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleAddCustomSection();
                                  }
                                }}
                                placeholder="Add custom section (e.g. Languages, Awards)"
                                className="flex-1 px-3 py-2 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF]"
                              />
                              <button
                                type="button"
                                onClick={() => handleAddCustomSection()}
                                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-white/10 text-[#080D2B] dark:text-white hover:bg-slate-200 cursor-pointer"
                              >
                                + Add
                              </button>
                            </div>

                            {customSections.length > 0 && (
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
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 cursor-pointer"
                          >
                            <SlidersHorizontal className="w-4 h-4" />
                            Create Custom Resume
                          </button>
                        </form>

                        {/* Blank Resume Card */}
                        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
                          <div className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-xl bg-[#743BFF]/12 text-[#743BFF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                              <FilePlus2 className="w-5 h-5" />
                            </span>
                            <div>
                              <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                                Start a Blank Resume
                              </h3>
                              <p className="text-xs text-slate-500 dark:text-slate-300">
                                Clean layout with only your contact details pre-filled.
                              </p>
                            </div>
                          </div>

                          <form onSubmit={handleStartBlank} className="space-y-3">
                            <input
                              type="text"
                              value={title}
                              onChange={(e) => {
                                setTitle(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder="e.g. Software Developer Resume"
                              aria-label="New resume title"
                              className="w-full px-4 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                            />
                            <button
                              type="submit"
                              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#080D2B] dark:bg-gradient-to-r dark:from-[#743BFF] dark:to-[#268BFF] hover:brightness-110 cursor-pointer"
                            >
                              <FilePlus2 className="w-4 h-4" />
                              Create Blank Resume
                            </button>
                          </form>
                          {error && <p className="text-xs text-rose-600">{error}</p>}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                          Or Start from a Pre-Designed Template
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                          {RESUME_TEMPLATES.map((tpl) => (
                            <TemplateCard
                              key={tpl.id}
                              template={tpl}
                              compact
                              onPreview={onPreviewTemplate}
                              onUse={(selected) =>
                                onCreateResume({
                                  title: `${selected.name} Resume`,
                                  templateId: selected.id,
                                  mode: 'template',
                                })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    );
}
