import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

/**
 * Renders an authentic, neatly proportioned resume document in one of four styles:
 * - modern-professional
 * - minimal-classic
 * - creative-edge
 * - fresh-graduate
 *
 * `thumbnail` renders a simplified, airy card preview so thumbnails never look cramped.
 * `compact` renders a tighter full preview for modals/inline studio.
 */
export function ResumeDocument({
  templateId = 'modern-professional',
  data,
  compact = false,
  thumbnail = false,
}) {
  const safeData = data || {};
  const allExperience = Array.isArray(safeData.experience) ? safeData.experience : [];
  const experience = thumbnail ? allExperience.slice(0, 1) : allExperience;
  const allProjects = Array.isArray(safeData.projects) ? safeData.projects : [];
  const projects = thumbnail ? allProjects.slice(0, 1) : allProjects;
  const allSkills = Array.isArray(safeData.skills) ? safeData.skills : [];
  const skills = thumbnail ? allSkills.slice(0, 4) : allSkills;
  const certifications = Array.isArray(safeData.certifications) ? safeData.certifications : [];
  const certNames = certifications
    .map((c) => (typeof c === 'string' ? c : c?.name))
    .filter(Boolean);
  const education = safeData.education || {};

  // Creative Edge: two-column sidebar layout
  if (templateId === 'creative-edge') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex ${thumbnail
          ? 'text-[8.5px] leading-[1.35]'
          : compact
            ? 'text-[9px] leading-[1.36]'
            : 'text-[11.5px] leading-[1.5]'
          }`}
      >
        <aside
          className={`${thumbnail ? 'w-[36%] p-3' : 'w-[34%] p-3.5 sm:p-4'
            } bg-[#F6F4FF] border-r border-[#743BFF]/15 flex flex-col justify-between shrink-0`}
        >
          <div>
            <div className="w-6 h-1 rounded-full bg-gradient-to-r from-[#7C3BFF] to-[#38C8FF] mb-2" />
            <h3
              className={`font-display font-bold text-[#080D2B] tracking-tight ${thumbnail ? 'text-[11px]' : compact ? 'text-[12.5px]' : 'text-[18px]'
                }`}
            >
              {safeData.fullName}
            </h3>
            <p
              className={`font-semibold text-[#7C3BFF] mt-0.5 ${thumbnail ? 'text-[8.5px]' : compact ? 'text-[9px]' : 'text-[11.5px]'
                }`}
            >
              {safeData.role}
            </p>

            <div className="mt-2.5 space-y-0.5 text-slate-600 text-[0.88em]">
              {safeData.email && <p className="truncate">{safeData.email}</p>}
              {safeData.location && <p className="truncate">{safeData.location}</p>}
            </div>

            {skills.length > 0 && (
              <div className="mt-3.5">
                <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#7C3BFF] mb-1.5">
                  Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-1.5 py-0.5 rounded bg-white border border-[#743BFF]/20 text-[#080D2B] font-medium text-[0.85em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {education.degree && (
            <div className="mt-3 pt-2 border-t border-[#743BFF]/15">
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#7C3BFF] mb-0.5">
                Education
              </h4>
              <p className="font-semibold text-[#080D2B] line-clamp-2">{education.degree}</p>
              <p className="text-slate-500 text-[0.9em] truncate">{education.school}</p>
            </div>
          )}
        </aside>

        <div className={`${thumbnail ? 'p-3 space-y-2.5' : 'p-3.5 sm:p-5 space-y-3'} flex-1 flex flex-col justify-between`}>
          <div className="space-y-2.5">
            {safeData.summary && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1">
                  Profile
                </h4>
                <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1.5">
                  Experience
                </h4>
                <div className="space-y-2">
                  {experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-baseline gap-1.5">
                        <span className="font-semibold text-[#080D2B] truncate">{exp.title}</span>
                        <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                      </div>
                      <p className="text-[#7C3BFF] font-medium text-[0.9em]">{exp.company}</p>
                      <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-3">
                        {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                          <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {projects.length > 0 && (
            <section className="pt-1.5 border-t border-slate-100">
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-0.5">
                Featured Project
              </h4>
              {projects.map((proj, idx) => (
                <div key={idx}>
                  <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                  <p className={`text-slate-600 ${thumbnail ? 'line-clamp-2' : ''}`}>{proj.detail}</p>
                </div>
              ))}
            </section>
          )}

          {!thumbnail && certNames.length > 0 && (
            <section className="pt-1.5 border-t border-slate-100">
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-0.5">
                Certifications
              </h4>
              <p className="text-slate-600">{certNames.join(' • ')}</p>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Minimal Classic: crisp editorial ATS style with refined color & breathing room
  if (templateId === 'minimal-classic') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex flex-col justify-between ${thumbnail
          ? 'text-[8.5px] leading-[1.35]'
          : compact
            ? 'text-[9px] leading-[1.4]'
            : 'text-[11.5px] leading-[1.58]'
          }`}
      >
        <div>
          {/* Top Gradient Signature Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#080D2B] via-[#268BFF] to-[#743BFF] shrink-0" />

          {/* Airy Tinted Editorial Header */}
          <header
            className={`text-center bg-gradient-to-b from-[#F3F6FF] via-[#F8FAFF] to-white border-b border-indigo-100/90 ${thumbnail
              ? 'px-3.5 pt-2.5 pb-2'
              : compact
                ? 'px-4 pt-3.5 pb-3'
                : 'px-7 sm:px-9 pt-6 pb-5'
              }`}
          >
            <h3
              className={`font-display font-extrabold tracking-tight text-[#080D2B] ${thumbnail ? 'text-[12.5px]' : compact ? 'text-[15px]' : 'text-[23px]'
                }`}
            >
              {safeData.fullName}
            </h3>
            {safeData.role && (
              <p className="inline-block font-semibold bg-gradient-to-r from-[#743BFF] to-[#268BFF] bg-clip-text text-transparent mt-0.5">
                {safeData.role}
              </p>
            )}

            {thumbnail ? (
              <p className="text-slate-500 text-[0.86em] mt-1 truncate">
                {[safeData.email, safeData.location].filter(Boolean).join(' • ')}
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.86em] text-slate-600">
                {safeData.email && (
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3 h-3 text-[#268BFF]" />
                    {safeData.email}
                  </span>
                )}
                {safeData.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#743BFF]" />
                    {safeData.phone}
                  </span>
                )}
                {safeData.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#268BFF]" />
                    {safeData.location}
                  </span>
                )}
              </div>
            )}
          </header>

          {/* Spacious Body Content */}
          <div
            className={
              thumbnail
                ? 'px-3.5 pt-2.5 space-y-2.5'
                : compact
                  ? 'px-4 sm:px-5 pt-3.5 space-y-3'
                  : 'px-7 sm:px-9 pt-6 space-y-5'
            }
          >
            {safeData.summary && (
              <section>
                <div className="flex items-center gap-2 border-b border-indigo-100 pb-1 mb-2">
                  <span className="w-1 h-3 rounded-full bg-gradient-to-b from-[#743BFF] to-[#268BFF]" />
                  <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#268BFF]">
                    Summary
                  </h4>
                </div>
                <p className={`text-slate-700 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
              </section>
            )}

            {experience.length > 0 && (
              <section>
                <div className="flex items-center gap-2 border-b border-indigo-100 pb-1 mb-2.5">
                  <span className="w-1 h-3 rounded-full bg-gradient-to-b from-[#743BFF] to-[#268BFF]" />
                  <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#268BFF]">
                    Experience
                  </h4>
                </div>
                <div className={thumbnail ? 'space-y-2' : 'space-y-3.5'}>
                  {experience.map((exp, idx) => (
                    <div
                      key={idx}
                      className={thumbnail ? '' : 'border-l-2 border-[#268BFF]/25 pl-3.5'}
                    >
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="font-semibold text-[#080D2B] truncate">
                          {exp.title}{' '}
                          <span className="text-slate-400 font-normal">·</span>{' '}
                          <span className="font-semibold text-[#743BFF]">{exp.company}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[0.82em] font-medium shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-slate-600 list-disc pl-4">
                        {(thumbnail ? exp.bullets?.slice(0, 2) : exp.bullets)?.map((b, i) => (
                          <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {!thumbnail && projects.length > 0 && (
              <section>
                <div className="flex items-center gap-2 border-b border-indigo-100 pb-1 mb-2.5">
                  <span className="w-1 h-3 rounded-full bg-gradient-to-b from-[#743BFF] to-[#268BFF]" />
                  <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#268BFF]">
                    Projects
                  </h4>
                </div>
                <div className="space-y-2.5">
                  {projects.map((proj, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#F8FAFF] border border-indigo-100/80 px-3.5 py-2.5"
                    >
                      <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                      {proj.detail && (
                        <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Spacious Footer Grid: Education, Skills & Certifications */}
        <div
          className={`${thumbnail
            ? 'px-3.5 pb-3 pt-2 space-y-2'
            : compact
              ? 'px-4 sm:px-5 pb-4 pt-3 mt-3 space-y-2.5'
              : 'px-7 sm:px-9 pb-7 pt-5 mt-5 space-y-4'
            } border-t border-indigo-100/90`}
        >
          {education.degree && (
            <section className={thumbnail ? '' : 'rounded-xl bg-[#F8FAFF] border border-indigo-100/80 px-3.5 py-2.5'}>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#743BFF] mb-1">
                Education
              </h4>
              <div className="flex justify-between items-baseline gap-2">
                <span className="font-semibold text-[#080D2B] truncate">
                  {education.degree}
                  {education.school && (
                    <>
                      , <span className="font-normal text-slate-700">{education.school}</span>
                    </>
                  )}
                </span>
                <span className="text-slate-500 text-[0.85em] font-medium shrink-0">{education.year}</span>
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#268BFF] mb-1.5">
                Core Skills
              </h4>
              {thumbnail ? (
                <p className="text-slate-700 truncate">{skills.join(' • ')}</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-[#EEF4FF] border border-[#268BFF]/20 text-[#080D2B] font-medium text-[0.86em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}

          {!thumbnail && certNames.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#743BFF] mb-1">
                Certifications
              </h4>
              <p className="text-slate-700">{certNames.join(' • ')}</p>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Fresh Graduate: highlights Education and Projects early
  if (templateId === 'fresh-graduate') {
    return (
      <div
        className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex flex-col justify-between ${thumbnail
          ? 'p-3.5 text-[8.5px] leading-[1.35]'
          : compact
            ? 'p-4 sm:p-5 text-[9px] leading-[1.35]'
            : 'p-5 text-[11.5px] leading-[1.5]'
          }`}
      >
        <div>
          <header className="flex justify-between items-start gap-2 pb-2 border-b-2 border-[#268BFF]/30 mb-2.5">
            <div className="min-w-0">
              <h3
                className={`font-display font-bold tracking-tight text-[#080D2B] truncate ${thumbnail ? 'text-[12px]' : compact ? 'text-[14px]' : 'text-[20px]'
                  }`}
              >
                {safeData.fullName}
              </h3>
              <p className="font-semibold text-[#268BFF] truncate">{safeData.role}</p>
            </div>
            <div className="text-right text-[0.84em] text-slate-600 space-y-0.5 shrink-0">
              {safeData.email && <p>{safeData.email}</p>}
              {safeData.location && <p>{safeData.location}</p>}
            </div>
          </header>

          <div className="space-y-2.5">
            {safeData.summary && (
              <p className={`text-slate-600 bg-[#F8FAFC] border-l-2 border-[#268BFF] pl-2 py-1 ${thumbnail ? 'line-clamp-2' : ''}`}>
                {safeData.summary}
              </p>
            )}

            {education.degree && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-0.5">
                  Education
                </h4>
                <div className="flex justify-between items-baseline gap-2">
                  <div className="truncate">
                    <span className="font-semibold text-[#080D2B]">{education.degree}</span>
                    {!thumbnail && <span className="text-slate-600"> — {education.school}</span>}
                  </div>
                  <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                </div>
                {thumbnail && <p className="text-slate-600 truncate">{education.school}</p>}
              </section>
            )}

            {projects.length > 0 && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                  Projects
                </h4>
                <div className="space-y-1.5">
                  {projects.map((proj, idx) => (
                    <div key={idx} className="rounded-md bg-slate-50 border border-slate-100 px-2 py-1.5">
                      <p className="font-semibold text-[#080D2B] truncate">{proj.name}</p>
                      <p className={`text-slate-600 mt-0.5 ${thumbnail ? 'line-clamp-2' : ''}`}>{proj.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          {!thumbnail && experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                Experience &amp; Leadership
              </h4>
              <div className="space-y-1.5">
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-[#080D2B]">
                        {exp.title} • {exp.company}
                      </span>
                      <span className="text-slate-500 text-[0.86em]">{exp.period}</span>
                    </div>
                    <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-4">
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
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                Technical Skills
              </h4>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-1.5 py-0.5 rounded-full bg-[#268BFF]/10 text-[#080D2B] font-medium text-[0.85em]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {!thumbnail && certNames.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-0.5">
                Certifications
              </h4>
              <p className="text-slate-700">{certNames.join(' • ')}</p>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Default: Modern Professional
  return (
    <div
      className={`bg-white text-[#080D2B] w-full h-full overflow-hidden flex flex-col ${thumbnail
        ? 'text-[8.5px] leading-[1.35]'
        : compact
          ? 'text-[9.2px] leading-[1.38]'
          : 'text-[11.5px] leading-[1.5]'
        }`}
    >
      {/* Top Navy Header Band */}
      <header
        className={`bg-[#060B28] text-white relative overflow-hidden shrink-0 ${thumbnail ? 'px-3.5 py-2.5' : 'px-4 sm:px-5 py-3.5'
          }`}
      >
        <div className="absolute right-0 top-0 w-36 h-36 bg-gradient-to-bl from-[#7C3BFF]/35 via-[#268BFF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
        <div className="relative z-10 flex justify-between items-end gap-2">
          <div className="min-w-0">
            <h3
              className={`font-display font-bold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : compact ? 'text-[14.5px]' : 'text-[21px]'
                }`}
            >
              {safeData.fullName}
            </h3>
            <p className="text-[#5CE1FF] font-medium mt-0.5 truncate">{safeData.role}</p>
          </div>
          {!thumbnail && (
            <div className="text-right text-[0.84em] text-slate-300 space-y-0.5 shrink-0">
              {safeData.email && (
                <p className="inline-flex items-center justify-end gap-1">
                  <Mail className="w-2.5 h-2.5 text-[#5CE1FF]" />
                  {safeData.email}
                </p>
              )}
              <p className="flex items-center justify-end gap-2">
                {safeData.phone && (
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-2.5 h-2.5 text-[#5CE1FF]" />
                    {safeData.phone}
                  </span>
                )}
                {safeData.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-[#5CE1FF]" />
                    {safeData.location}
                  </span>
                )}
              </p>
            </div>
          )}
          {thumbnail && safeData.location && (
            <span className="text-[0.82em] text-slate-300 shrink-0">{safeData.location}</span>
          )}
        </div>
      </header>

      <div className={`${thumbnail ? 'p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-3'} flex-1 flex flex-col justify-between`}>
        <div className="space-y-2.5">
          {safeData.summary && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1">
                Professional Summary
              </h4>
              <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1.5">
                Experience
              </h4>
              <div className="space-y-2">
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-2">
                      <span className="font-semibold text-[#080D2B] truncate">{exp.title}</span>
                      <span className="text-slate-500 text-[0.85em] shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-slate-500 font-medium text-[0.9em]">{exp.company}</p>
                    <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-3.5">
                      {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                        <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {!thumbnail && projects.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1">
                Selected Projects
              </h4>
              <div className="space-y-1">
                {projects.map((proj, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                    <span className="text-slate-600">{proj.detail}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className={`grid ${thumbnail ? 'grid-cols-1 gap-2' : 'grid-cols-1 sm:grid-cols-2 gap-3'} pt-2 border-t border-slate-200/80`}>
          {education.degree && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-0.5">
                Education
              </h4>
              <p className="font-semibold text-[#080D2B] truncate">{education.degree}</p>
              <p className="text-slate-600 truncate">{education.school}</p>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                Skills
              </h4>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200/70 text-[#080D2B] font-medium text-[0.84em]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {!thumbnail && certNames.length > 0 && (
          <section className="pt-1.5 border-t border-slate-100">
            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-0.5">
              Certifications
            </h4>
            <p className="text-slate-600">{certNames.join(' • ')}</p>
          </section>
        )}

        {!thumbnail && safeData.links && (
          <div className="pt-1.5 border-t border-slate-100 flex items-center gap-1.5 text-[0.84em] text-slate-500">
            <Globe className="w-3 h-3 text-[#7C3BFF]" />
            <span>{safeData.links}</span>
          </div>
        )}
      </div>
    </div>
  );
}
