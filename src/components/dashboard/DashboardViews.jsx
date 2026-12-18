import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bug,
  CheckCircle2,
  ChevronDown,
  Download,
  Edit3,
  Eye,
  FilePlus2,
  FileText,
  Files,
  Info,
  LayoutTemplate,
  LifeBuoy,
  MessageSquareText,
  Plus,
  Save,
  ScanSearch,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  UserCheck,
  Wand2,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../../data/templates';
import { ResumeDocument } from '../ResumeDocument';
import {
  analyzeResumeData,
  calculateProfileProgress,
  calculateResumeProgress,
  formatRelativeDate,
} from '../../utils/resumeHelpers';
import { ResumeCard } from './ResumeCard';
import { SectionHeroBanner } from './SectionHeroBanner';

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
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === tab.id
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
  const categories = ['All', ...RESUME_TEMPLATES.map((t) => t.category)];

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
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white shadow-xs'
                : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((tpl) => (
          <article
            key={tpl.id}
            className="group rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] hover:-translate-y-0.5 hover:border-[#268BFF]/50 hover:shadow-[0_18px_36px_-16px_rgba(38,139,255,0.22)] transition-all duration-200 overflow-hidden flex flex-col"
          >
            <div className="relative h-64 bg-gradient-to-br from-[#F2F5FC] to-[#EAEFFF] dark:from-[#070D33] dark:to-[#0A1344] p-4 border-b border-slate-100 dark:border-white/10">
              <div
                onClick={() => onPreviewTemplate(tpl)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPreviewTemplate(tpl);
                  }
                }}
                className="w-full h-full rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-sm cursor-pointer group-hover:scale-[1.015] transition-transform duration-200"
              >
                <ResumeDocument templateId={tpl.id} data={tpl.sample} thumbnail />
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 dark:bg-[#080D2B]/90 text-[#743BFF] dark:text-[#38D0FF] border border-slate-200/80 dark:border-white/15 shadow-xs">
                {tpl.category}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                    {tpl.name}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-400">{tpl.audience}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onUseTemplate(tpl)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] hover:brightness-105 cursor-pointer"
                >
                  Use Template
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onPreviewTemplate(tpl)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 hover:bg-slate-200/80 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function AssistantView({ resumes, onUpdateResume, onOpenCreateModal, onEditResume }) {
  const [selectedId, setSelectedId] = useState(resumes[0]?.id || '');
  const [appliedNotice, setAppliedNotice] = useState('');

  useEffect(() => {
    if (resumes.length > 0 && !resumes.some((r) => r.id === selectedId)) {
      setSelectedId(resumes[0].id);
    }
  }, [resumes, selectedId]);

  const activeResume = resumes.find((r) => r.id === selectedId) || null;
  const progress = activeResume ? calculateResumeProgress(activeResume.data) : null;

  const suggestedSummary = activeResume
    ? `Detail-oriented ${activeResume.data?.role?.trim() || 'professional'} with hands-on experience in ${(activeResume.data?.skills || []).slice(0, 3).join(', ') || 'modern tools and team collaboration'}, focused on delivering reliable, high-impact results.`
    : '';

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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
                <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                  Suggested Professional Summary
                </h3>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Current Summary
                  </p>
                  <p className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-100 dark:border-white/10 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeResume.data?.summary?.trim() || 'No summary written yet.'}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#268BFF]">
                    Tailored Draft
                  </p>
                  <p className="p-3.5 rounded-xl bg-gradient-to-r from-[#743BFF]/[0.06] to-[#268BFF]/[0.08] border border-[#268BFF]/25 text-xs text-[#080D2B] dark:text-slate-100 leading-relaxed">
                    {suggestedSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleApplySummary}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    Apply Summary to Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditResume(activeResume.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 hover:bg-slate-200/70 cursor-pointer"
                  >
                    Open Full Editor
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                    Completeness Checklist
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#268BFF]/10 text-[#268BFF]">
                    {progress.score}%
                  </span>
                </div>
                <ul className="space-y-2">
                  {progress.checks.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] text-xs"
                    >
                      <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                        {item.pass ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                        )}
                        {item.label}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {item.pass ? 'Ready' : `+${item.pts}%`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function AnalyzerView({ resumes, onEditResume, onOpenCreateModal }) {
  const [selectedId, setSelectedId] = useState(resumes[0]?.id || '');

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
        report && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Overall Readiness Score
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold text-[#080D2B] dark:text-white tabular-nums">
                    {report.overallScore}%
                  </span>
                  <span className="text-xs font-semibold text-[#268BFF]">
                    {report.overallScore >= 80 ? 'Strong' : report.overallScore >= 55 ? 'Good' : 'Needs Work'}
                  </span>
                </div>
                <div className="mt-3 h-2.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                    style={{ width: `${report.overallScore}%` }}
                  />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04]">
                    <p className="text-sm font-bold text-[#080D2B] dark:text-white tabular-nums">{report.wordCount}</p>
                    <p className="text-[10.5px] text-slate-500">Words</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04]">
                    <p className="text-sm font-bold text-[#080D2B] dark:text-white tabular-nums">{report.bulletCount}</p>
                    <p className="text-[10.5px] text-slate-500">Bullets</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04]">
                    <p className="text-sm font-bold text-[#080D2B] dark:text-white tabular-nums">{report.skillCount}</p>
                    <p className="text-[10.5px] text-slate-500">Skills</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onEditResume(activeResume.id)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer"
              >
                Fix Issues in Editor
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-5 space-y-3">
              {report.findings.map((finding) => (
                <div
                  key={finding.id}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.04] border border-slate-100 dark:border-white/10"
                >
                  {finding.status === 'pass' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  ) : finding.status === 'warning' ? (
                    <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <Info className="w-4 h-4 text-[#268BFF] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                      {finding.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {finding.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function SettingsProfileView({ profile, latestResume, onUpdateProfile }) {
  const [form, setForm] = useState(() => ({
    fullName: profile.fullName || '',
    email: profile.email || '',
    phone: profile.phone || '',
    location: profile.location || '',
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
  }));
  const [savedMsg, setSavedMsg] = useState('');

  const liveProfilePayload = useMemo(
    () => ({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      location: form.location,
      headline: form.headline,
      education:
        form.degree.trim() || form.school.trim()
          ? [{ degree: form.degree.trim(), school: form.school.trim() }]
          : [],
      skills: form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      projects:
        form.projectName.trim()
          ? [{ name: form.projectName.trim(), detail: form.projectDetail.trim() }]
          : [],
      experience:
        form.expTitle.trim()
          ? [{ title: form.expTitle.trim(), company: form.expCompany.trim() }]
          : [],
      certifications:
        form.certName.trim()
          ? [{ name: form.certName.trim(), issuer: form.certIssuer.trim() }]
          : [],
    }),
    [form],
  );

  const progress = calculateProfileProgress(liveProfilePayload, latestResume);

  const handleSave = (e) => {
    e.preventDefault();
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
            <input
              type="text"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
            />
            <input
              type="text"
              placeholder="City, Country"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
              2. Education &amp; Skills
            </h3>
            <input
              type="text"
              placeholder="Degree (e.g. B.S. in Computer Science)"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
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
  { id: 'Feature Request', label: 'Feature Request', icon: Sparkles },
  { id: 'Template Design', label: 'Template Design', icon: LayoutTemplate },
  { id: 'Editor Experience', label: 'Editor Experience', icon: Edit3 },
  { id: 'Bug Report', label: 'Bug Report', icon: Bug },
];

const FEEDBACK_TAGS = ['Templates', 'Resume Builder', 'PDF Export', 'Dashboard', 'Analyzer'];

const RATING_LABELS = {
  1: 'Needs work',
  2: 'Fair',
  3: 'Good',
  4: 'Great',
  5: 'Excellent!',
};

export function FeedbackView({ feedbacks, onSubmitFeedback, onDeleteFeedback }) {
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
        {/* Left: Refined Feedback Composer */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-5">
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
          />

          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                Share Product Feedback
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Select a topic and rate your experience below.
              </p>
            </div>
          </div>

          {sent && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-400/30 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-200 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Thank you! Your feedback has been saved to your workspace.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Topic Selector Pills */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                Topic
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FEEDBACK_TOPICS.map(({ id, label, icon: Icon }) => {
                  const active = category === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCategory(id)}
                      className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#268BFF] bg-gradient-to-br from-[#743BFF]/10 to-[#268BFF]/12 text-[#080D2B] dark:text-white shadow-xs'
                          : 'border-slate-200/90 dark:border-white/15 bg-slate-50/70 dark:bg-[#081038] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          active ? 'text-[#268BFF] dark:text-[#38D0FF]' : 'text-slate-400'
                        }`}
                      />
                      <span className="text-[11.5px] font-semibold leading-tight">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Star Rating */}
            <div className="rounded-xl bg-slate-50/80 dark:bg-[#081038] border border-slate-200/80 dark:border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Overall Experience
              </span>
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center gap-1"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      onMouseEnter={() => setHoverRating(num)}
                      aria-label={`Rate ${num} out of 5`}
                      className={`p-1 rounded-lg transition-transform hover:scale-110 cursor-pointer ${
                        num <= activeRating
                          ? 'text-amber-400'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    >
                      <Star className="w-5 h-5 fill-current" />
                    </button>
                  ))}
                </div>
                <span className="min-w-[74px] text-right text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF]">
                  {RATING_LABELS[activeRating]}
                </span>
              </div>
            </div>

            {/* Optional Subject */}
            <div>
              <label
                htmlFor="fb-title"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15"
              />
            </div>

            {/* Quick Area Tags */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                Related Area <span className="font-normal text-slate-400">(optional)</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FEEDBACK_TAGS.map((tag) => {
                  const selected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-[11.5px] font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#268BFF] text-white border-[#268BFF]'
                          : 'bg-slate-50 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#268BFF]/50'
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
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Details
                </label>
                <span className="text-[11px] text-slate-400 tabular-nums">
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15"
              />
              {error && <p className="text-xs text-rose-600 mt-1.5 font-medium">{error}</p>}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-slate-400">
                Saved privately in your workspace history
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Feedback
              </button>
            </div>
          </form>
        </div>

        {/* Right: Submitted Notes History */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Your Submitted Notes ({feedbacks.length})
            </h3>
            {feedbacks.length > 0 && (
              <select
                value={historyFilter}
                onChange={(e) => setHistoryFilter(e.target.value)}
                aria-label="Filter submitted feedback"
                className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-[11px] font-semibold text-[#080D2B] dark:text-white"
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
            <div className="rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-dashed border-slate-200 dark:border-white/10 px-5 py-10 text-center space-y-2.5">
              <span className="w-11 h-11 mx-auto rounded-xl bg-gradient-to-br from-[#743BFF]/12 to-[#268BFF]/15 text-[#268BFF] dark:text-[#38D0FF] flex items-center justify-center">
                <MessageSquareText className="w-5 h-5" />
              </span>
              <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                No feedback submitted yet
              </p>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                Your feature suggestions, design notes, and bug reports will be organized here once submitted.
              </p>
            </div>
          ) : filteredFeedbacks.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-8 text-center">
              No notes found for “{historyFilter}”.
            </p>
          ) : (
            <ul className="space-y-3 max-h-[520px] overflow-y-auto pr-0.5">
              {filteredFeedbacks.map((item) => (
                <li
                  key={item.id}
                  className="group p-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-[#268BFF]/10 text-[#268BFF] dark:text-[#38D0FF]">
                      {item.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 text-amber-400 text-[11px] font-bold">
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
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {item.title && (
                    <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                      {item.title}
                    </p>
                  )}

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.message}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {Array.isArray(item.tags) &&
                        item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[10px] font-medium text-slate-500 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    <span className="text-[10.5px] text-slate-400 shrink-0">
                      {formatRelativeDate(item.createdAt)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

const HELP_FAQS = [
  {
    q: 'How do I export my resume as a PDF?',
    a: 'Open any resume in the editor or Preview modal and click Export PDF. ResuNova formats the print sheet cleanly without dashboard chrome.',
    icon: Download,
  },
  {
    q: 'Where are my saved resumes stored?',
    a: 'Your resumes, career profile, and activity logs are saved privately per signed-in account in your browser workspace.',
    icon: ShieldCheck,
  },
  {
    q: 'Can I switch templates without losing my text?',
    a: 'Yes. Selecting a different template style in the Resume Builder updates the layout immediately while keeping all your entered content.',
    icon: LayoutTemplate,
  },
];

export function HelpSupportView() {
  const [openIndex, setOpenIndex] = useState(0);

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
        {/* Left: Clean Collapsible FAQ List */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Common Questions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select a topic below to view details.
            </p>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/10 border border-slate-200/75 dark:border-white/10 rounded-2xl overflow-hidden">
            {HELP_FAQS.map((item, idx) => {
              const Icon = item.icon;
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="bg-white dark:bg-[#0B1442]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF]'
                            : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#080D2B] dark:text-white truncate">
                        {item.q}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#268BFF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pl-[60px] text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Minimalist Support & Legal Card */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Need Direct Help?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Reach our team or review workspace policies.
            </p>
          </div>

          <div className="space-y-2.5">
            <Link
              to="/contact"
              className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#743BFF]/[0.06] to-[#268BFF]/[0.08] border border-[#268BFF]/20 hover:border-[#268BFF]/50 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Send className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                    Message Support
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-300">
                    Questions about templates or exports
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#268BFF] transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/privacy"
              className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/75 dark:border-white/10 hover:border-[#268BFF]/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[#268BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                    Privacy Policy
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    How your resume data is handled
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#268BFF] transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/terms"
              className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/80 dark:bg-white/[0.04] border border-slate-200/75 dark:border-white/10 hover:border-[#268BFF]/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/10 text-[#743BFF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                    Terms of Service
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Content ownership &amp; usage
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#268BFF] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreateResumeView({ onCreateResume, onPreviewTemplate }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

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

  return (
    <div className="space-y-6">
      <SectionHeroBanner
        badge="New Document"
        icon={FilePlus2}
        title="Create a"
        highlight="New Resume"
        description="Start from a blank slate with your own title, or pick a curated template below to launch right into the editor."
      />

      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] p-6">
        <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
          Start a Blank Resume
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
          Enter a title to open the live editor with clean empty sections ready for your own details.
        </p>

        <form onSubmit={handleStartBlank} className="mt-4 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="e.g. Software Developer Resume"
            aria-label="New resume title"
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 cursor-pointer"
          >
            <FilePlus2 className="w-4 h-4" />
            Create Blank Resume
          </button>
        </form>
        {error && <p className="text-xs text-rose-600 mt-2">{error}</p>}
      </div>

      <div className="space-y-3">
        <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
          Or Start from a Pre-Designed Template
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {RESUME_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="group rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] hover:-translate-y-0.5 hover:border-[#268BFF]/50 transition-all duration-200 overflow-hidden flex flex-col"
            >
              <div className="h-44 bg-gradient-to-br from-[#F2F5FC] to-[#EAEFFF] dark:from-[#070D33] dark:to-[#0A1344] p-3 border-b border-slate-100 dark:border-white/10">
                <div
                  onClick={() => onPreviewTemplate(tpl)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onPreviewTemplate(tpl);
                    }
                  }}
                  className="w-full h-full rounded-xl overflow-hidden bg-white border border-slate-200/80 cursor-pointer group-hover:scale-[1.015] transition-transform duration-200"
                >
                  <ResumeDocument templateId={tpl.id} data={tpl.sample} thumbnail />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                    {tpl.name}
                  </h4>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-300 mt-1 line-clamp-2">
                    {tpl.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onCreateResume({
                      title: `${tpl.name} Resume`,
                      templateId: tpl.id,
                      mode: 'template',
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer"
                >
                  Use {tpl.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
