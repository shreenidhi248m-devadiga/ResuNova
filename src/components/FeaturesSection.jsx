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
    accent: 'text-[#268BFF] bg-[#268BFF]/10',
  },
  {
    title: 'Professional Templates',
    description:
      'Select from modern, minimalist, and creative layouts crafted for readability and recruiter clarity.',
    icon: LayoutGrid,
    accent: 'text-[#743BFF] bg-[#743BFF]/10',
  },
  {
    title: 'Live Resume Preview',
    description:
      'See changes instantly as you edit, with automatic typography and clean page spacing.',
    icon: Eye,
    accent: 'text-[#268BFF] bg-[#268BFF]/10',
  },
  {
    title: 'AI Writing Assistant',
    description:
      'Improve summaries and project descriptions with concise, action-oriented wording suggestions.',
    icon: Sparkles,
    accent: 'text-[#743BFF] bg-[#743BFF]/10',
  },
  {
    title: 'Resume Strength Checker',
    description:
      'Receive suggestions for completeness and readability before you send out your application.',
    icon: ShieldCheck,
    accent: 'text-[#268BFF] bg-[#268BFF]/10',
  },
  {
    title: 'Instant PDF Export',
    description:
      'Download a neatly formatted resume ready for job portals, university applications, and hiring managers.',
    icon: Download,
    accent: 'text-[#743BFF] bg-[#743BFF]/10',
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28 bg-gradient-to-b from-white via-[#F6F8FF] to-[#EEF3FF]/75 dark:from-[#050922] dark:via-[#070E33] dark:to-[#050922] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white dark:bg-white/10 border border-indigo-200/80 dark:border-white/15 text-xs font-semibold uppercase tracking-widest text-[#268BFF] dark:text-[#38D0FF] mb-3.5 shadow-2xs">
            Platform Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#060B28] dark:text-white">
            Everything You Need to Build a Better Resume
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
                className="group relative rounded-2xl bg-gradient-to-b from-white to-[#F7F9FF] dark:from-[#0B1442] dark:to-[#080F33] border border-indigo-100/90 dark:border-white/10 p-7 shadow-[0_10px_30px_-14px_rgba(38,139,255,0.16)] dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.6)] hover:shadow-[0_22px_44px_-15px_rgba(38,139,255,0.24)] hover:border-[#268BFF]/45 dark:hover:border-[#38D0FF]/45 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105 ${feature.accent}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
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
