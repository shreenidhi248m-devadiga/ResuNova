import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  FilePlus2,
  FileText,
  Files,
  LayoutTemplate,
  Plus,
  ScanSearch,
  Sparkles,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../../data/templates';
import { ResumeDocument } from '../ResumeDocument';
import { calculateProfileProgress, formatRelativeDate } from '../../utils/resumeHelpers';
import { StatCard } from './StatCard';
import { ResumeCard } from './ResumeCard';
import { ActionCard } from './ActionCard';
import { ProfileCompletionCard } from './ProfileCompletionCard';
import { RecentActivityCard } from './RecentActivityCard';

export function DashboardOverview({
  user,
  resumes,
  profile,
  activities,
  searchQuery,
  onClearSearch,
  onOpenCreateModal,
  onNavigateSection,
  onEditResume,
  onPreviewResume,
  onDuplicateResume,
  onRenameResume,
  onToggleCompleteResume,
  onDeleteResume,
  onPreviewTemplate,
  onUseTemplate,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredResumes = normalizedQuery
    ? resumes.filter((r) => {
        const tplName =
          RESUME_TEMPLATES.find((t) => t.id === r.templateId)?.name?.toLowerCase() || '';
        return (
          r.title.toLowerCase().includes(normalizedQuery) ||
          (r.data?.role || '').toLowerCase().includes(normalizedQuery) ||
          tplName.includes(normalizedQuery)
        );
      })
    : resumes;

  const filteredTemplates = normalizedQuery
    ? RESUME_TEMPLATES.filter(
        (t) =>
          t.name.toLowerCase().includes(normalizedQuery) ||
          t.category.toLowerCase().includes(normalizedQuery) ||
          t.description.toLowerCase().includes(normalizedQuery),
      )
    : RESUME_TEMPLATES;

  const completedCount = resumes.filter((r) => r.isCompleted).length;
  const latestResume = resumes[0] || null;
  const lastEditedLabel = latestResume ? formatRelativeDate(latestResume.updatedAt) : 'No edits yet';
  const profileProgress = calculateProfileProgress(profile, latestResume);

  const firstName = (user?.name || 'there').trim().split(/\s+/)[0];

  return (
    <div className="space-y-8">
      {/* Search Filter Banner when active */}
      {normalizedQuery && (
        <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-[#268BFF]/30 px-4 py-3 flex items-center justify-between gap-3 text-xs">
          <p className="text-slate-600 dark:text-slate-300">
            Showing matches for <span className="font-bold text-[#080D2B] dark:text-white">“{searchQuery}”</span> —{' '}
            {filteredResumes.length} resume(s) &amp; {filteredTemplates.length} template(s)
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="font-semibold text-[#268BFF] hover:underline shrink-0"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* 4. Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 shadow-[0_12px_36px_-18px_rgba(8,13,43,0.12)] p-6 sm:p-8">
        {/* Subtle Blue-Violet Ambient Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#268BFF]/10 dark:bg-[#268BFF]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-[#743BFF]/10 dark:bg-[#743BFF]/20 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6F4FF] dark:bg-white/10 border border-[#743BFF]/20 dark:border-white/15 text-[11px] font-semibold text-[#743BFF] dark:text-[#38D0FF]">
              <Sparkles className="w-3.5 h-3.5" />
              ResuNova Career Studio
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#080D2B] dark:text-white leading-tight">
              Welcome back, {firstName}!
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Your next opportunity starts with a resume that represents your potential.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenCreateModal('template')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Create New Resume
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('/dashboard/templates')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#080D2B] dark:text-white bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/15 hover:border-[#268BFF]/50 hover:bg-white dark:hover:bg-white/15 transition-all cursor-pointer"
              >
                Explore Templates
                <ArrowRight className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF]" />
              </button>
            </div>
          </div>

          {/* Subtle Decorative Brand Visual: Floating Mini Resume Preview */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[300px]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#743BFF]/20 via-[#268BFF]/15 to-[#38C8FF]/20 blur-md"
              />
              <div className="relative rounded-2xl bg-white dark:bg-[#080E30] border border-slate-200/90 dark:border-white/15 p-3 shadow-lg">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 dark:border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#743BFF]" />
                    <span className="w-2 h-2 rounded-full bg-[#268BFF]" />
                    <span className="w-2 h-2 rounded-full bg-[#38C8FF]" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">
                    {latestResume ? latestResume.title : 'ResuNova Preview'}
                  </span>
                </div>
                <div className="h-36 rounded-xl overflow-hidden border border-slate-200/70 bg-white">
                  <ResumeDocument
                    templateId={latestResume?.templateId || RESUME_TEMPLATES[0].id}
                    data={latestResume?.data || RESUME_TEMPLATES[0].sample}
                    thumbnail
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Overview Cards */}
      <section aria-label="Workspace Statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Resumes"
          value={resumes.length}
          icon={Files}
          accent="blue"
          hint={resumes.length === 1 ? '1 saved document' : `${resumes.length} saved documents`}
        />
        <StatCard
          label="Completed Resumes"
          value={completedCount}
          icon={CheckCircle2}
          accent="emerald"
          hint={resumes.length > 0 ? `${resumes.length - completedCount} in progress` : 'Mark ready when finalized'}
        />
        <StatCard
          label="Templates Available"
          value={RESUME_TEMPLATES.length}
          icon={LayoutTemplate}
          accent="violet"
          hint="ATS-tested modern styles"
        />
        <StatCard
          label="Last Edited"
          value={lastEditedLabel}
          icon={Clock}
          accent="slate"
          hint={latestResume ? latestResume.title : 'Start your first resume'}
        />
      </section>

      {/* 6. Recent Resumes Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
              Recent Resumes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Continue editing, preview layouts, or manage your saved documents.
            </p>
          </div>
          {resumes.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigateSection('/dashboard/resumes')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline"
            >
              View All ({resumes.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {resumes.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#0B1442] border border-dashed border-slate-300/90 dark:border-white/15 px-6 py-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#743BFF]/12 via-[#268BFF]/12 to-[#38C8FF]/15 border border-[#268BFF]/20 flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-[#268BFF] dark:text-[#38D0FF]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
              Your career story starts here
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-md mx-auto mt-1.5">
              You haven&apos;t saved any resumes yet. Pick an ATS-clean template or start from scratch to build your first resume in minutes.
            </p>
            <button
              type="button"
              onClick={() => onOpenCreateModal('template')}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Create Your First Resume
            </button>
          </div>
        ) : filteredResumes.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/10 p-8 text-center">
            <p className="text-sm font-semibold text-[#080D2B] dark:text-white">
              No saved resumes match “{searchQuery}”
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-2 text-xs font-semibold text-[#268BFF] hover:underline"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredResumes.slice(0, 6).map((resume) => (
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
      </section>

      {/* 7. Quick Actions */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
            Quick Actions
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Jump straight into building, styling, or refining your resume.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <ActionCard
            title="Create a Resume"
            description="Start a new resume from scratch with clean guided sections."
            icon={FilePlus2}
            accent="blue"
            onClick={() => onOpenCreateModal('blank')}
          />
          <ActionCard
            title="Choose a Template"
            description="Browse all four recruiter-ready layouts with live previews."
            icon={LayoutTemplate}
            accent="violet"
            onClick={() => onNavigateSection('/dashboard/templates')}
          />
          <ActionCard
            title="Improve My Resume"
            description="Get local writing and completeness suggestions for your draft."
            icon={Sparkles}
            badge="Built-in"
            accent="indigo"
            onClick={() => onNavigateSection('/dashboard/assistant')}
          />
          <ActionCard
            title="Analyze My Resume"
            description="Check structure, readability, word density, and missing fields."
            icon={ScanSearch}
            badge="Built-in"
            accent="emerald"
            onClick={() => onNavigateSection('/dashboard/analyzer')}
          />
        </div>
      </section>

      {/* 8 & 10. Profile Completion + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-6">
          <ProfileCompletionCard
            progress={profileProgress}
            onContinueEditing={() => onNavigateSection('/dashboard/settings')}
          />
        </div>
        <div className="lg:col-span-6">
          <RecentActivityCard activities={activities} />
        </div>
      </div>

      {/* 9. Templates Recommendation Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
              Find Your Perfect Resume Style
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Preview realistic layouts and launch a new resume in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateSection('/dashboard/templates')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline"
          >
            Full Gallery
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {filteredTemplates.map((tpl) => (
            <article
              key={tpl.id}
              className="group rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 shadow-[0_4px_20px_-10px_rgba(8,13,43,0.08)] hover:border-[#268BFF]/45 transition-all flex flex-col overflow-hidden"
            >
              <div className="relative h-44 bg-gradient-to-br from-[#F4F6FC] to-[#EEF1FF] dark:from-[#070D33] dark:to-[#0A1344] p-3 border-b border-slate-100 dark:border-white/10">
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
                  aria-label={`Preview ${tpl.name} template`}
                  className="w-full h-full rounded-xl overflow-hidden border border-slate-200/80 bg-white shadow-xs cursor-pointer group-hover:scale-[1.015] transition-transform duration-200"
                >
                  <ResumeDocument templateId={tpl.id} data={tpl.sample} thumbnail />
                </div>
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 dark:bg-[#080D2B]/90 text-[#743BFF] dark:text-[#38D0FF] border border-slate-200/80 dark:border-white/15">
                  {tpl.category}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                    {tpl.name}
                  </h3>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => onUseTemplate(tpl)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] hover:brightness-105 transition-all cursor-pointer"
                  >
                    Use Template
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onPreviewTemplate(tpl)}
                    aria-label={`Preview ${tpl.name}`}
                    className="p-2 rounded-xl text-slate-600 dark:text-slate-200 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
