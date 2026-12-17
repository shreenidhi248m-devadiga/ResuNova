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
import {
  calculateProfileProgress,
  formatDisplayName,
  formatRelativeDate,
} from '../../utils/resumeHelpers';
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

  const displayName = formatDisplayName(user?.name, user?.email);
  const firstName = displayName.split(' ')[0];

  const heroPreviewData = latestResume?.data || {
    ...RESUME_TEMPLATES[0].sample,
    fullName: displayName !== 'there' ? displayName : RESUME_TEMPLATES[0].sample.fullName,
    email: user?.email || RESUME_TEMPLATES[0].sample.email,
  };

  return (
    <div className="space-y-7">
      {/* Search Filter Banner when active */}
      {normalizedQuery && (
        <div className="rounded-2xl bg-white dark:bg-[#0B1442] border border-[#268BFF]/35 px-4 py-3 flex items-center justify-between gap-3 text-xs shadow-xs">
          <p className="text-slate-600 dark:text-slate-300">
            Showing matches for{' '}
            <span className="font-bold text-[#080D2B] dark:text-white">“{searchQuery}”</span> —{' '}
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

      {/* 4. Welcome Section — Signature Midnight Navy Studio Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white border border-white/10 shadow-[0_24px_60px_-24px_rgba(8,13,43,0.45)] p-6 sm:p-8 lg:px-9 lg:py-8">
        {/* Precision Architectural Grid & Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,200,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(116,59,255,0.06)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_75%_40%,#000_45%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 rounded-full bg-[#743BFF]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#268BFF]/25 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wide text-cyan-200">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#743BFF] to-[#38C8FF]" />
              ResuNova Career Studio
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-tight text-white leading-tight">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-[#93C5FD] via-[#38C8FF] to-[#A78BFA] bg-clip-text text-transparent">
                {firstName}
              </span>
              !
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-300 max-w-lg leading-relaxed">
              Your next opportunity starts with a resume that represents your potential.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenCreateModal('template')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_12px_28px_-6px_rgba(38,139,255,0.55)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Create New Resume
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('/dashboard/templates')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 border border-white/15 backdrop-blur-md hover:bg-white/15 hover:border-[#38C8FF]/50 transition-all cursor-pointer"
              >
                Explore Templates
                <ArrowRight className="w-4 h-4 text-[#38C8FF]" />
              </button>
            </div>
          </div>

          {/* Subtle Brand Visual: Floating Resume Studio Card */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative w-full max-w-[310px]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#743BFF]/35 via-[#268BFF]/25 to-[#38C8FF]/35 blur-lg"
              />
              <div className="relative rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-xl p-2.5 shadow-2xl">
                <div className="flex items-center justify-between gap-2 px-1.5 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#743BFF]" />
                    <span className="w-2 h-2 rounded-full bg-[#268BFF]" />
                    <span className="w-2 h-2 rounded-full bg-[#38C8FF]" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-300 truncate">
                    {latestResume ? latestResume.title : 'ATS-Ready Preview'}
                  </span>
                </div>
                <div className="h-36 rounded-xl overflow-hidden bg-white shadow-inner">
                  <ResumeDocument
                    templateId={latestResume?.templateId || RESUME_TEMPLATES[0].id}
                    data={heroPreviewData}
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
          hint={
            resumes.length > 0
              ? `${resumes.length - completedCount} in progress`
              : 'Mark ready when finalized'
          }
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
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-[#080D2B] dark:text-white">
              Recent Resumes
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Continue editing, preview layouts, or manage your saved documents.
            </p>
          </div>
          {resumes.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigateSection('/dashboard/resumes')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline shrink-0"
            >
              View All ({resumes.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {resumes.length === 0 ? (
          <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/10 shadow-[0_6px_26px_-14px_rgba(8,13,43,0.1)] px-6 py-9 sm:px-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#268BFF_0.75px,transparent_0.75px)] [background-size:20px_20px] opacity-[0.06] dark:opacity-[0.08]"
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5">
                {/* Crisp Layered Resume Illustration */}
                <div className="relative w-20 h-24 shrink-0">
                  <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-gradient-to-br from-[#743BFF]/20 to-[#268BFF]/25 border border-[#268BFF]/25" />
                  <div className="relative w-full h-full rounded-xl bg-white dark:bg-[#080E30] border border-slate-200 dark:border-white/15 shadow-sm p-2.5 flex flex-col justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-gradient-to-br from-[#743BFF] to-[#268BFF] flex items-center justify-center">
                        <FileText className="w-3 h-3 text-white" />
                      </span>
                      <div className="space-y-1 flex-1">
                        <div className="h-1.5 w-full rounded-full bg-slate-800/80 dark:bg-white/70" />
                        <div className="h-1 w-2/3 rounded-full bg-[#268BFF]/60" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1 w-full rounded-full bg-slate-200 dark:bg-white/15" />
                      <div className="h-1 w-5/6 rounded-full bg-slate-200 dark:bg-white/15" />
                      <div className="h-1 w-4/6 rounded-full bg-slate-200 dark:bg-white/15" />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F6F4FF] dark:bg-white/10 text-[11px] font-semibold text-[#743BFF] dark:text-[#38D0FF] mb-2">
                    <Sparkles className="w-3 h-3" />
                    Ready in minutes
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#080D2B] dark:text-white">
                    Your career story starts here
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-300 max-w-md mt-1 leading-relaxed">
                    Pick an ATS-clean template or start from scratch to build, customize, and export your first resume.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenCreateModal('template')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_10px_24px_-6px_rgba(38,139,255,0.45)] hover:brightness-105 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Create Your First Resume
                </button>
              </div>
            </div>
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
          <h2 className="font-display text-lg font-bold tracking-tight text-[#080D2B] dark:text-white">
            Quick Actions
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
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
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-[#080D2B] dark:text-white">
              Find Your Perfect Resume Style
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Preview realistic layouts and launch a new resume in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateSection('/dashboard/templates')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline shrink-0"
          >
            Full Gallery
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {filteredTemplates.map((tpl) => (
            <article
              key={tpl.id}
              className="group rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] hover:-translate-y-0.5 hover:border-[#268BFF]/50 hover:shadow-[0_18px_36px_-16px_rgba(38,139,255,0.22)] transition-all duration-200 flex flex-col overflow-hidden"
            >
              <div className="relative h-44 bg-gradient-to-br from-[#F2F5FC] to-[#EAEFFF] dark:from-[#070D33] dark:to-[#0A1344] p-3 border-b border-slate-100 dark:border-white/10">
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
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 dark:bg-[#080D2B]/90 text-[#743BFF] dark:text-[#38D0FF] border border-slate-200/80 dark:border-white/15 shadow-xs">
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

                <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100 dark:border-white/10">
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
