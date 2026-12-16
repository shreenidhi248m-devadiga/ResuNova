import { LayoutTemplate, PenLine, FileDown } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Choose Your Template',
    description: 'Pick a design that matches your career goals.',
    icon: LayoutTemplate,
  },
  {
    number: '02',
    title: 'Add Your Details',
    description:
      'Enter your education, skills, projects, experience, and achievements.',
    icon: PenLine,
  },
  {
    number: '03',
    title: 'Download Your Resume',
    description:
      'Preview, customize, and export your finished resume as a PDF.',
    icon: FileDown,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#268BFF] mb-3">
            How It Works
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080D2B]">
            From Blank Page to Polished Resume in Three Steps
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            A calm, guided workflow designed to help you focus on your story instead of fighting document margins.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16.5%] right-[16.5%] h-0.5 bg-gradient-to-r from-[#7C3BFF]/35 via-[#268BFF]/40 to-[#38C8FF]/40"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(8,13,43,0.08)] hover:shadow-[0_20px_40px_-15px_rgba(38,139,255,0.14)] hover:border-[#268BFF]/35 transition-all duration-300"
              >
                {/* Step Indicator Circle */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#060B28] to-[#0E1B5C] text-white flex items-center justify-center shadow-lg mb-6 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-[#5CE1FF]" strokeWidth={1.9} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] text-white text-xs font-bold flex items-center justify-center shadow-md ring-4 ring-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#080D2B] mb-2">
                  Step {Number(step.number)} — {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
