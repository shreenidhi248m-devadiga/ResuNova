import {
  FileText,
  LayoutGrid,
  Eye,
  Sparkles,
  ShieldCheck,
  Download,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'Smart Resume Builder',
    description:
      'Create resumes using guided forms that organize your education, experience, and projects effortlessly.',
    icon: FileText,
    iconBg: 'from-[#268BFF] to-[#38C8FF]',
    cardBg: 'from-white via-[#F5F9FF] to-[#EBF4FF] dark:from-[#0D174A] dark:via-[#0A1342] dark:to-[#081038]',
    topBar: 'from-[#268BFF] to-[#38C8FF]',
  },
  {
    title: 'Professional Templates',
    description:
      'Select from modern, minimalist, and creative layouts crafted for readability and recruiter clarity.',
    icon: LayoutGrid,
    iconBg: 'from-[#7C3BFF] to-[#6366F1]',
    cardBg: 'from-white via-[#F7F4FF] to-[#EFEAFF] dark:from-[#12164E] dark:via-[#0E1344] dark:to-[#0A1038]',
    topBar: 'from-[#7C3BFF] to-[#6366F1]',
  },
  {
    title: 'Live Resume Preview',
    description:
      'See changes instantly as you edit, with automatic typography and clean page spacing.',
    icon: Eye,
    iconBg: 'from-[#0EA5E9] to-[#268BFF]',
    cardBg: 'from-white via-[#F2FAFF] to-[#E6F6FF] dark:from-[#0B1A4C] dark:via-[#091542] dark:to-[#071136]',
    topBar: 'from-[#0EA5E9] to-[#268BFF]',
  },
  {
    title: 'AI Writing Assistant',
    description:
      'Improve summaries and project descriptions with concise, action-oriented wording suggestions.',
    icon: Sparkles,
    iconBg: 'from-[#7C3BFF] via-[#4F6BFF] to-[#38C8FF]',
    cardBg: 'from-white via-[#F5F3FF] to-[#ECF4FF] dark:from-[#10174C] dark:via-[#0C1443] dark:to-[#081038]',
    topBar: 'from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]',
  },
  {
    title: 'Resume Strength Checker',
    description:
      'Receive suggestions for completeness and readability before you send out your application.',
    icon: ShieldCheck,
    iconBg: 'from-[#268BFF] to-[#7C3BFF]',
    cardBg: 'from-white via-[#F3F7FF] to-[#EFEBFF] dark:from-[#0D174A] dark:via-[#0B1441] dark:to-[#091138]',
    topBar: 'from-[#268BFF] to-[#7C3BFF]',
  },
  {
    title: 'Instant PDF Export',
    description:
      'Download a neatly formatted resume ready for job portals, university applications, and hiring managers.',
    icon: Download,
    iconBg: 'from-[#6366F1] to-[#38C8FF]',
    cardBg: 'from-white via-[#F4F8FF] to-[#E8F7FF] dark:from-[#0C184A] dark:via-[#091541] dark:to-[#071136]',
    topBar: 'from-[#6366F1] to-[#38C8FF]',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden py-20 sm:py-28 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(124,59,255,0.16),_transparent_55%),linear-gradient(180deg,_#F0F5FF_0%,_#F5F1FF_55%,_#EAF3FF_100%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(56,200,255,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(124,59,255,0.18),_transparent_55%),linear-gradient(180deg,_#060D2E_0%,_#081038_55%,_#050922_100%)] border-t border-indigo-200/60 dark:border-white/10 transition-colors duration-200"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7C3BFF]/12 via-[#268BFF]/12 to-[#38C8FF]/15 dark:from-[#7C3BFF]/25 dark:via-[#268BFF]/25 dark:to-[#38C8FF]/25 border border-indigo-200/80 dark:border-white/15 text-xs font-semibold uppercase tracking-widest text-[#268BFF] dark:text-[#38D0FF] mb-3.5 shadow-2xs">
            Platform Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#060B28] dark:text-white">
            Everything You Need to Build a{' '}
            <span className="bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] bg-clip-text text-transparent">
              Better Resume
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Thoughtful tools that take the friction out of formatting, writing, and exporting your career story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative rounded-2xl bg-gradient-to-br ${feature.cardBg} border border-indigo-200/80 dark:border-white/12 p-7 shadow-[0_12px_32px_-14px_rgba(38,139,255,0.18)] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_48px_-14px_rgba(38,139,255,0.28)] hover:border-[#268BFF]/55 dark:hover:border-[#38D0FF]/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.topBar} opacity-80 group-hover:opacity-100 transition-opacity`} />

                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.iconBg} text-white flex items-center justify-center mb-5 shadow-md group-hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className="w-5.5 h-5.5" strokeWidth={2} />
                </div>

                <h3 className="font-display text-lg font-bold text-[#060B28] dark:text-white mb-2.5">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
