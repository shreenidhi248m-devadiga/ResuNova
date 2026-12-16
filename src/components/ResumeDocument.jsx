import React from 'react';

/**
 * Renders an authentic, readable resume document in one of four template styles:
 * - modern-professional
 * - minimal-classic
 * - creative-edge
 * - fresh-graduate
 */
export function ResumeDocument({ templateId = 'modern-professional', data, compact = false }) {
  const safeData = data || {};
  const experience = Array.isArray(safeData.experience) ? safeData.experience : [];
  const projects = Array.isArray(safeData.projects) ? safeData.projects : [];
  const skills = Array.isArray(safeData.skills) ? safeData.skills : [];
  const education = safeData.education || {};

  // Creative Edge: two-column sidebar layout
  if (templateId === 'creative-edge') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex ${
          compact ? 'text-[9.5px] leading-[1.38]' : 'text-[11.5px] leading-[1.5]'
        }`}
      >
        {/* Left Accent Sidebar */}
        <aside className="w-[34%] bg-[#F6F4FF] border-r border-[#743BFF]/15 p-4 flex flex-col justify-between shrink-0">
          <div>
            <div className="w-8 h-1 rounded-full bg-gradient-to-r from-[#268BFF] to-[#743BFF] mb-3" />
            <h3 className={`font-display font-bold text-[#080D2B] tracking-tight ${compact ? 'text-[13px]' : 'text-[18px]'}`}>
              {safeData.fullName}
            </h3>
            <p className={`font-medium text-[#743BFF] mt-0.5 ${compact ? 'text-[9.5px]' : 'text-[11.5px]'}`}>
              {safeData.role}
            </p>

            <div className="mt-4 space-y-1 text-slate-600 break-words">
              {safeData.email && <p>{safeData.email}</p>}
              {safeData.phone && <p>{safeData.phone}</p>}
              {safeData.location && <p>{safeData.location}</p>}
              {safeData.links && <p className="text-[#268BFF]">{safeData.links}</p>}
            </div>

            {skills.length > 0 && (
              <div className="mt-5">
                <h4 className="font-semibold uppercase tracking-wider text-[0.78em] text-[#743BFF] mb-2">
                  Core Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-1.5 py-0.5 rounded bg-white border border-[#743BFF]/20 text-[#080D2B] font-medium text-[0.86em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {education.degree && (
            <div className="mt-5 pt-3 border-t border-[#743BFF]/15">
              <h4 className="font-semibold uppercase tracking-wider text-[0.78em] text-[#743BFF] mb-1">
                Education
              </h4>
              <p className="font-semibold text-[#080D2B]">{education.degree}</p>
              <p className="text-slate-600">{education.school}</p>
              <p className="text-slate-500 text-[0.9em]">{education.year}</p>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-5 space-y-3.5">
          {safeData.summary && (
            <section>
              <h4 className="font-semibold uppercase tracking-wider text-[0.78em] text-[#080D2B] border-b border-slate-200 pb-1 mb-1.5">
                Profile
              </h4>
              <p className="text-slate-600">{safeData.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h4 className="font-semibold uppercase tracking-wider text-[0.78em] text-[#080D2B] border-b border-slate-200 pb-1 mb-2">
                Experience
              </h4>
              <div className="space-y-2.5">
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-2">
                      <span className="font-semibold text-[#080D2B]">{exp.title}</span>
                      <span className="text-slate-500 text-[0.88em] shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-[#743BFF] font-medium text-[0.92em]">{exp.company}</p>
                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-3.5">
                      {exp.bullets?.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h4 className="font-semibold uppercase tracking-wider text-[0.78em] text-[#080D2B] border-b border-slate-200 pb-1 mb-1.5">
                Featured Projects
              </h4>
              <div className="space-y-1.5">
                {projects.map((proj, idx) => (
                  <div key={idx}>
                    <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                    <p className="text-slate-600">{proj.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Minimal Classic: centered or clean single-column editorial serif/sans ATS style
  if (templateId === 'minimal-classic') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden p-5 ${
          compact ? 'text-[9.5px] leading-[1.38]' : 'text-[11.5px] leading-[1.52]'
        }`}
      >
        <header className="text-center border-b border-slate-300 pb-3 mb-3">
          <h3 className={`font-display font-bold tracking-tight text-[#080D2B] ${compact ? 'text-[15px]' : 'text-[21px]'}`}>
            {safeData.fullName}
          </h3>
          <p className="font-medium text-slate-700 mt-0.5">{safeData.role}</p>
          <p className="text-slate-500 text-[0.9em] mt-1">
            {[safeData.email, safeData.phone, safeData.location].filter(Boolean).join(' • ')}
          </p>
        </header>

        <div className="space-y-3">
          {safeData.summary && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1">
                Summary
              </h4>
              <p className="text-slate-700">{safeData.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1.5">
                Professional Experience
              </h4>
              <div className="space-y-2.5">
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-[#080D2B]">
                        {exp.title} — <span className="font-normal text-slate-700">{exp.company}</span>
                      </span>
                      <span className="text-slate-500 text-[0.88em]">{exp.period}</span>
                    </div>
                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                      {exp.bullets?.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {education.degree && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1">
                Education
              </h4>
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-[#080D2B]">
                  {education.degree}, <span className="font-normal text-slate-700">{education.school}</span>
                </span>
                <span className="text-slate-500 text-[0.88em]">{education.year}</span>
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1">
                Skills
              </h4>
              <p className="text-slate-700">{skills.join(' • ')}</p>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Fresh Graduate: highlights Education and Projects early with crisp blue-violet accents
  if (templateId === 'fresh-graduate') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden p-5 ${
          compact ? 'text-[9.5px] leading-[1.38]' : 'text-[11.5px] leading-[1.5]'
        }`}
      >
        <header className="flex flex-wrap justify-between items-start gap-2 pb-3 border-b-2 border-[#268BFF]/30 mb-3">
          <div>
            <h3 className={`font-display font-bold tracking-tight text-[#080D2B] ${compact ? 'text-[14.5px]' : 'text-[20px]'}`}>
              {safeData.fullName}
            </h3>
            <p className="font-semibold text-[#268BFF]">{safeData.role}</p>
          </div>
          <div className="text-right text-[0.88em] text-slate-600 space-y-0.5">
            {safeData.email && <p>{safeData.email}</p>}
            {safeData.location && <p>{safeData.location}</p>}
            {safeData.links && <p className="text-[#743BFF]">{safeData.links}</p>}
          </div>
        </header>

        <div className="space-y-3">
          {safeData.summary && (
            <p className="text-slate-600 bg-[#F8FAFC] border-l-2 border-[#268BFF] pl-2.5 py-1">
              {safeData.summary}
            </p>
          )}

          {education.degree && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.78em] text-[#268BFF] mb-1">
                Education
              </h4>
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-semibold text-[#080D2B]">{education.degree}</span>
                  <span className="text-slate-600"> — {education.school}</span>
                </div>
                <span className="text-slate-500 text-[0.88em]">{education.year}</span>
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.78em] text-[#268BFF] mb-1.5">
                Academic & Personal Projects
              </h4>
              <div className="space-y-2">
                {projects.map((proj, idx) => (
                  <div key={idx} className="rounded-md bg-slate-50/80 border border-slate-100 p-2">
                    <p className="font-semibold text-[#080D2B]">{proj.name}</p>
                    <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.78em] text-[#268BFF] mb-1">
                Experience & Leadership
              </h4>
              <div className="space-y-2">
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-[#080D2B]">
                        {exp.title} • {exp.company}
                      </span>
                      <span className="text-slate-500 text-[0.88em]">{exp.period}</span>
                    </div>
                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                      {exp.bullets?.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.78em] text-[#268BFF] mb-1.5">
                Technical Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-full bg-[#268BFF]/10 text-[#080D2B] font-medium text-[0.88em]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Default: Modern Professional
  return (
    <div
      className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex flex-col ${
        compact ? 'text-[9.5px] leading-[1.38]' : 'text-[11.5px] leading-[1.5]'
      }`}
    >
      {/* Top Navy Header Band */}
      <header className="bg-[#080D2B] text-white px-5 py-4 relative overflow-hidden shrink-0">
        <div className="absolute right-0 top-0 w-36 h-36 bg-gradient-to-bl from-[#743BFF]/35 via-[#268BFF]/20 to-transparent rounded-full blur-xl pointer-events-none" />
        <div className="relative z-10 flex flex-wrap justify-between items-end gap-2">
          <div>
            <h3 className={`font-display font-bold tracking-tight text-white ${compact ? 'text-[15px]' : 'text-[21px]'}`}>
              {safeData.fullName}
            </h3>
            <p className="text-[#7CC4FF] font-medium mt-0.5">{safeData.role}</p>
          </div>
          <div className="text-right text-[0.86em] text-slate-300 space-y-0.5">
            {safeData.email && <p>{safeData.email}</p>}
            <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
          </div>
        </div>
      </header>

      <div className="p-5 space-y-3.5 flex-1">
        {safeData.summary && (
          <section>
            <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#268BFF] mb-1">
              Professional Summary
            </h4>
            <p className="text-slate-600">{safeData.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#268BFF] mb-1.5">
              Experience
            </h4>
            <div className="space-y-2.5">
              {experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="font-semibold text-[#080D2B]">{exp.title}</span>
                    <span className="text-slate-500 text-[0.88em] shrink-0">{exp.period}</span>
                  </div>
                  <p className="text-slate-500 font-medium text-[0.92em]">{exp.company}</p>
                  <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                    {exp.bullets?.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-100">
          {education.degree && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#268BFF] mb-1">
                Education
              </h4>
              <p className="font-semibold text-[#080D2B]">{education.degree}</p>
              <p className="text-slate-600">{education.school}</p>
              <p className="text-slate-500 text-[0.88em]">{education.year}</p>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#268BFF] mb-1.5">
                Skills
              </h4>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded bg-slate-100 text-[#080D2B] font-medium text-[0.86em]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
