import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FilePlus2,
  FileText,
  Info,
  LifeBuoy,
  MessageSquareText,
  Plus,
  Save,
  ScanSearch,
  Send,
  Sparkles,
  Star,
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-4 sm:p-5">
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
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                statusFilter === tab.id
                  ? 'bg-[#268BFF] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-resumes" className="text-xs text-slate-500 dark:text-slate-400">
            Sort:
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

          <button
            type="button"
            onClick={() => onOpenCreateModal('template')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New Resume
          </button>
        </div>
      </div>

      {resumes.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0B1442] border border-dashed border-slate-300 dark:border-white/15 p-12 text-center">
          <FileText className="w-10 h-10 text-[#268BFF] mx-auto mb-3" />
          <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
            Your career story starts here
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 mt-1 max-w-md mx-auto">
            Create your first resume to organize tailored versions for different roles.
          </p>
          <button
            type="button"
            onClick={() => onOpenCreateModal('template')}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
          >
            <Plus className="w-4 h-4" />
            Create Your First Resume
          </button>
        </div>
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
      <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-4">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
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
            className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 overflow-hidden shadow-xs flex flex-col"
          >
            <div className="relative h-64 bg-gradient-to-br from-[#F4F6FC] to-[#EEF1FF] dark:from-[#070D33] dark:to-[#0A1344] p-4 border-b border-slate-100 dark:border-white/10">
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
                className="w-full h-full rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-sm cursor-pointer"
              >
                <ResumeDocument templateId={tpl.id} data={tpl.sample} thumbnail />
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 dark:bg-[#080D2B]/90 text-[#743BFF] dark:text-[#38D0FF] border border-slate-200/80 dark:border-white/15">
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

              <div className="flex items-center gap-2.5">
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

  if (resumes.length === 0) {
    return (
      <div className="rounded-3xl bg-white dark:bg-[#0B1442] border border-dashed border-slate-300 dark:border-white/15 p-10 text-center space-y-3">
        <Sparkles className="w-9 h-9 text-[#743BFF] mx-auto" />
        <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
          AI Resume Assistant (Rule-Based Writing Helper)
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto">
          Create or save a resume first to receive instant section completeness tips and one-click summary improvements.
        </p>
        <button
          type="button"
          onClick={() => onOpenCreateModal('template')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF]"
        >
          <FilePlus2 className="w-4 h-4" />
          Create Resume to Get Started
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#743BFF] dark:text-[#38D0FF]">
            <Sparkles className="w-3.5 h-3.5" />
            Built-in Local Writing Assistant
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
            Inspects your real resume fields locally and suggests concise summary rewrites and missing sections (no external AI API required).
          </p>
        </div>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          aria-label="Select resume to improve"
          className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white"
        >
          {resumes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title}
            </option>
          ))}
        </select>
      </div>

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
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-4">
            <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Suggested Professional Summary
            </h3>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Current Summary
              </p>
              <p className="p-3 rounded-xl bg-slate-50 dark:bg-[#081038] text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeResume.data?.summary?.trim() || 'No summary written yet.'}
              </p>
            </div>

            <div className="space-y-2">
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

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
                Completeness Checklist
              </h3>
              <span className="text-xs font-bold text-[#268BFF]">{progress.score}%</span>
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

  if (resumes.length === 0) {
    return (
      <div className="rounded-3xl bg-white dark:bg-[#0B1442] border border-dashed border-slate-300 dark:border-white/15 p-10 text-center space-y-3">
        <ScanSearch className="w-9 h-9 text-[#268BFF] mx-auto" />
        <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
          Resume Analyzer
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto">
          Save a resume first to inspect structure, readability, action verbs, and ATS keyword coverage.
        </p>
        <button
          type="button"
          onClick={() => onOpenCreateModal('template')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF]"
        >
          Create Your First Resume
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
            Structure &amp; Readability Report
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time diagnostic computed from your selected resume document.
          </p>
        </div>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          aria-label="Select resume to analyze"
          className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#080D2B] dark:text-white"
        >
          {resumes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title}
            </option>
          ))}
        </select>
      </div>

      {activeResume && report && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Overall Readiness Score
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-[#080D2B] dark:text-white">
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
                  <p className="text-sm font-bold text-[#080D2B] dark:text-white">{report.wordCount}</p>
                  <p className="text-[10.5px] text-slate-500">Words</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04]">
                  <p className="text-sm font-bold text-[#080D2B] dark:text-white">{report.bulletCount}</p>
                  <p className="text-[10.5px] text-slate-500">Bullets</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04]">
                  <p className="text-sm font-bold text-[#080D2B] dark:text-white">{report.skillCount}</p>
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

          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-3">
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
      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
            Career Profile &amp; Account Settings
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Information saved here updates your “Complete Your Profile” progress directly.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#268BFF]">
            {progress.percentage}% Complete ({progress.completedCount}/{progress.totalCount})
          </span>
        </div>
      </div>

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
        <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-4">
          <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
            1. Contact Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="text"
              placeholder="Full Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            <input
              type="text"
              placeholder="City, Country"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
              2. Education &amp; Skills
            </h3>
            <input
              type="text"
              placeholder="Degree (e.g. B.S. in Computer Science)"
              value={form.degree}
              onChange={(e) => setForm({ ...form, degree: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            <input
              type="text"
              placeholder="School / University"
              value={form.school}
              onChange={(e) => setForm({ ...form, school: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            <input
              type="text"
              placeholder="Skills (comma-separated, e.g. React, Python, SQL)"
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
              3. Experience, Projects &amp; Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Recent Role Title"
                value={form.expTitle}
                onChange={(e) => setForm({ ...form, expTitle: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
              <input
                type="text"
                placeholder="Company / Organization"
                value={form.expCompany}
                onChange={(e) => setForm({ ...form, expCompany: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Featured Project Name"
                value={form.projectName}
                onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
              <input
                type="text"
                placeholder="Project Short Detail"
                value={form.projectDetail}
                onChange={(e) => setForm({ ...form, projectDetail: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Certification Name"
                value={form.certName}
                onChange={(e) => setForm({ ...form, certName: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
              <input
                type="text"
                placeholder="Issuing Organization"
                value={form.certIssuer}
                onChange={(e) => setForm({ ...form, certIssuer: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Save Career Profile
        </button>
      </form>
    </div>
  );
}

export function FeedbackView({ feedbacks, onSubmitFeedback }) {
  const [category, setCategory] = useState('Feature Request');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim().length < 8) {
      setError('Please enter at least 8 characters of feedback.');
      return;
    }
    setError('');
    onSubmitFeedback({ category, rating, message });
    setMessage('');
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquareText className="w-5 h-5 text-[#268BFF]" />
          <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
            Share Product Feedback
          </h2>
        </div>

        {sent && (
          <div
            role="status"
            className="rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-200"
          >
            Thank you! Your feedback has been saved to your workspace.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="fb-category" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Topic
              </label>
              <select
                id="fb-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
              >
                <option>Feature Request</option>
                <option>Template Design</option>
                <option>Editor Experience</option>
                <option>Bug Report</option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Rating
              </span>
              <div className="flex items-center gap-1.5 pt-1">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    aria-label={`Rate ${num} out of 5`}
                    className={`p-1.5 rounded-lg transition-colors ${
                      num <= rating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'
                    }`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="fb-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Details
            </label>
            <textarea
              id="fb-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what works well or what we should improve..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white"
            />
            {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Submit Feedback
          </button>
        </form>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-6 space-y-3">
        <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
          Your Submitted Notes ({feedbacks.length})
        </h3>
        {feedbacks.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
            No feedback submitted yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {feedbacks.map((item) => (
              <li
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-100 dark:border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#268BFF]">{item.category}</span>
                  <span className="text-slate-400">{formatRelativeDate(item.createdAt)}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">{item.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function HelpSupportView() {
  const faqs = [
    {
      q: 'How do I export my resume as a PDF?',
      a: 'Open any resume in the editor (or click Preview) and select Export PDF. ResuNova formats the print sheet cleanly without dashboard chrome.',
    },
    {
      q: 'Where are my saved resumes stored?',
      a: 'Your resumes, profile fields, and activity history are saved locally per signed-in account in your browser workspace.',
    },
    {
      q: 'Can I switch templates without losing my text?',
      a: 'Yes! Inside the Resume Builder, selecting a different template style updates the visual layout immediately while preserving your entered content.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#268BFF]/10 text-[#268BFF] flex items-center justify-center shrink-0">
            <LifeBuoy className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
              Help &amp; Support Center
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
              Quick answers on editing, templates, and PDF exports.
            </p>
          </div>
        </div>

        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF]"
        >
          Contact Support
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {faqs.map((item) => (
          <div
            key={item.q}
            className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-5 space-y-2"
          >
            <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
              {item.q}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.a}</p>
          </div>
        ))}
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
      <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 p-6">
        <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
          Start a Blank Resume
        </h2>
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
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 cursor-pointer"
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
              className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 overflow-hidden flex flex-col"
            >
              <div className="h-44 bg-gradient-to-br from-[#F4F6FC] to-[#EEF1FF] dark:from-[#070D33] dark:to-[#0A1344] p-3 border-b border-slate-100 dark:border-white/10">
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
                  className="w-full h-full rounded-xl overflow-hidden bg-white border border-slate-200/80 cursor-pointer"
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
