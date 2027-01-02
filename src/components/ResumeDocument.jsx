import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { clampFontScale, resolveCustomFontMeta } from '../utils/resumeHelpers';
import { formatRichTextNode, stripRichText } from '../utils/richText';

/**
 * Renders a resume document tailored cleanly to ISO A4 proportions across
 * Custom Studio and all 12 curated templates.
 *
 * `thumbnail` renders a crisp miniature A4 preview for dashboard/gallery cards.
 * `compact` renders a tighter full preview for modals and inline studio.
 */
function ResumePhoto({
  src,
  alt,
  thumbnail = false,
  compact = false,
  shape = 'circle',
  className = '',
}) {
  if (!src) return null;
  const sizeClass = thumbnail
    ? 'w-7 h-7'
    : compact
        ? 'w-10 h-10'
        : 'w-14 h-14 sm:w-16 sm:h-16';
  const radiusClass = shape === 'rounded' ? 'rounded-xl' : 'rounded-full';

  return (
    <img
      src={src}
      alt={alt || 'Profile photo'}
      className={`${sizeClass} ${radiusClass} object-cover shrink-0 ${className}`}
    />
  );
}

function isDarkHexColor(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (clean.length !== 3 && clean.length !== 6) return false;
  const full =
    clean.length === 3
      ? clean
        .split('')
        .map((c) => c + c)
        .join('')
        .split('')
        .map((c) => c + c)
        .join('')
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

export function ResumeDocument({
  templateId = 'modern-professional',
  data,
  compact = false,
  thumbnail = false,
  interactivePaths = false,
}) {
  const rawSafeData = data || {};
  const plainFullName = stripRichText(rawSafeData.fullName);
  const renderFieldValue = (path, val) => {
    const formatted = formatRichTextNode(val);
    if (!interactivePaths || thumbnail) return formatted;
    return <span data-rn-path={path}>{formatted}</span>;
  };
  const allExperience = (Array.isArray(rawSafeData.experience) ? rawSafeData.experience : []).map(
    (exp, idx) => ({
      ...exp,
      title: renderFieldValue(`experience.${idx}.title`, exp?.title),
      company: renderFieldValue(`experience.${idx}.company`, exp?.company),
      period: renderFieldValue(`experience.${idx}.period`, exp?.period),
      bullets: Array.isArray(exp?.bullets)
        ? exp.bullets.map((b, bIdx) =>
          renderFieldValue(`experience.${idx}.bullets.${bIdx}`, b),
        )
            renderFieldValue(`experience.${idx}.bullets.${ bIdx }`, b),
          )
        : [],
    }),
  );
  const experience = thumbnail ? allExperience.slice(0, 1) : allExperience;
  const experience = thumbnail ? allExperience.slice(0, 2) : allExperience;
  const allProjects = (Array.isArray(rawSafeData.projects) ? rawSafeData.projects : []).map(
    (proj, idx) => ({
      ...proj,
      name: renderFieldValue(`projects.${ idx }.name`, proj?.name),
      detail: renderFieldValue(`projects.${ idx }.detail`, proj?.detail),
    }),
  );
  const projects = thumbnail ? allProjects.slice(0, 1) : allProjects;
  const allSkills = Array.isArray(rawSafeData.skills) ? rawSafeData.skills : [];
  const skills = thumbnail ? allSkills.slice(0, 4) : allSkills;
  const skills = thumbnail ? allSkills.slice(0, 6) : allSkills;
  const certifications = Array.isArray(rawSafeData.certifications) ? rawSafeData.certifications : [];
  const certNames = certifications
    .map((c) => (typeof c === 'string' ? c : c?.name))
    .filter(Boolean);
  const rawEducation = rawSafeData.education || {};
  const education = {
    ...rawEducation,
    degree: renderFieldValue('education.degree', rawEducation.degree),
    school: renderFieldValue('education.school', rawEducation.school),
  };
  const customSections = (
    Array.isArray(rawSafeData.customSections) ? rawSafeData.customSections : []
  ).map((sec, idx) => ({
    ...sec,
    keyId: sec?.id || `${ stripRichText(sec?.title) } - ${ idx }`,
    keyId: sec?.id || `${ stripRichText(sec?.title) } - ${ idx }`,
    title: renderFieldValue(`customSections.${ idx }.title`, sec?.title),
    items: Array.isArray(sec?.items)
      ? sec.items.map((item, iIdx) =>
        renderFieldValue(`customSections.${ idx }.items.${ iIdx }`, item),
      )
          renderFieldValue(`customSections.${ idx }.items.${ iIdx }`, item),
        )
      : [],
  }));
  const safeData = {
    ...rawSafeData,
    fullName: renderFieldValue('fullName', rawSafeData.fullName),
    role: renderFieldValue('role', rawSafeData.role),
    summary: renderFieldValue('summary', rawSafeData.summary),
  };
  const customStyle = rawSafeData.customStyle || {};
  const fontScale = thumbnail ? 1 : clampFontScale(customStyle.fontScale);
  const textAlignStyle =
    !thumbnail && customStyle.textAlign && customStyle.textAlign !== 'left'
      ? { textAlign: customStyle.textAlign }
      : {};
  const scaledRootStyle = !thumbnail
    ? {
      fontSize: `${ Number(((compact ? 9.1 : 11.5) * fontScale).toFixed(2))
} px`,
      ...textAlignStyle,
    }
        fontSize: `${ Number(((compact ? 9.6 : 12.6) * fontScale).toFixed(2)) } px`,
        ...textAlignStyle,
      }
    : undefined;
  const visibleSections = {
    summary: true,
    experience: true,
    projects: true,
    education: true,
    skills: true,
    certifications: true,
    ...(rawSafeData.visibleSections || {}),
  };

  // Custom User-Designed Resume Layout
  if (templateId === 'custom') {
    const accent = customStyle.accentColor || '#268BFF';
    const pageBg = customStyle.backgroundColor || '#FFFFFF';
    const isDarkBg = isDarkHexColor(pageBg);
    const titleColorClass = isDarkBg ? 'text-white' : 'text-[#080D2B]';
    const bodyTextClass = isDarkBg ? 'text-slate-200' : 'text-slate-600';
    const mutedTextClass = isDarkBg ? 'text-slate-300' : 'text-slate-500';
    const dividerClass = isDarkBg ? 'border-white/15' : 'border-slate-200';
    const dividerSubtleClass = isDarkBg ? 'border-white/10' : 'border-slate-100';
    const chipClass = isDarkBg
      ? 'bg-white/10 border-white/15 text-white'
      : 'bg-slate-100 border-slate-200/80 text-[#080D2B]';
    const fontMeta = resolveCustomFontMeta(customStyle.fontFamily);
    const customContainerStyle = {
      backgroundColor: pageBg,
      fontFamily: fontMeta.cssFamily,
      ...(scaledRootStyle || {}),
      ...(fontMeta.fontWeight || customStyle.isBold
        ? { fontWeight: fontMeta.fontWeight || 700 }
        : {}),
      ...(fontMeta.fontStyle || customStyle.isItalic
        ? { fontStyle: fontMeta.fontStyle || 'italic' }
        : {}),
    };
    const headerStyle = customStyle.headerStyle || 'banner';
    const spacingPad =
      customStyle.spacing === 'compact'
        ? 'p-3.5 sm:p-4 space-y-2'
        ? 'p-5 space-y-3'
        : customStyle.spacing === 'spacious'
          ? 'p-5 sm:p-6 space-y-4'
          : 'p-4 sm:p-5 space-y-3';
          ? 'p-6 sm:p-8 space-y-5'
          : 'p-5 sm:p-7 space-y-4';
    const gapSpace =
      customStyle.spacing === 'compact'
        ? 'space-y-2'
        ? 'space-y-3'
        : customStyle.spacing === 'spacious'
          ? 'space-y-3.5'
          : 'space-y-2.5';
          ? 'space-y-5'
          : 'space-y-4';

    const renderCustomBody = () => (
      <div className={`${ thumbnail ? 'p-3.5 space-y-2.5' : spacingPad } flex - 1 flex flex - col justify - between`}>
      <div className={`${ thumbnail ? 'p-3.5 space-y-2.5' : spacingPad } flex - 1 flex flex - col`}>
        <div className={gapSpace}>
          {visibleSections.summary && safeData.summary && (
            <section>
              <h4
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1`}
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1.5`}
                style={{ color: accent }}
              >
                Professional Summary
              </h4>
              <p className={`${ bodyTextClass } ${ thumbnail ? 'line-clamp-3' : '' } `}>{safeData.summary}</p>
              <p className={`${ bodyTextClass } ${ thumbnail ? 'line-clamp-3' : '' } `}>{safeData.summary}</p>
            </section>
          )}

          {visibleSections.experience && experience.length > 0 && (
            <section>
              <h4
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1.5`}
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 2`}
                style={{ color: accent }}
              >
                Experience
              </h4>
              <div className="space-y-2">
              <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-2">
                      <span className={`font - semibold ${ titleColorClass } truncate`}>{exp.title}</span>
                      <span className={`${ mutedTextClass } text - [0.85em] shrink - 0`}>{exp.period}</span>
                    </div>
                    <p className="font-medium text-[0.9em]" style={{ color: accent }}>
                      {exp.company}
                    </p>
                    <ul className={`mt - 0.5 space - y - 0.5 ${ bodyTextClass } list - disc pl - 3.5`}>
                    <ul className={`mt - 1 space - y - 1 ${ bodyTextClass } list - disc pl - 4`}>
                      {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                        <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {!thumbnail && visibleSections.projects && projects.length > 0 && (
            <section>
              <h4
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1`}
                className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1.5`}
                style={{ color: accent }}
              >
                Projects
              </h4>
              <div className="space-y-1">
              <div className="space-y-2">
                {projects.map((proj, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className={`font - semibold ${ titleColorClass } `}>{proj.name}</span>
                    <span className={`font - semibold ${ titleColorClass } `}>{proj.name}</span>
                    <span className={bodyTextClass}>{proj.detail}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {!thumbnail &&
            customSections.map((sec) => (
              <section key={sec.keyId}>
                <h4
                  className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1`}
                  className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${ dividerClass } pb - 0.5 mb - 1.5`}
                  style={{ color: accent }}
                >
                  {sec.title}
                </h4>
                {Array.isArray(sec.items) && sec.items.length > 0 && (
                  <ul className={`space - y - 0.5 ${ bodyTextClass } list - disc pl - 3.5`}>
                  <ul className={`space - y - 1 ${ bodyTextClass } list - disc pl - 4`}>
                    {sec.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </div>

        {(visibleSections.education && education.degree) || (visibleSections.skills && skills.length > 0) ? (
          <div className={`grid ${ thumbnail ? 'grid-cols-1 gap-2' : 'grid-cols-1 sm:grid-cols-2 gap-3' } pt - 2 border - t ${ dividerClass } `}>
            {visibleSections.education && education.degree && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-0.5" style={{ color: accent }}>
                  Education
                </h4>
                <p className={`font - semibold ${ titleColorClass } truncate`}>{education.degree}</p>
                <p className={`${ bodyTextClass } truncate`}>{education.school}</p>
              </section>
            )}
          {(visibleSections.education && education.degree) || (visibleSections.skills && skills.length > 0) ? (
            <div className={`grid ${ thumbnail ? 'grid-cols-1 gap-2' : 'grid-cols-1 sm:grid-cols-2 gap-4' } pt - 3 border - t ${ dividerClass } `}>
              {visibleSections.education && education.degree && (
                <section>
                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1" style={{ color: accent }}>
                    Education
                  </h4>
                  <p className={`font - semibold ${ titleColorClass } truncate`}>{education.degree}</p>
                  <p className={`${ bodyTextClass } truncate`}>{education.school}</p>
                </section>
              )}

            {visibleSections.skills && skills.length > 0 && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1" style={{ color: accent }}>
                  Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px - 1.5 py - 0.5 rounded border font - medium text - [0.84em] ${ chipClass } `}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : null}
              {visibleSections.skills && skills.length > 0 && (
                <section>
                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1.5" style={{ color: accent }}>
                    Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px - 2 py - 0.5 rounded border font - medium text - [0.84em] ${ chipClass } `}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          ) : null}

        {!thumbnail && visibleSections.certifications && certNames.length > 0 && (
          <section className={`pt - 1.5 border - t ${ dividerSubtleClass } `}>
            <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-0.5" style={{ color: accent }}>
              Certifications
            </h4>
            <p className={bodyTextClass}>{certNames.join(' • ')}</p>
          </section>
        )}
          {!thumbnail && visibleSections.certifications && certNames.length > 0 && (
            <section className={`pt - 2 border - t ${ dividerSubtleClass } `}>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1" style={{ color: accent }}>
                Certifications
              </h4>
              <p className={bodyTextClass}>{certNames.join(' • ')}</p>
            </section>
          )}

        {!thumbnail && safeData.links && (
          <div className={`pt - 1.5 border - t ${ dividerSubtleClass } flex items - center gap - 1.5 text - [0.84em] ${ mutedTextClass } `}>
            <Globe className="w-3 h-3" style={{ color: accent }} />
            <span>{safeData.links}</span>
          </div>
        )}
          {!thumbnail && safeData.links && (
            <div className={`pt - 2 border - t ${ dividerSubtleClass } flex items - center gap - 1.5 text - [0.84em] ${ mutedTextClass } `}>
              <Globe className="w-3 h-3" style={{ color: accent }} />
              <span>{safeData.links}</span>
            </div>
          )}
        </div>
      </div>
    );

    if (headerStyle === 'split') {
      return (
        <div
          style={customContainerStyle}
          className={`${ titleColorClass } w - full ${ thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible' } flex ${
  className = {`${titleColorClass} w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${thumbnail ? 'text-[8.5px] leading-[1.35]' : compact ? 'leading-[1.38]' : 'leading-[1.5]'
    } `
}
className = {`${titleColorClass} w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
  }`}
        >
  <aside
    className={`${thumbnail ? 'w-[34%] p-3' : 'w-[32%] p-4 sm:p-5'} text-white flex flex-col justify-between shrink-0`}
    style={{ backgroundColor: '#080D2B', borderRight: `3px solid ${accent} ` }}
    className={`${thumbnail ? 'w-[34%] p-3' : 'w-[32%] p-5 sm:p-6'} text-white flex flex-col gap-5 shrink-0`}
    style={{ backgroundColor: '#080D2B', borderRight: `3px solid ${accent}` }}
  >
    <div>
      <ResumePhoto
        src={safeData.photo}
        alt={plainFullName}
        thumbnail={thumbnail}
        compact={compact}
        shape="rounded"
        className="mb-2.5 ring-2 ring-white/40"
        className="mb-3 ring-2 ring-white/40"
      />
      <h3 className={`font - bold text - white leading - tight ${thumbnail ? 'text-[11px]' : 'text-[1.55em]'} `}>
        <h3 className={`font-bold text-white leading-tight ${thumbnail ? 'text-[11px]' : 'text-[1.55em]'}`}>
          {safeData.fullName || 'Your Name'}
        </h3>
        {safeData.role && (
          <p className="font-medium mt-0.5 text-[0.92em]" style={{ color: accent }}>
            {safeData.role}
          </p>
        )}

        <div className="mt-3 space-y-1 text-slate-300 text-[0.86em]">
          {safeData.email && <p className="truncate">{safeData.email}</p>}
          {safeData.phone && <p>{safeData.phone}</p>}
          {safeData.location && <p className="truncate">{safeData.location}</p>}
        </div>

        {visibleSections.skills && skills.length > 0 && (
          <div className="mt-4">
            <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1.5" style={{ color: accent }}>
              <div className="mt-5">
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-2" style={{ color: accent }}>
                  Skills
                </h4>
                <div className="flex flex-wrap gap-1">
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[0.82em]"
                        className="px-2 py-0.5 rounded bg-white/10 text-white text-[0.82em]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              </div>

              {visibleSections.education && education.degree && (
                <div className="mt-3 pt-2.5 border-t border-white/15">
                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-0.5" style={{ color: accent }}>
                    <div className="pt-3 border-t border-white/15">
                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1" style={{ color: accent }}>
                        Education
                      </h4>
                      <p className="font-semibold text-white line-clamp-2">{education.degree}</p>
                      <p className="text-slate-300 text-[0.88em] truncate">{education.school}</p>
                    </div>
            )}
                  </aside>

                  <div className="flex-1 flex flex-col justify-between overflow-hidden">
                    <div className={`${thumbnail ? 'p-3 space-y-2' : spacingPad} flex - 1 flex flex - col justify - between`}>
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <div className={`${thumbnail ? 'p-3 space-y-2.5' : spacingPad} flex-1 flex flex-col`}>
                          <div className={gapSpace}>
                            {visibleSections.summary && safeData.summary && (
                              <section>
                                <h4 className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${dividerClass} pb - 0.5 mb - 1`} style={{ color: accent }}>
                                  <h4 className={`font-bold uppercase tracking-wider text-[0.75em] border-b ${dividerClass} pb-0.5 mb-1.5`} style={{ color: accent }}>
                                    Profile
                                  </h4>
                                  <p className={bodyTextClass}>{safeData.summary}</p>
                              </section>
                            )}

                            {visibleSections.experience && experience.length > 0 && (
                              <section>
                                <h4 className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${dividerClass} pb - 0.5 mb - 1.5`} style={{ color: accent }}>
                                  <h4 className={`font-bold uppercase tracking-wider text-[0.75em] border-b ${dividerClass} pb-0.5 mb-2`} style={{ color: accent }}>
                                    Experience
                                  </h4>
                                  <div className="space-y-2">
                                    <div className="space-y-3">
                                      {experience.map((exp, idx) => (
                                        <div key={idx}>
                                          <div className="flex justify-between items-baseline gap-1.5">
                                            <span className={`font - semibold ${titleColorClass} truncate`}>{exp.title}</span>
                                            <span className={`${mutedTextClass} text - [0.84em] shrink - 0`}>{exp.period}</span>
                                            <span className={`font-semibold ${titleColorClass} truncate`}>{exp.title}</span>
                                            <span className={`${mutedTextClass} text-[0.84em] shrink-0`}>{exp.period}</span>
                                          </div>
                                          <p className="font-medium text-[0.9em]" style={{ color: accent }}>{exp.company}</p>
                                          <ul className={`mt - 0.5 space - y - 0.5 ${bodyTextClass} list - disc pl - 3.5`}>
                                            <ul className={`mt-1 space-y-1 ${bodyTextClass} list-disc pl-4`}>
                                              {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                <li key={i}>{b}</li>
                                              ))}
                                            </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </section>
                )}

                                  {!thumbnail && visibleSections.projects && projects.length > 0 && (
                                    <section>
                                      <h4 className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${dividerClass} pb - 0.5 mb - 1`} style={{ color: accent }}>
                                        <h4 className={`font-bold uppercase tracking-wider text-[0.75em] border-b ${dividerClass} pb-0.5 mb-1.5`} style={{ color: accent }}>
                                          Projects
                                        </h4>
                                        <div className="space-y-1">
                                          <div className="space-y-1.5">
                                            {projects.map((proj, idx) => (
                                              <div key={idx}>
                                                <span className={`font - semibold ${titleColorClass} `}>{proj.name}</span>
                                                <span className={`font-semibold ${titleColorClass}`}>{proj.name}</span>
                                                <p className={bodyTextClass}>{proj.detail}</p>
                                              </div>
                                            ))}
                                          </div>
                                        </section>
                )}

                                        {!thumbnail &&
                                          customSections.map((sec) => (
                                            <section key={sec.keyId}>
                                              <h4 className={`font - bold uppercase tracking - wider text - [0.75em] border - b ${dividerClass} pb - 0.5 mb - 1`} style={{ color: accent }}>
                                                <h4 className={`font-bold uppercase tracking-wider text-[0.75em] border-b ${dividerClass} pb-0.5 mb-1.5`} style={{ color: accent }}>
                                                  {sec.title}
                                                </h4>
                                                {Array.isArray(sec.items) && sec.items.length > 0 && (
                                                  <ul className={`space - y - 0.5 ${bodyTextClass} list - disc pl - 3.5`}>
                                                    <ul className={`space-y-1 ${bodyTextClass} list-disc pl-4`}>
                                                      {sec.items.map((item, idx) => (
                                                        <li key={idx}>{item}</li>
                                                      ))}
                                                    </ul>
                      )}
                                                  </section>
                                                ))}

                                                {!thumbnail && visibleSections.certifications && certNames.length > 0 && (
                                                  <section className={`pt-2 border-t ${dividerSubtleClass}`}>
                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-1" style={{ color: accent }}>
                                                      Certifications
                                                    </h4>
                                                    <p className={bodyTextClass}>{certNames.join(' • ')}</p>
                                                  </section>
                                                )}
                                              </div>

                                              {!thumbnail && visibleSections.certifications && certNames.length > 0 && (
                                                <section className={`pt - 1.5 border - t ${dividerSubtleClass} `}>
                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] mb-0.5" style={{ color: accent }}>
                                                    Certifications
                                                  </h4>
                                                  <p className={bodyTextClass}>{certNames.join(' • ')}</p>
                                                </section>
                                              )}
                                            </div>
          </div>
                                    </div>
                                  );
    }

                                  return (
                                  <div
                                    style={customContainerStyle}
                                    className={`${titleColorClass} w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col ${className = {`${titleColorClass} w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${thumbnail ? 'text-[8.5px] leading-[1.35]' : compact ? 'leading-[1.38]' : 'leading-[1.5]'
                                        } `
                                      }
        className={`${titleColorClass} w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
          thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                    }`}
      >
        { headerStyle === 'clean' ? (
        <header
          className={`${thumbnail ? 'px-3.5 py-2.5' : 'px-4 sm:px-5 py-3.5'} border-b-2 shrink-0`}
                                      style={{ backgroundColor: pageBg, borderColor: accent }}
                                    >
                                      <div className="flex justify-between items-center gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                          <ResumePhoto
                                            src={safeData.photo}
                                            alt={plainFullName}
                                            thumbnail={thumbnail}
                                            compact={compact}
                                            shape="rounded"
                                            className={isDarkBg ? 'ring-1 ring-white/25' : 'ring-1 ring-slate-200'}
                                          />
                                          <div className="min-w-0">
                                            <h3 className={`font-bold tracking-tight ${titleColorClass} truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'} `}>
                                              {safeData.fullName || 'Your Name'}
                                            </h3>
                                            {safeData.role && (
                                              <p className="font-semibold mt-0.5 truncate" style={{ color: accent }}>
                                                {safeData.role}
                                              </p>
                                            )}
                                            {headerStyle === 'clean' ? (
                                              <header
                                                className={`${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-7 py-5'} border-b-2 shrink-0`}
                                                style={{ backgroundColor: pageBg, borderColor: accent }}
                                              >
                                                <div className="flex justify-between items-center gap-3">
                                                  <div className="flex items-center gap-3 min-w-0">
                                                    <ResumePhoto
                                                      src={safeData.photo}
                                                      alt={plainFullName}
                                                      thumbnail={thumbnail}
                                                      compact={compact}
                                                      shape="rounded"
                                                      className={isDarkBg ? 'ring-1 ring-white/25' : 'ring-1 ring-slate-200'}
                                                    />
                                                    <div className="min-w-0">
                                                      <h3 className={`font-bold tracking-tight ${titleColorClass} truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'}`}>
                                                        {safeData.fullName || 'Your Name'}
                                                      </h3>
                                                      {safeData.role && (
                                                        <p className="font-semibold mt-0.5 truncate" style={{ color: accent }}>
                                                          {safeData.role}
                                                        </p>
                                                      )}
                                                    </div>
                                                  </div>
                                                  {!thumbnail && (
                                                    <div className={`text-right text-[0.84em] ${bodyTextClass} space-y-0.5 shrink-0`}>
                                                      {safeData.email && <p>{safeData.email}</p>}
                                                      {(safeData.phone || safeData.location) && (
                                                        <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                      )}
                                                    </div>
                                                  )}
                                                </div>
                                                {!thumbnail && (
                                                  <div className={`text-right text-[0.84em] ${bodyTextClass} space-y-0.5 shrink-0`}>
                                                    {safeData.email && <p>{safeData.email}</p>}
                                                    {(safeData.phone || safeData.location) && (
                                                      <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                    )}
                                                  </header>
                                                ) : (
                                                <header
                                                  className={`text-white relative overflow-hidden shrink-0 ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-7 py-5'}`}
                                                  style={{ backgroundColor: '#060B28', borderBottom: `3px solid ${accent}` }}
                                                >
                                                  <div className="relative z-10 flex justify-between items-center gap-3">
                                                    <div className="flex items-center gap-3 min-w-0">
                                                      <ResumePhoto
                                                        src={safeData.photo}
                                                        alt={plainFullName}
                                                        thumbnail={thumbnail}
                                                        compact={compact}
                                                        className="ring-2 ring-white/50"
                                                      />
                                                      <div className="min-w-0">
                                                        <h3 className={`font-bold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'}`}>
                                                          {safeData.fullName || 'Your Name'}
                                                        </h3>
                                                        {safeData.role && (
                                                          <p className="font-medium mt-0.5 truncate" style={{ color: accent }}>
                                                            {safeData.role}
                                                          </p>
                                                        )}
                                                      </div>
                                                    </div>
            )}
                                                  </div>
                                                </header>
                                                ) : (
                                                <header
                                                  className={`text-white relative overflow-hidden shrink-0 ${thumbnail ? 'px-3.5 py-2.5' : 'px-4 sm:px-5 py-3.5'} `}
                                                  style={{ backgroundColor: '#060B28', borderBottom: `3px solid ${accent} ` }}
                                                >
                                                  <div className="relative z-10 flex justify-between items-center gap-3">
                                                    <div className="flex items-center gap-3 min-w-0">
                                                      <ResumePhoto
                                                        src={safeData.photo}
                                                        alt={plainFullName}
                                                        thumbnail={thumbnail}
                                                        compact={compact}
                                                        className="ring-2 ring-white/50"
                                                      />
                                                      <div className="min-w-0">
                                                        <h3 className={`font-bold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'} `}>
                                                          {safeData.fullName || 'Your Name'}
                                                        </h3>
                                                        {safeData.role && (
                                                          <p className="font-medium mt-0.5 truncate" style={{ color: accent }}>
                                                            {safeData.role}
                                                          </p>
                                                        )}
                                                      </div>
                                                      {!thumbnail && (
                                                        <div className="text-right text-[0.84em] text-slate-300 space-y-0.5 shrink-0">
                                                          {safeData.email && <p>{safeData.email}</p>}
                                                          {(safeData.phone || safeData.location) && (
                                                            <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                          )}
                                                        </div>
                                                      )}
                                                    </div>
                                                    {!thumbnail && (
                                                      <div className="text-right text-[0.84em] text-slate-300 space-y-0.5 shrink-0">
                                                        {safeData.email && <p>{safeData.email}</p>}
                                                        {(safeData.phone || safeData.location) && (
                                                          <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                        )}
                                                      </div>
                                                    )}
                                                  </div>
                                                </header>
                                                )
    }
                                              </header>
                                            )}

                                            {renderCustomBody()}
                                          </div >
                                          {renderCustomBody()}
                                        </div>
                                        );
  }

                                        // Creative Edge: two-column sidebar layout
                                        if (templateId === 'creative-edge') {
    return (
                                        <div
                                          style={scaledRootStyle}
                                          className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${thumbnail
                                            ? 'text-[8.5px] leading-[1.35]'
                                            : compact
                                              ? 'leading-[1.36]'
                                              : 'leading-[1.5]'
                                            } `}
        className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${
                                          thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                        }`}
      >
                                        <aside
                                          className={`${thumbnail ? 'w-[36%] p-3' : 'w-[34%] p-3.5 sm:p-4'
                                            } bg-[#F6F4FF] border - r border - [#743BFF] / 15 flex flex - col justify - between shrink - 0`}
                                          className={`${thumbnail ? 'w-[36%] p-3' : 'w-[34%] p-5 sm:p-6'} bg-[#F6F4FF] border-r border-[#743BFF]/15 flex flex-col gap-5 shrink-0`}
                                        >
                                          <div>
                                            <div className="w-6 h-1 rounded-full bg-gradient-to-r from-[#7C3BFF] to-[#38C8FF] mb-2" />
                                            <div className="w-6 h-1 rounded-full bg-gradient-to-r from-[#7C3BFF] to-[#38C8FF] mb-2.5" />
                                            <ResumePhoto
                                              src={safeData.photo}
                                              alt={plainFullName}
                                              thumbnail={thumbnail}
                                              compact={compact}
                                              shape="rounded"
                                              className="mb-2.5 ring-2 ring-[#743BFF]/25 shadow-xs"
                                              className="mb-3 ring-2 ring-[#743BFF]/25 shadow-xs"
                                            />
                                            <h3
                                              className={`font - display font - bold text - [#080D2B] tracking - tight ${thumbnail ? 'text-[11px]' : 'text-[1.56em]'
                                                } `}
                                            >
                                              <h3 className={`font-display font-bold text-[#080D2B] tracking-tight ${thumbnail ? 'text-[11px]' : 'text-[1.56em]'}`}>
                                                {safeData.fullName}
                                              </h3>
                                              <p
                                                className={`font - semibold text - [#7C3BFF] mt - 0.5 ${thumbnail ? 'text-[8.5px]' : 'text-[1em]'
                                                  } `}
                                              >
                                                <p className={`font-semibold text-[#7C3BFF] mt-0.5 ${thumbnail ? 'text-[8.5px]' : 'text-[1em]'}`}>
                                                  {safeData.role}
                                                </p>

                                                <div className="mt-2.5 space-y-0.5 text-slate-600 text-[0.88em]">
                                                  <div className="mt-3 space-y-1 text-slate-600 text-[0.88em]">
                                                    {safeData.email && <p className="truncate">{safeData.email}</p>}
                                                    {!thumbnail && safeData.phone && <p className="truncate">{safeData.phone}</p>}
                                                    {safeData.location && <p className="truncate">{safeData.location}</p>}
                                                  </div>

                                                  {skills.length > 0 && (
                                                    <div className="mt-3.5">
                                                      <div className="mt-4">
                                                        <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#7C3BFF] mb-1.5">
                                                          Skills
                                                        </h4>
                                                        <div className="flex flex-wrap gap-1">
                                                          <div className="flex flex-wrap gap-1.5">
                                                            {skills.map((skill) => (
                                                              <span
                                                                key={skill}
                                                                className="px-1.5 py-0.5 rounded bg-white border border-[#743BFF]/20 text-[#080D2B] font-medium text-[0.85em]"
                                                                className="px-2 py-0.5 rounded bg-white border border-[#743BFF]/20 text-[#080D2B] font-medium text-[0.85em]"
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
                                                            <div className="pt-3 border-t border-[#743BFF]/15">
                                                              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#7C3BFF] mb-1">
                                                                Education
                                                              </h4>
                                                              <p className="font-semibold text-[#080D2B] line-clamp-2">{education.degree}</p>
                                                              <p className="text-slate-500 text-[0.9em] truncate">{education.school}</p>
                                                            </div>
          )}
                                                          </aside>

                                                          <div className={`${thumbnail ? 'p-3 space-y-2.5' : 'p-3.5 sm:p-5 space-y-3'} flex - 1 flex flex - col justify - between`}>
                                                            <div className="space-y-2.5">
                                                              {safeData.summary && (
                                                                <section>
                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1">
                                                                    Profile
                                                                  </h4>
                                                                  <p className={`text - slate - 600 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                </section>
                                                              )}
                                                              <div className={`${thumbnail ? 'p-3 space-y-2.5' : 'p-5 sm:p-7 space-y-4'} flex-1 flex flex-col`}>
                                                                {safeData.summary && (
                                                                  <section>
                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-1.5">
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
          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] border-b border-slate-200 pb-0.5 mb-2">
                Experience
              </h4>
              <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-1.5">
                      <span className="font-semibold text-[#080D2B] truncate">{exp.title}</span>
                      <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
                    <p className="text-[#7C3BFF] font-medium text-[0.9em]">{exp.company}</p>
                    <ul className="mt-1 space-y-1 text-slate-600 list-disc pl-3.5">
                      {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                        <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                                                                  </div>
            </section>
          )}

                                                              {projects.length > 0 && (
                                                                <section className="pt-1.5 border-t border-slate-100">
                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-0.5">
                                                                    <section className="pt-2 border-t border-slate-100">
                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-1">
                                                                        Featured Project
                                                                      </h4>
                                                                      {projects.map((proj, idx) => (
                                                                        <div key={idx}>
                                                                          <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                                                                          <p className={`text - slate - 600 ${thumbnail ? 'line-clamp-2' : ''} `}>{proj.detail}</p>
                                                                          <p className={`text-slate-600 ${thumbnail ? 'line-clamp-2' : ''}`}>{proj.detail}</p>
                                                                        </div>
                                                                      ))}
                                                                    </section>
          )}

                                                                    {!thumbnail && certNames.length > 0 && (
                                                                      <section className="pt-1.5 border-t border-slate-100">
                                                                        <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-0.5">
                                                                          <section className="pt-2 border-t border-slate-100">
                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.76em] text-[#080D2B] mb-1">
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
                                                                      style={scaledRootStyle}
                                                                      className={`bg - white text - [#080D2B] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col justify - between ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                          ? 'text-[8.5px] leading-[1.35]'
                                                                          : compact
                                                                            ? 'leading-[1.4]'
                                                                            : 'leading-[1.58]'
                                                                          } `
                                                                        }
        className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
                                                                      thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.6]'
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
                                                                          } `}
                                                                        className={`text-center bg-gradient-to-b from-[#F3F6FF] via-[#F8FAFF] to-white border-b border-indigo-100/90 ${thumbnail ? 'px-3.5 pt-2.5 pb-2' : compact ? 'px-4 pt-3.5 pb-3' : 'px-7 sm:px-9 pt-6 pb-5'
                                                                          }`}
                                                                      >
                                                                        <ResumePhoto
                                                                          src={safeData.photo}
                                                                          alt={plainFullName}
                                                                          thumbnail={thumbnail}
                                                                          compact={compact}
                                                                          className="mx-auto mb-2 ring-2 ring-[#268BFF]/25 shadow-xs"
                                                                        />
                                                                        <h3
                                                                          className={`font-display font-extrabold tracking-tight text-[#080D2B] ${thumbnail ? 'text-[12.5px]' : 'text-[1.98em]'
                                                                            } `}
                                                                        >
                                                                          <h3 className={`font-display font-extrabold tracking-tight text-[#080D2B] ${thumbnail ? 'text-[12.5px]' : 'text-[1.98em]'}`}>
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
                                                                              ? 'p-3.5 space-y-2.5'
                                                                              : compact
                                                                                ? 'px-4 sm:px-5 pt-3.5 space-y-3'
                                                                                : 'px-7 sm:px-9 pt-6 space-y-5'
                                                                                  ? 'p-4 sm:p-5 space-y-3.5'
                                                                                  : 'px-7 sm:px-9 py-6 space-y-5'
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
                                                                            <p className={`text-slate-700 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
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
                                                                              <div className={thumbnail ? 'space-y-2' : 'space-y-4'}>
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
                                                                                  {proj.detail && <p className="text-slate-600 mt-0.5">{proj.detail}</p>}
                                                                                </div>
                                                                              ))}
                                                                            </div>
                                                                          </section>
                                                                        )}

                                                                        {education.degree && (
                                                                          <section className={thumbnail ? 'pt-2 border-t border-indigo-100/80' : 'rounded-xl bg-[#F8FAFF] border border-indigo-100/80 px-3.5 py-2.5'}>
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
  // Fresh Graduate: highlights Education and Projects early
                                                                            if (templateId === 'fresh-graduate') {
    return (
                                                                            <div
                                                                              style={scaledRootStyle}
                                                                              className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${thumbnail ? 'p-3.5 text-[8.8px] leading-[1.38] space-y-2.5' : compact ? 'p-5 space-y-3' : 'p-6 sm:p-8 space-y-4 leading-[1.56]'
                                                                                }`}
                                                                            >
                                                                              <header className="flex justify-between items-center gap-2 pb-2.5 border-b-2 border-[#268BFF]/30">
                                                                                <div className="flex items-center gap-2.5 min-w-0">
                                                                                  <ResumePhoto
                                                                                    src={safeData.photo}
                                                                                    alt={plainFullName}
                                                                                    thumbnail={thumbnail}
                                                                                    compact={compact}
                                                                                    shape="rounded"
                                                                                    className="ring-2 ring-[#268BFF]/25"
                                                                                  />
                                                                                  <div className="min-w-0">
                                                                                    <h3 className={`font-display font-bold tracking-tight text-[#080D2B] truncate ${thumbnail ? 'text-[12px]' : 'text-[1.74em]'}`}>
                                                                                      {safeData.fullName}
                                                                                    </h3>
                                                                                    <p className="font-semibold text-[#268BFF] truncate">{safeData.role}</p>
                                                                                  </div>
                                                                                </div>
                                                                              </section>
      )}
                                                                              <div className="text-right text-[0.84em] text-slate-600 space-y-0.5 shrink-0">
                                                                                {safeData.email && <p>{safeData.email}</p>}
                                                                                {safeData.location && <p>{safeData.location}</p>}
                                                                              </div>
                                                                            </header>

                                                                            {skills.length > 0 && (
                                                                              <section>
                                                                                <h4 className="font-bold uppercase tracking-widest text-[0.76em] text-[#268BFF] mb-1.5">
                                                                                  Core Skills
                                                                                </h4>
                                                                                {thumbnail ? (
                                                                                  <p className="text-slate-700 truncate">{skills.join(' • ')}</p>
                                                                                ) : (
                                                                                  {
                                                                                    safeData.summary && (
                                                                                      <p className={`text-slate-600 bg-[#F8FAFC] border-l-2 border-[#268BFF] pl-3 py-1.5 ${thumbnail ? 'line-clamp-2' : ''}`}>
                                                                                        {safeData.summary}
                                                                                      </p>
                                                                                    )
                                                                                  }

        {education.degree && (
                                                                                  <section>
                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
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
                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1.5">
                                                                                      Projects
                                                                                    </h4>
                                                                                    <div className="space-y-2">
                                                                                      {projects.map((proj, idx) => (
                                                                                        <div key={idx} className="rounded-md bg-slate-50 border border-slate-100 px-3 py-2">
                                                                                          <p className="font-semibold text-[#080D2B] truncate">{proj.name}</p>
                                                                                          <p className={`text-slate-600 mt-0.5 ${thumbnail ? 'line-clamp-2' : ''}`}>{proj.detail}</p>
                                                                                        </div>
                                                                                      ))}
                                                                                    </div>
                                                                                  </section>
                                                                                )}

                                                                                {experience.length > 0 && (
                                                                                  <section className="pt-2 border-t border-slate-100">
                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1.5">
                                                                                      Experience &amp; Leadership
                                                                                    </h4>
                                                                                    <div className={thumbnail ? 'space-y-1.5' : 'space-y-2.5'}>
                                                                                      {experience.map((exp, idx) => (
                                                                                        <div key={idx}>
                                                                                          <div className="flex justify-between items-baseline gap-2">
                                                                                            <span className="font-semibold text-[#080D2B] truncate">
                                                                                              {exp.title} • {exp.company}
                                                                                            </span>
                                                                                            <span className="text-slate-500 text-[0.86em] shrink-0">{exp.period}</span>
                                                                                          </div>
                                                                                          <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                            {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                                                              <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                                                                                            ))}
                                                                                          </ul>
                                                                                        </div>
                                                                                      ))}
                                                                                    </div>
                                                                                  </section>
                                                                                )}

                                                                                {skills.length > 0 && (
                                                                                  <section className="pt-2 border-t border-slate-100">
                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1.5">
                                                                                      Technical Skills
                                                                                    </h4>
                                                                                    <div className="flex flex-wrap gap-1.5">
                                                                                      {skills.map((skill) => (
                                                                                        <span
                                                                                          key={skill}
                                                                                          className="px-2.5 py-1 rounded-lg bg-[#EEF4FF] border border-[#268BFF]/20 text-[#080D2B] font-medium text-[0.86em]"
                                                                                          className="px-2 py-0.5 rounded-full bg-[#268BFF]/10 text-[#080D2B] font-medium text-[0.85em]"
                                                                                        >
                                                                                          {skill}
                                                                                        </span>
                                                                                      ))}
                                                                                    </div>
          )}
                                                                                  </section>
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
                                                                        </div >
        {!thumbnail && certNames.length > 0 && (
                                                                        <section className="pt-2 border-t border-slate-100">
                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                                                                            Certifications
                                                                          </h4>
                                                                          <p className="text-slate-700">{certNames.join(' • ')}</p>
                                                                        </section>
                                                                      )}
                                                                    </div>
                                                                    );
  }

                                                                    // Fresh Graduate: highlights Education and Projects early
                                                                    if (templateId === 'fresh-graduate') {
  // Executive Slate: prestigious charcoal-slate header with warm amber accent
  if (templateId === 'executive-slate') {
    return (
                                                                    <div
                                                                      style={scaledRootStyle}
                                                                      className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex-col justify-between ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                        ? 'p-3.5 text-[8.5px] leading-[1.35]'
                                                                        : compact
                                                                          ? 'p-4 sm:p-5 leading-[1.35]'
                                                                          : 'p-5 leading-[1.5]'
                                                                        } `}
        className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
                                                                      thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.58]'
                                                                    }`}
      >
                                                                    <div>
                                                                      <header className="flex justify-between items-center gap-2 pb-2 border-b-2 border-[#268BFF]/30 mb-2.5">
                                                                        <div className="flex items-center gap-2.5 min-w-0">
                                                                          <header className={`bg-[#0F172A] text-white border-b-[3px] border-[#D97706] ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-5'}`}>
                                                                            <div className="flex justify-between items-center gap-3">
                                                                              <div className="flex items-center gap-3 min-w-0">
                                                                                <ResumePhoto
                                                                                  src={safeData.photo}
                                                                                  alt={plainFullName}
                                                                                  thumbnail={thumbnail}
                                                                                  compact={compact}
                                                                                  shape="rounded"
                                                                                  className="ring-2 ring-[#268BFF]/25"
                                                                                  className="ring-2 ring-[#FBBF24]/70"
                                                                                />
                                                                                <div className="min-w-0">
                                                                                  <h3
                                                                                    className={`font-display font-bold tracking-tight text-[#080D2B] truncate ${thumbnail ? 'text-[12px]' : 'text-[1.74em]'
                                                                                      } `}
                                                                                  >
                                                                                    <h3 className={`font-display font-extrabold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'}`}>
                                                                                      {safeData.fullName}
                                                                                    </h3>
                                                                                    <p className="font-semibold text-[#268BFF] truncate">{safeData.role}</p>
                                                                                    <p className="text-[#FBBF24] font-semibold mt-0.5 truncate">{safeData.role}</p>
                                                                                </div>
                                                                              </div>
                                                                              <div className="text-right text-[0.84em] text-slate-600 space-y-0.5 shrink-0">
                                                                                {safeData.email && <p>{safeData.email}</p>}
                                                                                {safeData.location && <p>{safeData.location}</p>}
                                                                              </div>
                                                                          </header>

                                                                          <div className="space-y-2.5">
                                                                            {safeData.summary && (
                                                                              <p className={`text - slate - 600 bg - [#F8FAFC] border - l - 2 border - [#268BFF] pl - 2 py - 1 ${thumbnail ? 'line-clamp-2' : ''} `}>
                                                                                {safeData.summary}
                                                                              </p>
            {!thumbnail ? (
                                                                              <div className="text-right text-[0.84em] text-slate-300 space-y-0.5 shrink-0">
                                                                                {safeData.email && <p>{safeData.email}</p>}
                                                                                <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                                              </div>
                                                                            ) : (
                                                                              safeData.location && <span className="text-[0.82em] text-slate-300 shrink-0">{safeData.location}</span>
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
                                                                                      <p className={`text - slate - 600 mt - 0.5 ${thumbnail ? 'line-clamp-2' : ''} `}>{proj.detail}</p>
                                                                                    </div>
                                                                                  ))}
                                                                                </div>
                                                                              </section>
                                                                            )}
                                                                          </div>
                                                                        </div>
                                                                      </header>

                                                                      <div className="space-y-2 pt-2 border-t border-slate-100">
                                                                        {!thumbnail && experience.length > 0 && (
                                                                          <div className={thumbnail ? 'p-3.5 space-y-2.5' : 'px-6 sm:px-8 py-6 space-y-4'}>
                                                                            {safeData.summary && (
                                                                              <section>
                                                                                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                                                                                  Experience &amp; Leadership
                                                                                  <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-1.5">
                                                                                    Executive Profile
                                                                                  </h4>
                                                                                  <div className="space-y-1.5">
                                                                                    <p className={`text-slate-700 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                  </section>
          )}

                                                                                  {experience.length > 0 && (
                                                                                    <section>
                                                                                      <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-2">
                                                                                        Leadership Experience
                                                                                      </h4>
                                                                                      <div className={thumbnail ? 'space-y-2' : 'space-y-3.5'}>
                                                                                        {experience.map((exp, idx) => (
                                                                                          <div key={idx}>
                                                                                            <div className="flex justify-between items-baseline">
                                                                                              <span className="font-semibold text-[#080D2B]">
                                                                                                {exp.title} • {exp.company}
                                                                                                <div className="flex justify-between items-baseline gap-2">
                                                                                                  <span className="font-bold text-[#0F172A] truncate">
                                                                                                    {exp.title} <span className="text-slate-400 font-normal">|</span> {exp.company}
                                                                                                  </span>
                                                                                                  <span className="text-slate-500 text-[0.86em]">{exp.period}</span>
                                                                                                  <span className="text-slate-500 text-[0.85em] shrink-0">{exp.period}</span>
                                                                                                </div>
                                                                                                <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                  {exp.bullets?.map((b, i) => (
                        <li key={i}>{b}</li>
                    <ul className="mt-1 space-y-1 text-slate-600 list-disc pl-4">
                      {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                        <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                                                                                            </div>
                                                                                          </section>
                                                                                        )}

                                                                                        {skills.length > 0 && (
                                                                                          {!thumbnail && projects.length > 0 && (
                                                                                        <section>
                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                                                                                            Technical Skills
                                                                                            <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-1.5">
                                                                                              Key Initiatives
                                                                                            </h4>
                                                                                            <div className="flex flex-wrap gap-1">
                                                                                              {projects.map((proj, idx) => (
                                                                                                <div key={idx} className="mb-1.5">
                                                                                                  <span className="font-semibold text-[#0F172A]">{proj.name}</span>
                                                                                                  <p className="text-slate-600">{proj.detail}</p>
                                                                                                </div>
                                                                                              ))}
                                                                                            </section>
          )}

                                                                                            <div className="pt-3 border-t border-slate-200 space-y-2.5">
                                                                                              {education.degree && (
                                                                                                <div className="flex justify-between items-baseline gap-2">
                                                                                                  <span className="font-semibold text-[#0F172A] truncate">
                                                                                                    {education.degree} — <span className="font-normal text-slate-600">{education.school}</span>
                                                                                                  </span>
                                                                                                  <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                </div>
                                                                                              )}
                                                                                              {skills.length > 0 && (
                                                                                                <div className="flex flex-wrap gap-1.5">
                                                                                                  {skills.map((skill) => (
                                                                                                    <span
                                                                                                      key={skill}
                                                                                                      className="px-1.5 py-0.5 rounded-full bg-[#268BFF]/10 text-[#080D2B] font-medium text-[0.85em]"
                                                                                                    >
                                                                                                      <span key={skill} className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200/80 text-[#0F172A] font-medium text-[0.84em]">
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
            )}
                                                                                              {!thumbnail && certNames.length > 0 && (
                                                                                                <p className="text-slate-600 text-[0.9em]">
                                                                                                  <strong className="text-[#0F172A]">Certifications:</strong> {certNames.join(' • ')}
                                                                                                </p>
                                                                                              )}
                                                                                            </div>
                                                                                          </div>
                                                                                      </div>
                                                                                      );
  }

                                                                                      // Executive Slate: prestigious charcoal-slate header with warm amber accent
                                                                                      if (templateId === 'executive-slate') {
  // Tech Blueprint: deep indigo header with sky-blue technical pills & project focus
  if (templateId === 'tech-blueprint') {
    return (
                                                                                      <div
                                                                                        style={scaledRootStyle}
                                                                                        className={`bg - white text - [#0F172A] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col justify - between ${className = {`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                                            ? 'text-[8.5px] leading-[1.35]'
                                                                                            : compact
                                                                                              ? 'leading-[1.4]'
                                                                                              : 'leading-[1.55]'
                                                                                            } `
                                                                                          }
        className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
                                                                                        thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                      }`}
      >
                                                                                      <div>
                                                                                        <header className={`bg-[#0F172A] text-white border-b-[3px] border-[#D97706] ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-5'} `}>
                                                                                          <div className="flex justify-between items-center gap-3">
                                                                                            <div className="flex items-center gap-3 min-w-0">
                                                                                              <ResumePhoto
                                                                                                src={safeData.photo}
                                                                                                alt={plainFullName}
                                                                                                thumbnail={thumbnail}
                                                                                                compact={compact}
                                                                                                className="ring-2 ring-[#FBBF24]/70"
                                                                                              />
                                                                                              <div className="min-w-0">
                                                                                                <h3 className={`font-display font-extrabold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'} `}>
                                                                                                  {safeData.fullName}
                                                                                                </h3>
                                                                                                <p className="text-[#FBBF24] font-semibold mt-0.5 truncate">{safeData.role}</p>
                                                                                              </div>
                                                                                              <header className={`bg-gradient-to-r from-[#1E1B4B] via-[#1E293B] to-[#0F172A] text-white ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-5'}`}>
                                                                                                <div className="flex justify-between items-center gap-3">
                                                                                                  <div className="flex items-center gap-3 min-w-0">
                                                                                                    <ResumePhoto
                                                                                                      src={safeData.photo}
                                                                                                      alt={plainFullName}
                                                                                                      thumbnail={thumbnail}
                                                                                                      compact={compact}
                                                                                                      shape="rounded"
                                                                                                      className="ring-2 ring-[#38BDF8]/65"
                                                                                                    />
                                                                                                    <div className="min-w-0">
                                                                                                      <h3 className={`font-display font-extrabold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'}`}>
                                                                                                        {safeData.fullName}
                                                                                                      </h3>
                                                                                                      <p className="text-[#38BDF8] font-semibold mt-0.5 truncate">{safeData.role}</p>
                                                                                                    </div>
                                                                                                    {!thumbnail ? (
                                                                                                      <div className="text-right text-[0.84em] text-slate-300 space-y-0.5 shrink-0">
                                                                                                        {safeData.email && <p>{safeData.email}</p>}
                                                                                                        <p>{[safeData.phone, safeData.location].filter(Boolean).join(' • ')}</p>
                                                                                                      </div>
                                                                                                    ) : (
                                                                                                      safeData.location && <span className="text-[0.82em] text-slate-300 shrink-0">{safeData.location}</span>
                                                                                                    )}
                                                                                                  </div>
                                                                                              </header>

                                                                                              <div className={thumbnail ? 'p-3.5 space-y-2' : 'px-6 sm:px-8 py-5 space-y-4'}>
                                                                                                {safeData.summary && (
                                                                                                  <section>
                                                                                                    <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-1.5">
                                                                                                      Executive Profile
                                                                                                    </h4>
                                                                                                    <p className={`text-slate-700 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                                  </section>
            {!thumbnail && (
                                                                                                  <div className="text-right text-[0.83em] text-slate-300 space-y-0.5 shrink-0">
                                                                                                    {safeData.email && <p>{safeData.email}</p>}
                                                                                                    {safeData.links && <p className="text-[#7DD3FC]">{safeData.links}</p>}
                                                                                                  </div>
                                                                                                )}
                                                                                              </div>
                                                                                            </header>

                                                                                            {experience.length > 0 && (
                                                                                              <section>
                                                                                                <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-2">
                                                                                                  Leadership Experience
                                                                                                </h4>
                                                                                                <div className={thumbnail ? 'space-y-1.5' : 'space-y-3'}>
                                                                                                  {experience.map((exp, idx) => (
                                                                                                    <div key={idx}>
                                                                                                      <div className="flex justify-between items-baseline gap-2">
                                                                                                        <span className="font-bold text-[#0F172A] truncate">
                                                                                                          {exp.title} <span className="text-slate-400 font-normal">|</span> {exp.company}
                                                                                                        </span>
                                                                                                        <span className="text-slate-500 text-[0.85em] shrink-0">{exp.period}</span>
                                                                                                      </div>
                                                                                                      <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                        {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                                                                          <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                                                                                                        ))}
                                                                                                      </ul>
                                                                                                      <div className={thumbnail ? 'p-3.5 space-y-2.5' : 'px-6 sm:px-8 py-6 space-y-4'}>
                                                                                                        {skills.length > 0 && (
                                                                                                          <section>
                                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] mb-1.5">
                                                                                                              Technical Stack
                                                                                                            </h4>
                                                                                                            <div className="flex flex-wrap gap-1.5">
                                                                                                              {skills.map((skill) => (
                                                                                                                <span key={skill} className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200/80 text-[#0F172A] font-semibold text-[0.84em]">
                                                                                                                  {skill}
                                                                                                                </span>
                                                                                                              ))}
                                                                                                            </div>
                                                                                                          </section>
                                                                                                        )}

                                                                                                        {safeData.summary && (
                                                                                                          <section>
                                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-1.5">
                                                                                                              Engineering Focus
                                                                                                            </h4>
                                                                                                            <p className={`text-slate-600 ${thumbnail ? 'line-clamp-2' : ''}`}>{safeData.summary}</p>
                                                                                                          </section>
                                                                                                        )}

                                                                                                        {experience.length > 0 && (
                                                                                                          <section>
                                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-2">
                                                                                                              Experience
                                                                                                            </h4>
                                                                                                            <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                                                                                                              {experience.map((exp, idx) => (
                                                                                                                <div key={idx} className="border-l-2 border-sky-400/50 pl-3">
                                                                                                                  <div className="flex justify-between items-baseline gap-2">
                                                                                                                    <span className="font-bold text-[#0F172A] truncate">{exp.title} · {exp.company}</span>
                                                                                                                    <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                                  </div>
                  ))}
                                                                                                                </div>
              </section>
                                                                                                        )}
                                                                                                        <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-3.5">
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
                                                                                                <h4 className="font-bold uppercase tracking-widest text-[0.75em] text-[#B45309] border-b border-amber-200/80 pb-0.5 mb-1.5">
                                                                                                  Key Initiatives
                                                                                                </h4>
                                                                                                {!thumbnail && projects.length > 0 && (
                                                                                                  <section>
                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-1.5">
                                                                                                      Systems &amp; Projects
                                                                                                    </h4>
                                                                                                    <div className="space-y-2">
                                                                                                      {projects.map((proj, idx) => (
                                                                                                        <div key={idx} className="mb-1">
                                                                                                          <div key={idx} className="rounded-lg bg-slate-50 border border-slate-200/75 px-3 py-2">
                                                                                                            <span className="font-semibold text-[#0F172A]">{proj.name}</span>
                                                                                                            <p className="text-slate-600">{proj.detail}</p>
                                                                                                            <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                                                                                                          </div>
                ))}
                                                                                                        </section>
                                                                                                      )}
                                                                                                    </div>
                                                                                                  </div>
              </div>
            </section>
          )}

                                                                                          <div className={`${thumbnail ? 'px-3.5 pb-3 pt-2 space-y-1.5' : 'px-6 sm:px-8 pb-6 pt-3.5 space-y-2.5'} border-t border-slate-200 bg-slate-50/70`}>
                                                                                            {education.degree && (
                                                                                              <div className="flex justify-between items-baseline gap-2">
                                                                                                <div className="pt-2.5 border-t border-slate-200/80 flex justify-between items-center gap-2 text-[0.9em]">
                                                                                                  <span className="font-semibold text-[#0F172A] truncate">
                                                                                                    {education.degree} — <span className="font-normal text-slate-600">{education.school}</span>
                                                                                                    {education.degree} <span className="font-normal text-slate-500">· {education.school}</span>
                                                                                                  </span>
                                                                                                  <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                  <span className="text-slate-500 shrink-0">{education.year}</span>
                                                                                                </div>
          )}
                                                                                                {skills.length > 0 && (
                                                                                                  <div className="flex flex-wrap gap-1.5">
                                                                                                    {skills.map((skill) => (
                                                                                                      <span key={skill} className="px-2 py-0.5 rounded bg-amber-50 border border-amber-200/80 text-[#0F172A] font-medium text-[0.84em]">
                                                                                                        {skill}
                                                                                                      </span>
                                                                                                    ))}
                                                                                                  </div>
                                                                                                )}
                                                                                                {!thumbnail && certNames.length > 0 && (
                                                                                                  <p className="text-slate-600 text-[0.9em]"><strong className="text-[#0F172A]">Certifications:</strong> {certNames.join(' • ')}</p>
                                                                                                )}
                                                                                              </div>
      </div >
                                                                                          );
  }

                                                                                          // Tech Blueprint: deep indigo header with sky-blue technical pills & project focus
                                                                                          if (templateId === 'tech-blueprint') {
    return (
                                                                                          <div
                                                                                            style={scaledRootStyle}
                                                                                            className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex-col justify-between ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                                              ? 'text-[8.5px] leading-[1.35]'
                                                                                              : compact
                                                                                                ? 'leading-[1.4]'
                                                                                                : 'leading-[1.54]'
                                                                                              } `}
      >
        <div>
          <header className={`bg-gradient-to-r from-[#1E1B4B]via - [#1E293B] to - [#0F172A] text - white ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-4.5'} `}>
                                                                                          <div className="flex justify-between items-center gap-3">
                                                                                            <div className="flex items-center gap-3 min-w-0">
                                                                                              <ResumePhoto
                                                                                                src={safeData.photo}
                                                                                                alt={plainFullName}
                                                                                                thumbnail={thumbnail}
                                                                                                compact={compact}
                                                                                                shape="rounded"
                                                                                                className="ring-2 ring-[#38BDF8]/65"
                                                                                              />
                                                                                              <div className="min-w-0">
                                                                                                <h3 className={`font - display font - extrabold tracking - tight text - white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'} `}>
                                                                                                  {safeData.fullName}
                                                                                                </h3>
                                                                                                <p className="text-[#38BDF8] font-semibold mt-0.5 truncate">{safeData.role}</p>
                                                                                              </div>
                                                                                            </div>
                                                                                            {!thumbnail && (
                                                                                              <div className="text-right text-[0.83em] text-slate-300 space-y-0.5 shrink-0">
                                                                                                {safeData.email && <p>{safeData.email}</p>}
                                                                                                {safeData.links && <p className="text-[#7DD3FC]">{safeData.links}</p>}
                                                                                              </div>
                                                                                            )}
                                                                                          </div>
                                                                                        </header>

                                                                                        <div className={thumbnail ? 'p-3.5 space-y-2' : 'px-6 sm:px-8 py-5 space-y-4'}>
                                                                                          {skills.length > 0 && (
                                                                                            <section>
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] mb-1.5">
                                                                                                Technical Stack
                                                                                              </h4>
                                                                                              <div className="flex flex-wrap gap-1">
                                                                                                {skills.map((skill) => (
                                                                                                  <span key={skill} className="px-2 py-0.5 rounded-md bg-sky-50 border border-sky-200/80 text-[#0F172A] font-semibold text-[0.84em]">
                                                                                                    {skill}
                                                                                                  </span>
                                                                                                ))}
                                                                                              </div>
                                                                                            </section>
                                                                                          )}

                                                                                          {safeData.summary && (
                                                                                            <section>
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-1">
                                                                                                Engineering Focus
                                                                                              </h4>
                                                                                              <p className={`text - slate - 600 ${thumbnail ? 'line-clamp-2' : ''} `}>{safeData.summary}</p>
                                                                                            </section>
                                                                                          )}

                                                                                          {experience.length > 0 && (
                                                                                            <section>
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-1.5">
                                                                                                Experience
                                                                                              </h4>
                                                                                              <div className={thumbnail ? 'space-y-1.5' : 'space-y-3'}>
                                                                                                {experience.map((exp, idx) => (
                                                                                                  <div key={idx} className="border-l-2 border-sky-400/50 pl-3">
                                                                                                    <div className="flex justify-between items-baseline gap-2">
                                                                                                      <span className="font-bold text-[#0F172A] truncate">{exp.title} · {exp.company}</span>
                                                                                                      <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                    </div>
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
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#0284C7] border-b border-sky-100 pb-0.5 mb-1.5">
                                                                                                Systems &amp; Projects
                                                                                              </h4>
                                                                                              <div className="space-y-1.5">
                                                                                                {projects.map((proj, idx) => (
                                                                                                  <div key={idx} className="rounded-lg bg-slate-50 border border-slate-200/75 px-3 py-2">
                                                                                                    <span className="font-semibold text-[#0F172A]">{proj.name}</span>
                                                                                                    <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                                                                                                  </div>
                                                                                                ))}
                                                                                              </div>
                                                                                            </section>
                                                                                          )}
                                                                                        </div>
                                                                                      </div>

                                                                                      <div className={`${thumbnail ? 'px-3.5 pb-3 pt-1.5' : 'px-6 sm:px-8 pb-5 pt-3'} border - t border - slate - 200 / 80 flex justify - between items - center gap - 2 text - [0.9em]`}>
                                                                                        {education.degree && (
                                                                                          <span className="font-semibold text-[#0F172A] truncate">
                                                                                            {education.degree} <span className="font-normal text-slate-500">· {education.school}</span>
                                                                                          </span>
                                                                                        )}
                                                                                        <span className="text-slate-500 shrink-0">{education.year}</span>
                                                                                      </div>
                                                                                    </div>
                                                                                  );
  }

                                                                                  // Emerald Impact: crisp left emerald stripe with modern KPI-focused structure
                                                                                  if (templateId === 'emerald-impact') {
    return (
                                                                                  <div
                                                                                    style={scaledRootStyle}
                                                                                    className={`bg - white text - [#0F172A] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex border - l - [6px] border - [#059669] ${className = {`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex border-l-[6px] border-[#059669] ${thumbnail
                                                                                        ? 'text-[8.5px] leading-[1.35]'
                                                                                        : compact
                                                                                          ? 'leading-[1.4]'
                                                                                          : 'leading-[1.54]'
                                                                                        } `
                                                                                      }
        className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex border-l-[6px] border-[#059669] ${
                                                                                    thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                  }`}
      >
                                                                                  <div className={`${thumbnail ? 'p-3.5 space-y-2' : 'p-6 sm:p-8 space-y-4'} flex-1 flex flex-col justify-between`}>
                                                                                    <div className={thumbnail ? 'space-y-2' : 'space-y-4'}>
                                                                                      <div className={`${thumbnail ? 'p-3.5 space-y-2.5' : 'p-6 sm:p-8 space-y-4'} flex-1 flex flex-col`}>
                                                                                        <header className="flex justify-between items-center gap-3 pb-2.5 border-b border-emerald-100">
                                                                                          <div className="flex items-center gap-3 min-w-0">
                                                                                            <ResumePhoto
                                                                                              src={safeData.photo}
                                                                                              alt={plainFullName}
                                                                                              thumbnail={thumbnail}
                                                                                              compact={compact}
                                                                                              className="ring-2 ring-[#059669]/30"
                                                                                            />
                                                                                            <div className="min-w-0">
                                                                                              <h3 className={`font-display font-extrabold tracking-tight text-[#064E3B] truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'} `}>
                                                                                                <h3 className={`font-display font-extrabold tracking-tight text-[#064E3B] truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'}`}>
                                                                                                  {safeData.fullName}
                                                                                                </h3>
                                                                                                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-[#059669] font-semibold text-[0.88em]">
                                                                                                  {safeData.role}
                                                                                                </span>
                                                                                            </div>
                                                                                          </div>
                                                                                          {!thumbnail && (
                                                                                            <div className="text-right text-[0.84em] text-slate-500 space-y-0.5 shrink-0">
                                                                                              {safeData.email && <p>{safeData.email}</p>}
                                                                                              {safeData.location && <p>{safeData.location}</p>}
                                                                                            </div>
                                                                                          )}
                                                                                        </header>

                                                                                        {safeData.summary && (
                                                                                          <section>
                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1">
                                                                                              Overview
                                                                                            </h4>
                                                                                            <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                            <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                          </section>
                                                                                        )}

                                                                                        {experience.length > 0 && (
                                                                                          <section>
                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1.5">
                                                                                              Experience &amp; Outcomes
                                                                                            </h4>
                                                                                            <div className={thumbnail ? 'space-y-1.5' : 'space-y-3'}>
                                                                                              <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                                                                                                {experience.map((exp, idx) => (
                                                                                                  <div key={idx}>
                                                                                                    <div className="flex justify-between items-baseline gap-2">
                                                                                                      <span className="font-bold text-[#0F172A] truncate">{exp.title} — {exp.company}</span>
                                                                                                      <span className="text-emerald-700 font-medium text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                    </div>
                                                                                                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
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
                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1">
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1.5">
                                                                                                Featured Initiatives
                                                                                              </h4>
                                                                                              {projects.map((proj, idx) => (
                                                                                                <div key={idx} className="rounded-lg bg-emerald-50/50 border border-emerald-100 px-3 py-2">
                                                                                                  <div key={idx} className="rounded-lg bg-emerald-50/50 border border-emerald-100 px-3 py-2 mb-1.5">
                                                                                                    <span className="font-semibold text-[#064E3B]">{proj.name}</span>
                                                                                                    <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                                                                                                  </div>
              ))}
                                                                                                </section>
                                                                                              )}
                                                                                            </div>

                                                                                            <div className={`grid ${thumbnail ? 'grid-cols-1 gap-1.5' : 'grid-cols-1 sm:grid-cols-2 gap-3'} pt-2.5 border-t border-emerald-100`}>
                                                                                              {education.degree && (
                                                                                                <section>
                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-0.5">Education</h4>
                                                                                                  <p className="font-semibold text-[#0F172A] truncate">{education.degree}</p>
                                                                                                  <p className="text-slate-500 text-[0.9em] truncate">{education.school}</p>
                                                                                                </section>
                                                                                              )}
                                                                                              {skills.length > 0 && (
                                                                                                <section>
                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1">Skills</h4>
                                                                                                  <div className="flex flex-wrap gap-1">
                                                                                                    {skills.map((skill) => (
                                                                                                      <span key={skill} className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200/70 text-[#064E3B] font-medium text-[0.84em]">
                                                                                                        {skill}
                                                                                                      </span>
                                                                                                    ))}
                                                                                                  </div>
                                                                                                </section>
                                                                                              )}
                                                                                              <div className={`grid ${thumbnail ? 'grid-cols-1 gap-2' : 'grid-cols-1 sm:grid-cols-2 gap-4'} pt-3 border-t border-emerald-100`}>
                                                                                                {education.degree && (
                                                                                                  <section>
                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-0.5">Education</h4>
                                                                                                    <p className="font-semibold text-[#0F172A] truncate">{education.degree}</p>
                                                                                                    <p className="text-slate-500 text-[0.9em] truncate">{education.school}</p>
                                                                                                  </section>
                                                                                                )}
                                                                                                {skills.length > 0 && (
                                                                                                  <section>
                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#059669] mb-1">Skills</h4>
                                                                                                    <div className="flex flex-wrap gap-1.5">
                                                                                                      {skills.map((skill) => (
                                                                                                        <span key={skill} className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200/70 text-[#064E3B] font-medium text-[0.84em]">
                                                                                                          {skill}
                                                                                                        </span>
                                                                                                      ))}
                                                                                                    </div>
                                                                                                  </section>
                                                                                                )}
                                                                                              </div>
                                                                                            </div>
                                                                                          </div>
      </div >
                                                                                      );
  }

                                                                                      // Nordic Grid: Scandinavian two-column layout with soft-blue right sidebar
                                                                                      if (templateId === 'nordic-grid') {
    return (
                                                                                      <div
                                                                                        style={scaledRootStyle}
                                                                                        className={`bg-white text-[#1E293B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex ${className = {`bg-white text-[#1E293B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${thumbnail
                                                                                          ? 'text-[8.5px] leading-[1.35]'
                                                                                          : compact
                                                                                            ? 'leading-[1.38]'
                                                                                            : 'leading-[1.54]'
                                                                                          } `}
        className={`bg-white text-[#1E293B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${
                                                                                        thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                      }`}
      >
                                                                                      <div className={`${thumbnail ? 'p-3 space-y-2' : 'p-5 sm:p-7 space-y-4'} flex-1 flex flex-col justify-between`}>
                                                                                        <div className={thumbnail ? 'space-y-2' : 'space-y-3.5'}>
                                                                                          <header className="pb-2 border-b border-slate-200">
                                                                                            <h3 className={`font - display font - extrabold tracking - tight text - [#0F172A] ${thumbnail ? 'text-[12px]' : 'text-[1.82em]'} `}>
                                                                                              {safeData.fullName}
                                                                                            </h3>
                                                                                            <p className="font-semibold text-[#2563EB] mt-0.5">{safeData.role}</p>
                                                                                          </header>
                                                                                          <div className={`${thumbnail ? 'p-3 space-y-2.5' : 'p-6 sm:p-7 space-y-4'} flex-1 flex flex-col`}>
                                                                                            <header className="pb-2.5 border-b border-slate-200">
                                                                                              <h3 className={`font-display font-extrabold tracking-tight text-[#0F172A] ${thumbnail ? 'text-[12px]' : 'text-[1.82em]'}`}>
                                                                                                {safeData.fullName}
                                                                                              </h3>
                                                                                              <p className="font-semibold text-[#2563EB] mt-0.5">{safeData.role}</p>
                                                                                            </header>

                                                                                            {safeData.summary && (
                                                                                              <section>
                                                                                                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#2563EB] mb-1">About</h4>
                                                                                                <p className={`text - slate - 600 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                              </section>
                                                                                            )}
                                                                                            {safeData.summary && (
                                                                                              <section>
                                                                                                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#2563EB] mb-1">About</h4>
                                                                                                <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                              </section>
                                                                                            )}

                                                                                            {experience.length > 0 && (
                                                                                              <section>
                                                                                                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#2563EB] mb-1.5">Experience</h4>
                                                                                                <div className={thumbnail ? 'space-y-1.5' : 'space-y-3'}>
                                                                                                  {experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-baseline gap-1.5">
                        <span className="font-bold text-[#0F172A] truncate">{exp.title}</span>
                        <span className="text-slate-400 text-[0.84em] shrink-0">{exp.period}</span>
                      </div>
                      <p className="text-[#2563EB] font-medium text-[0.9em]">{exp.company}</p>
                      <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-3.5">
                        {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                          <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                        ))}
                      </ul>
          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#2563EB] mb-1.5">Experience</h4>
              <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-1.5">
                      <span className="font-bold text-[#0F172A] truncate">{exp.title}</span>
                      <span className="text-slate-400 text-[0.84em] shrink-0">{exp.period}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
                    <p className="text-[#2563EB] font-medium text-[0.9em]">{exp.company}</p>
                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-3.5">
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
                                                                                            <section className="pt-2 border-t border-slate-100">
                                                                                              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#2563EB] mb-1">Selected Work</h4>
                                                                                              {projects.map((proj, idx) => (
                                                                                                <div key={idx}>
                                                                                                  <span className="font-semibold text-[#0F172A]">{proj.name}</span>
                                                                                                  <p className="text-slate-600">{proj.detail}</p>
                                                                                                </div>
                                                                                              ))}
                                                                                            </section>
                                                                                          )}
                                                                                        </div>

                                                                                        <aside className={`${thumbnail ? 'w-[35%] p-2.5' : 'w-[33%] p-4 sm:p-5'} bg - [#EFF6FF] border - l border - blue - 100 flex flex - col justify - between shrink - 0`}>
                                                                                          <div className="space-y-3">
                                                                                            <aside className={`${thumbnail ? 'w-[35%] p-2.5' : 'w-[33%] p-5 sm:p-6'} bg-[#EFF6FF] border-l border-blue-100 flex flex-col gap-5 shrink-0`}>
                                                                                              <div className="space-y-3.5">
                                                                                                <ResumePhoto
                                                                                                  src={safeData.photo}
                                                                                                  alt={plainFullName}
                                                                                                  thumbnail={thumbnail}
                                                                                                  compact={compact}
                                                                                                  shape="rounded"
                                                                                                  className="ring-2 ring-[#2563EB]/25 shadow-xs"
                                                                                                />
                                                                                                <div>
                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#1D4ED8] mb-1">Contact</h4>
                                                                                                  <div className="space-y-0.5 text-slate-600 text-[0.88em]">
                                                                                                    {safeData.email && <p className="truncate">{safeData.email}</p>}
                                                                                                    {!thumbnail && safeData.phone && <p className="truncate">{safeData.phone}</p>}
                                                                                                    {safeData.location && <p className="truncate">{safeData.location}</p>}
                                                                                                  </div>
                                                                                                </div>

                                                                                                {skills.length > 0 && (
                                                                                                  <div>
                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#1D4ED8] mb-1.5">Capabilities</h4>
                                                                                                    <div className="flex flex-wrap gap-1">
                                                                                                      <div className="flex flex-wrap gap-1.5">
                                                                                                        {skills.map((skill) => (
                                                                                                          <span key={skill} className="px-1.5 py-0.5 rounded bg-white border border-blue-200/80 text-[#0F172A] font-medium text-[0.84em]">
                                                                                                            <span key={skill} className="px-2 py-0.5 rounded bg-white border border-blue-200/80 text-[#0F172A] font-medium text-[0.84em]">
                                                                                                              {skill}
                                                                                                            </span>
                  ))}
                                                                                                          </div>
              </div>
            )}
                                                                                                    </div>

                                                                                                    {education.degree && (
                                                                                                      <div className="pt-2 border-t border-blue-200/70">
                                                                                                        <div className="pt-3 border-t border-blue-200/70">
                                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#1D4ED8] mb-0.5">Education</h4>
                                                                                                          <p className="font-semibold text-[#0F172A] line-clamp-2">{education.degree}</p>
                                                                                                          <p className="text-slate-600 text-[0.88em] truncate">{education.school}</p>
                                                                                                        </div>
          )}
                                                                                                      </aside>
      </div>
                                                                                                );
  }

                                                                                                // Academic Scholar: scholarly indigo rule prioritizing education & research projects
                                                                                                if (templateId === 'academic-scholar') {
    return (
                                                                                                <div
                                                                                                  style={scaledRootStyle}
                                                                                                  className={`bg - white text - [#1E1B4B] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col justify - between border - t - [4px] border - [#4F46E5] ${className = {`bg-white text-[#1E1B4B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between border-t-[4px] border-[#4F46E5] ${thumbnail
                                                                                                      ? 'p-3.5 text-[8.5px] leading-[1.35]'
                                                                                                      : compact
                                                                                                        ? 'p-4 sm:p-5 leading-[1.38]'
                                                                                                        : 'p-6 sm:p-7 leading-[1.54]'
                                                                                                      } `
                                                                                                    }
        className={`bg-white text-[#1E1B4B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col border-t-[4px] border-[#4F46E5] ${
                                                                                                  thumbnail ? 'p-3.5 text-[8.8px] leading-[1.38] space-y-2.5' : compact ? 'p-5 space-y-3.5' : 'p-6 sm:p-8 space-y-4 leading-[1.56]'
                                                                                                }`}
      >
                                                                                                <div className={thumbnail ? 'space-y-2' : 'space-y-3.5'}>
                                                                                                  <header className="pb-2.5 border-b border-indigo-100 flex justify-between items-center gap-3">
                                                                                                    <div className="flex items-center gap-3 min-w-0">
                                                                                                      <ResumePhoto
                                                                                                        src={safeData.photo}
                                                                                                        alt={plainFullName}
                                                                                                        thumbnail={thumbnail}
                                                                                                        compact={compact}
                                                                                                        className="ring-2 ring-[#4F46E5]/25"
                                                                                                      />
                                                                                                      <div className="min-w-0">
                                                                                                        <h3 className={`font-display font-extrabold tracking-tight text-[#1E1B4B] truncate ${thumbnail ? 'text-[12px]' : 'text-[1.82em]'} `}>
                                                                                                          {safeData.fullName}
                                                                                                        </h3>
                                                                                                        <p className="font-semibold text-[#4F46E5] truncate">{safeData.role}</p>
                                                                                                      </div>
                                                                                                      <header className="pb-2.5 border-b border-indigo-100 flex justify-between items-center gap-3">
                                                                                                        <div className="flex items-center gap-3 min-w-0">
                                                                                                          <ResumePhoto
                                                                                                            src={safeData.photo}
                                                                                                            alt={plainFullName}
                                                                                                            thumbnail={thumbnail}
                                                                                                            compact={compact}
                                                                                                            className="ring-2 ring-[#4F46E5]/25"
                                                                                                          />
                                                                                                          <div className="min-w-0">
                                                                                                            <h3 className={`font-display font-extrabold tracking-tight text-[#1E1B4B] truncate ${thumbnail ? 'text-[12px]' : 'text-[1.82em]'}`}>
                                                                                                              {safeData.fullName}
                                                                                                            </h3>
                                                                                                            <p className="font-semibold text-[#4F46E5] truncate">{safeData.role}</p>
                                                                                                          </div>
                                                                                                          {!thumbnail && (
                                                                                                            <div className="text-right text-[0.83em] text-slate-500 shrink-0">
                                                                                                              {safeData.email && <p>{safeData.email}</p>}
                                                                                                              {safeData.location && <p>{safeData.location}</p>}
                                                                                                            </div>
                                                                                                          )}
                                                                                                      </header>

                                                                                                      {education.degree && (
                                                                                                        <section className="rounded-lg bg-indigo-50/70 border border-indigo-100 px-3 py-2">
                                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] mb-0.5">
                                                                                                            Academic Background
                                                                                                          </h4>
                                                                                                          <div className="flex justify-between items-baseline gap-2">
                                                                                                            <span className="font-bold text-[#1E1B4B] truncate">{education.degree}</span>
                                                                                                            <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                          </div>
                                                                                                          <p className="text-slate-600 text-[0.9em] truncate">{education.school}</p>
                                                                                                        </section>
          </div>
                                                                                                    {!thumbnail && (
                                                                                                      <div className="text-right text-[0.83em] text-slate-500 shrink-0">
                                                                                                        {safeData.email && <p>{safeData.email}</p>}
                                                                                                        {safeData.location && <p>{safeData.location}</p>}
                                                                                                      </div>
                                                                                                    )}
                                                                                                  </header>

                                                                                                  {projects.length > 0 && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                        Research &amp; Projects
                                                                                                      </h4>
                                                                                                      <div className="space-y-1.5">
                                                                                                        {projects.map((proj, idx) => (
                                                                                                          <div key={idx}>
                                                                                                            <p className="font-semibold text-[#1E1B4B]">{proj.name}</p>
                                                                                                            <p className={`text-slate-600 ${thumbnail ? 'line-clamp-2' : ''} `}>{proj.detail}</p>
                                                                                                          </div>
                                                                                                        ))}
                                                                                                      </div>
                                                                                                    </section>
                                                                                                  )}
                                                                                                  {education.degree && (
                                                                                                    <section className="rounded-lg bg-indigo-50/70 border border-indigo-100 px-3.5 py-2.5">
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] mb-0.5">
                                                                                                        Academic Background
                                                                                                      </h4>
                                                                                                      <div className="flex justify-between items-baseline gap-2">
                                                                                                        <span className="font-bold text-[#1E1B4B] truncate">{education.degree}</span>
                                                                                                        <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                      </div>
                                                                                                      <p className="text-slate-600 text-[0.9em] truncate">{education.school}</p>
                                                                                                    </section>
                                                                                                  )}

                                                                                                  {!thumbnail && experience.length > 0 && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                        Research Appointments
                                                                                                      </h4>
                                                                                                      {projects.length > 0 && (
                                                                                                        <section>
                                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                            Research &amp; Projects
                                                                                                          </h4>
                                                                                                          <div className="space-y-2">
                                                                                                            {projects.map((proj, idx) => (
                                                                                                              <div key={idx}>
                                                                                                                <p className="font-semibold text-[#1E1B4B]">{proj.name}</p>
                                                                                                                <p className={`text-slate-600 ${thumbnail ? 'line-clamp-2' : ''}`}>{proj.detail}</p>
                                                                                                              </div>
                                                                                                            ))}
                                                                                                          </div>
                                                                                                        </section>
                                                                                                      )}

                                                                                                      {experience.length > 0 && (
                                                                                                        <section>
                                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#4F46E5] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                            Research Appointments
                                                                                                          </h4>
                                                                                                          <div className={thumbnail ? 'space-y-1.5' : 'space-y-2.5'}>
                                                                                                            {experience.map((exp, idx) => (
                                                                                                              <div key={idx}>
                                                                                                                <div className="flex justify-between items-baseline gap-2">
                                                                                                                  <span className="font-semibold text-[#1E1B4B]">{exp.title} · {exp.company}</span>
                                                                                                                  <span className="text-slate-500 text-[0.84em]">{exp.period}</span>
                                                                                                                  <span className="font-semibold text-[#1E1B4B] truncate">{exp.title} · {exp.company}</span>
                                                                                                                  <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                                </div>
                                                                                                                <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                                  {exp.bullets?.map((b, i) => <li key={i}>{b}</li>)}
                                                                                                                  {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                                                                                    <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                                                                                                                  ))}
                                                                                                                </ul>
                                                                                                              </div>
                                                                                                            ))}
                                                                                                        </section>
                                                                                                      )}
                                                                                                    </div>
            </div>
                                                                                              </section>
        )}

                                                                                              <div className="pt-2 border-t border-indigo-100 space-y-1.5">
                                                                                                {skills.length > 0 && (
                                                                                                  <div className="flex flex-wrap gap-1">
                                                                                                    {skills.map((skill) => (
                                                                                                      <span key={skill} className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/70 text-[#1E1B4B] font-medium text-[0.84em]">
                                                                                                        {skill}
                                                                                                      </span>
        {
                                                                                                        skills.length > 0 && (
                                                                                                          <div className="pt-2.5 border-t border-indigo-100 flex flex-wrap gap-1.5">
                                                                                                            {skills.map((skill) => (
                                                                                                              <span key={skill} className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/70 text-[#1E1B4B] font-medium text-[0.84em]">
                                                                                                                {skill}
                                                                                                              </span>
                                                                                                            ))}
                                                                                                          </div>
                                                                                                        )
                                                                                                      }
      </div>
                                                                                                );
  }

                                                                                                // Consultant Brief: crisp single-column brief with deep royal blue section rules
                                                                                                if (templateId === 'consultant-brief') {
    return (
                                                                                                <div
                                                                                                  style={scaledRootStyle}
                                                                                                  className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${thumbnail ? 'p-3.5 text-[8.8px] leading-[1.38] space-y-2.5' : compact ? 'p-5 space-y-3.5' : 'p-6 sm:p-8 space-y-4 leading-[1.56]'
                                                                                                    }`}
                                                                                                >
                                                                                                  <header className="border-b-2 border-[#1D4ED8] pb-2.5 flex justify-between items-center gap-3">
                                                                                                    <div className="flex items-center gap-3 min-w-0">
                                                                                                      <ResumePhoto
                                                                                                        src={safeData.photo}
                                                                                                        alt={plainFullName}
                                                                                                        thumbnail={thumbnail}
                                                                                                        compact={compact}
                                                                                                        shape="rounded"
                                                                                                        className="ring-2 ring-[#1D4ED8]/25"
                                                                                                      />
                                                                                                      <div className="min-w-0">
                                                                                                        <h3 className={`font-display font-extrabold tracking-tight text-[#0F172A] truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'}`}>
                                                                                                          {safeData.fullName}
                                                                                                        </h3>
                                                                                                        <p className="font-semibold text-[#1D4ED8] truncate">{safeData.role}</p>
                                                                                                      </div>
                                                                                                    </div>
                                                                                                    <div className="text-right text-[0.83em] text-slate-500 shrink-0">
                                                                                                      {safeData.email && <p>{safeData.email}</p>}
                                                                                                      {safeData.location && <p>{safeData.location}</p>}
                                                                                                    </div>
                                                                                                  </header>

                                                                                                  {safeData.summary && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-widest text-[0.74em] text-[#1D4ED8] mb-1">
                                                                                                        Executive Summary
                                                                                                      </h4>
                                                                                                      <p className={`text-slate-700 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                                    </section>
                                                                                                  )}

                                                                                                  {experience.length > 0 && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-widest text-[0.74em] text-[#1D4ED8] border-b border-slate-200 pb-0.5 mb-2">
                                                                                                        Professional Experience
                                                                                                      </h4>
                                                                                                      <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                                                                                                        {experience.map((exp, idx) => (
                                                                                                          <div key={idx}>
                                                                                                            <div className="flex justify-between items-baseline gap-2">
                                                                                                              <span className="font-bold text-[#0F172A] truncate">{exp.company} — {exp.title}</span>
                                                                                                              <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                            </div>
                                                                                                            <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                              {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                                                                                <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                                                                                                              ))}
                                                                                                            </ul>
                                                                                                          </div>
                                                                                                        ))}
                                                                                                      </div>
                                                                                                    </section>
                                                                                                  )}

                                                                                                  <div className="pt-3 border-t border-slate-200 space-y-2">
                                                                                                    {education.degree && (
                                                                                                      <div className="flex justify-between items-baseline gap-2">
                                                                                                        <span className="font-semibold text-[#0F172A] truncate">
                                                                                                          {education.degree}, <span className="font-normal text-slate-600">{education.school}</span>
                                                                                                        </span>
                                                                                                        <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                      </div>
                                                                                                    )}
                                                                                                    {skills.length > 0 && (
                                                                                                      <p className="text-slate-700 text-[0.9em]">
                                                                                                        <strong className="text-[#1D4ED8]">Core Competencies:</strong> {skills.join(' • ')}
                                                                                                      </p>
                                                                                                    )}
                                                                                                  </div>
                                                                                                </div >
                                                                                              </div>
                                                                                              );
  }

                                                                                              // Consultant Brief: crisp single-column brief with deep royal blue section rules
                                                                                              if (templateId === 'consultant-brief') {
  // Product Studio: vibrant violet-to-blue header strip with clean two-column highlights
  if (templateId === 'product-studio') {
    return (
                                                                                              <div
                                                                                                style={scaledRootStyle}
                                                                                                className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex-col justify-between ${className = {`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                                                  ? 'p-3.5 text-[8.5px] leading-[1.35]'
                                                                                                  : compact
                                                                                                    ? 'p-4 sm:p-5 leading-[1.38]'
                                                                                                    : 'p-6 sm:p-7 leading-[1.54]'
                                                                                                  } `}
        className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
                                                                                                thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                              }`}
      >
                                                                                              <div className={thumbnail ? 'space-y-2' : 'space-y-3.5'}>
                                                                                                <header className="border-b-2 border-[#1D4ED8] pb-2.5 flex justify-between items-center gap-3">
                                                                                                  <header className={`bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] text-white ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-5'}`}>
                                                                                                    <div className="flex justify-between items-center gap-3">
                                                                                                      <div className="flex items-center gap-3 min-w-0">
                                                                                                        <ResumePhoto
                                                                                                          src={safeData.photo}
                                                                                                          alt={plainFullName}
                                                                                                          thumbnail={thumbnail}
                                                                                                          compact={compact}
                                                                                                          shape="rounded"
                                                                                                          className="ring-2 ring-[#1D4ED8]/25"
                                                                                                          className="ring-2 ring-white/75 shadow-sm"
                                                                                                        />
                                                                                                        <div className="min-w-0">
                                                                                                          <h3 className={`font-display font-extrabold tracking-tight text-[#0F172A] truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'} `}>
                                                                                                            <h3 className={`font-display font-extrabold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'}`}>
                                                                                                              {safeData.fullName}
                                                                                                            </h3>
                                                                                                            <p className="font-semibold text-[#1D4ED8] truncate">{safeData.role}</p>
                                                                                                            <p className="text-white/90 font-medium mt-0.5 truncate">{safeData.role}</p>
                                                                                                        </div>
                                                                                                      </div>
                                                                                                      <div className="text-right text-[0.83em] text-slate-500 shrink-0">
                                                                                                        {safeData.email && <p>{safeData.email}</p>}
                                                                                                        {safeData.location && <p>{safeData.location}</p>}
                                                                                                      </div>
                                                                                                  </header>
                                                                                                  <span className="text-[0.83em] text-white/90 shrink-0 truncate">
                                                                                                    {thumbnail ? safeData.location : [safeData.email, safeData.location].filter(Boolean).join(' • ')}
                                                                                                  </span>
                                                                                              </div>
                                                                                            </header>

                                                                                            <div className={thumbnail ? 'p-3.5 space-y-2.5' : 'px-6 sm:px-8 py-6 space-y-4'}>
                                                                                              {safeData.summary && (
                                                                                                <section>
                                                                                                  <h4 className="font-bold uppercase tracking-widest text-[0.74em] text-[#1D4ED8] mb-1">
                                                                                                    Executive Summary
                                                                                                  </h4>
                                                                                                  <p className={`text - slate - 700 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] mb-1">Summary</h4>
                                                                                                  <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                                </section>
                                                                                              )}

                                                                                              {experience.length > 0 && (
                                                                                                <section>
                                                                                                  <h4 className="font-bold uppercase tracking-widest text-[0.74em] text-[#1D4ED8] border-b border-slate-200 pb-0.5 mb-1.5">
                                                                                                    Professional Experience
                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] border-b border-indigo-100 pb-0.5 mb-2">
                                                                                                      Experience
                                                                                                    </h4>
                                                                                                    <div className={thumbnail ? 'space-y-1.5' : 'space-y-2.5'}>
                                                                                                      <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                                                                                                        {experience.map((exp, idx) => (
                                                                                                          <div key={idx}>
                                                                                                            <div className="flex justify-between items-baseline gap-2">
                                                                                                              <span className="font-bold text-[#0F172A] truncate">{exp.company} — {exp.title}</span>
                                                                                                              <span className="font-bold text-[#080D2B] truncate">{exp.title} · {exp.company}</span>
                                                                                                              <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                            </div>
                                                                                                            <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                              {(thumbnail ? exp.bullets?.slice(0, 2) : exp.bullets)?.map((b, i) => (
                                                                                                                <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-4">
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

                                                                                                  <div className="pt-2.5 border-t border-slate-200 space-y-2">
                                                                                                    {education.degree && (
                                                                                                      <div className="flex justify-between items-baseline gap-2">
                                                                                                        <span className="font-semibold text-[#0F172A] truncate">
                                                                                                          {education.degree}, <span className="font-normal text-slate-600">{education.school}</span>
                                                                                                        </span>
                                                                                                        <span className="text-slate-500 text-[0.84em] shrink-0">{education.year}</span>
                                                                                                      </div>
          {!thumbnail && projects.length > 0 && (
                                                                                                      <section>
                                                                                                        <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                          Product Builds
                                                                                                        </h4>
                                                                                                        {projects.map((proj, idx) => (
                                                                                                          <div key={idx} className="rounded-lg bg-[#F7F5FF] border border-indigo-100 px-3 py-2 mb-1.5">
                                                                                                            <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                                                                                                            <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                                                                                                          </div>
                                                                                                        ))}
                                                                                                      </section>
                                                                                                    )}
                                                                                                    {skills.length > 0 && (
                                                                                                      <p className="text-slate-700 text-[0.9em] truncate">
                                                                                                        <strong className="text-[#1D4ED8]">Core Competencies:</strong> {skills.join(' • ')}
                                                                                                      </p>
                                                                                                    )}
                                                                                                  </div>
                                                                                                </div>
                                                                                              );
  }

                                                                                              // Product Studio: vibrant violet-to-blue header strip with clean two-column highlights
                                                                                              if (templateId === 'product-studio') {
    return (
                                                                                              <div
                                                                                                style={scaledRootStyle}
                                                                                                className={`bg - white text - [#080D2B] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col justify - between ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col justify-between ${thumbnail
                                                                                                    ? 'text-[8.5px] leading-[1.35]'
                                                                                                    : compact
                                                                                                      ? 'leading-[1.4]'
                                                                                                      : 'leading-[1.54]'
                                                                                                    } `
                                                                                                  }
      >
        <div>
          <header className={`bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] text-white ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-8 py-4.5'} `}>
                                                                                              <div className="flex justify-between items-center gap-3">
                                                                                                <div className="flex items-center gap-3 min-w-0">
                                                                                                  <ResumePhoto
                                                                                                    src={safeData.photo}
                                                                                                    alt={plainFullName}
                                                                                                    thumbnail={thumbnail}
                                                                                                    compact={compact}
                                                                                                    className="ring-2 ring-white/75 shadow-sm"
                                                                                                  />
                                                                                                  <div className="min-w-0">
                                                                                                    <h3 className={`font-display font-extrabold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.9em]'} `}>
                                                                                                      {safeData.fullName}
                                                                                                    </h3>
                                                                                                    <p className="text-white/90 font-medium mt-0.5 truncate">{safeData.role}</p>
                                                                                                  </div>
                                                                                                  <div className={`pt-3 border-t border-indigo-100 grid ${thumbnail ? 'grid-cols-1 gap-2' : 'grid-cols-1 sm:grid-cols-2 gap-4'}`}>
                                                                                                    {education.degree && (
              <div>
                <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#268BFF] mb-0.5">Education</h4>
                <p className="font-semibold text-[#080D2B] truncate">{education.degree}</p>
                <p className="text-slate-500 text-[0.88em] truncate">{education.school}</p>
              </div>
              <span className="text-[0.83em] text-white/90 shrink-0 truncate">
                {thumbnail ? safeData.location : [safeData.email, safeData.location].filter(Boolean).join(' • ')}
              </span>
            </div>
                                                                                                </header>

                                                                                                <div className={thumbnail ? 'p-3.5 space-y-2' : 'px-6 sm:px-8 py-5 space-y-4'}>
                                                                                                  {safeData.summary && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] mb-1">Summary</h4>
                                                                                                      <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                                    </section>
                                                                                                  )}

                                                                                                  {experience.length > 0 && (
                                                                                                    <section>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                        Experience
                                                                                                      </h4>
                                                                                                      <div className={thumbnail ? 'space-y-1.5' : 'space-y-3'}>
                                                                                                        {experience.map((exp, idx) => (
                                                                                                          <div key={idx}>
                                                                                                            <div className="flex justify-between items-baseline gap-2">
                                                                                                              <span className="font-bold text-[#080D2B] truncate">{exp.title} · {exp.company}</span>
                                                                                                              <span className="text-slate-500 text-[0.84em] shrink-0">{exp.period}</span>
                                                                                                            </div>
                                                                                                            <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-4">
                                                                                                              {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                                                                                                                <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                                                                                                              ))}
                                                                                                            </ul>
                                                                                                          </div>
            {
                                                                                                            skills.length > 0 && (
                                                                                                              <div>
                                                                                                                <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#268BFF] mb-1">Skills</h4>
                                                                                                                <div className="flex flex-wrap gap-1.5">
                                                                                                                  {skills.map((skill) => (
                                                                                                                    <span key={skill} className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-[#080D2B] font-medium text-[0.84em]">
                                                                                                                      {skill}
                                                                                                                    </span>
                                                                                                                  ))}
                                                                                                                </div>
                                                                                                              </section>
              </div>
            )}

                                                                                                      {!thumbnail && projects.length > 0 && (
                                                                                                        <section>
                                                                                                          <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#7C3BFF] border-b border-indigo-100 pb-0.5 mb-1.5">
                                                                                                            Product Builds
                                                                                                          </h4>
                                                                                                          {projects.map((proj, idx) => (
                                                                                                            <div key={idx} className="rounded-lg bg-[#F7F5FF] border border-indigo-100 px-3 py-2">
                                                                                                              <span className="font-semibold text-[#080D2B]">{proj.name}</span>
                                                                                                              <p className="text-slate-600 mt-0.5">{proj.detail}</p>
                                                                                                            </div>
                                                                                                          ))}
                                                                                                        </section>
                                                                                                      )}
                                                                                                    </div>
        </div>

                                                                                                <div className={`${thumbnail ? 'px-3.5 pb-3 pt-2' : 'px-6 sm:px-8 pb-5 pt-3'} border-t border-indigo-100 grid ${thumbnail ? 'grid-cols-1 gap-1.5' : 'grid-cols-1 sm:grid-cols-2 gap-3'} `}>
                                                                                                  {education.degree && (
                                                                                                    <div>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#268BFF] mb-0.5">Education</h4>
                                                                                                      <p className="font-semibold text-[#080D2B] truncate">{education.degree}</p>
                                                                                                      <p className="text-slate-500 text-[0.88em] truncate">{education.school}</p>
                                                                                                    </div>
                                                                                                  )}
                                                                                                  {skills.length > 0 && (
                                                                                                    <div>
                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#268BFF] mb-1">Skills</h4>
                                                                                                      <div className="flex flex-wrap gap-1">
                                                                                                        {skills.map((skill) => (
                                                                                                          <span key={skill} className="px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-[#080D2B] font-medium text-[0.84em]">
                                                                                                            {skill}
                                                                                                          </span>
                                                                                                        ))}
                                                                                                      </div>
                                                                                                    </div>
                                                                                                  )}
                                                                                                </div>
                                                                                              </div >
                                                                                            </div>
                                                                                            );
  }

                                                                                            // Midnight Mono: high-contrast dark navy sidebar with cyan accents
                                                                                            if (templateId === 'midnight-mono') {
    return (
                                                                                            <div
                                                                                              style={scaledRootStyle}
                                                                                              className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex ${className = {`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${thumbnail
                                                                                                ? 'text-[8.5px] leading-[1.35]'
                                                                                                : compact
                                                                                                  ? 'leading-[1.38]'
                                                                                                  : 'leading-[1.52]'
                                                                                                } `}
        className={`bg-white text-[#0F172A] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex ${
                                                                                              thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                            }`}
      >
                                                                                            <aside className={`${thumbnail ? 'w-[36%] p-2.5' : 'w-[34%] p-4 sm:p-5'} bg-[#091138]text - white flex flex - col justify - between shrink - 0`}>
                                                                                              <aside className={`${thumbnail ? 'w-[36%] p-2.5' : 'w-[34%] p-5 sm:p-6'} bg-[#091138] text-white flex flex-col gap-5 shrink-0`}>
                                                                                                <div>
                                                                                                  <div className="w-7 h-1 rounded-full bg-[#38BDF8] mb-2" />
                                                                                                  <div className="w-7 h-1 rounded-full bg-[#38BDF8] mb-2.5" />
                                                                                                  <ResumePhoto
                                                                                                    src={safeData.photo}
                                                                                                    alt={plainFullName}
                                                                                                    thumbnail={thumbnail}
                                                                                                    compact={compact}
                                                                                                    shape="rounded"
                                                                                                    className="mb-2.5 ring-2 ring-[#38BDF8]/65"
                                                                                                    className="mb-3 ring-2 ring-[#38BDF8]/65"
                                                                                                  />
                                                                                                  <h3 className={`font - display font - bold text - white tracking - tight ${thumbnail ? 'text-[11px]' : 'text-[1.56em]'} `}>
                                                                                                    <h3 className={`font-display font-bold text-white tracking-tight ${thumbnail ? 'text-[11px]' : 'text-[1.56em]'}`}>
                                                                                                      {safeData.fullName}
                                                                                                    </h3>
                                                                                                    <p className="font-medium text-[#38BDF8] mt-0.5 text-[0.94em]">{safeData.role}</p>

                                                                                                    <div className="mt-2.5 space-y-0.5 text-slate-300 text-[0.86em]">
                                                                                                      <div className="mt-3 space-y-1 text-slate-300 text-[0.86em]">
                                                                                                        {safeData.email && <p className="truncate">{safeData.email}</p>}
                                                                                                        {!thumbnail && safeData.phone && <p className="truncate">{safeData.phone}</p>}
                                                                                                        {safeData.location && <p className="truncate">{safeData.location}</p>}
                                                                                                      </div>

                                                                                                      {skills.length > 0 && (
                                                                                                        <div className="mt-3.5">
                                                                                                          <div className="mt-4">
                                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#38BDF8] mb-1.5">Stack</h4>
                                                                                                            <div className="flex flex-wrap gap-1">
                                                                                                              <div className="flex flex-wrap gap-1.5">
                                                                                                                {skills.map((skill) => (
                                                                                                                  <span key={skill} className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white font-medium text-[0.84em]">
                                                                                                                    <span key={skill} className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-white font-medium text-[0.84em]">
                                                                                                                      {skill}
                                                                                                                    </span>
                  ))}
                                                                                                                  </div>
              </div>
            )}
                                                                                                            </div>

                                                                                                            {education.degree && (
            <div className="mt-3 pt-2 border-t border-white/15">
            <div className="pt-3 border-t border-white/15">
              <h4 className="font-bold uppercase tracking-wider text-[0.74em] text-[#38BDF8] mb-0.5">Education</h4>
              <p className="font-semibold text-white line-clamp-2">{education.degree}</p>
              <p className="text-slate-300 text-[0.88em] truncate">{education.school}</p>
            </div>
          )}
        </aside>

        <div className={`${ thumbnail ? 'p-3 space-y-2' : 'p-4 sm:p-6 space-y-3.5' } flex - 1 flex flex - col justify - between`}>
          <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
            {safeData.summary && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#091138] border-b border-slate-200 pb-0.5 mb-1">
                  Profile
                </h4>
                <p className={`text - slate - 600 ${ thumbnail ? 'line-clamp-3' : '' } `}>{safeData.summary}</p>
              </section>
            )}
        <div className={`${thumbnail ? 'p-3 space-y-2.5' : 'p-5 sm:p-7 space-y-4'} flex-1 flex flex-col`}>
          {safeData.summary && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#091138] border-b border-slate-200 pb-0.5 mb-1.5">
                Profile
              </h4>
              <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
            </section>
          )}

            {experience.length > 0 && (
              <section>
                <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#091138] border-b border-slate-200 pb-0.5 mb-1.5">
                  Experience
                </h4>
                <div className={thumbnail ? 'space-y-1.5' : 'space-y-2.5'}>
                  {experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-baseline gap-1.5">
                        <span className="font-bold text-[#091138] truncate">{exp.title}</span>
                        <span className="text-slate-400 text-[0.84em] shrink-0">{exp.period}</span>
                      </div>
                      <p className="text-[#0284C7] font-semibold text-[0.9em]">{exp.company}</p>
                      <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-3.5">
                        {(thumbnail ? exp.bullets?.slice(0, 1) : exp.bullets)?.map((b, i) => (
                          <li key={i} className={thumbnail ? 'line-clamp-2' : ''}>{b}</li>
                        ))}
                      </ul>
          {experience.length > 0 && (
            <section>
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#091138] border-b border-slate-200 pb-0.5 mb-2">
                Experience
              </h4>
              <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                {experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline gap-1.5">
                      <span className="font-bold text-[#091138] truncate">{exp.title}</span>
                      <span className="text-slate-400 text-[0.84em] shrink-0">{exp.period}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
                    <p className="text-[#0284C7] font-semibold text-[0.9em]">{exp.company}</p>
                    <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-3.5">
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
            <section className="pt-2 border-t border-slate-100">
              <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#091138] mb-1">Projects</h4>
              {projects.map((proj, idx) => (
                <div key={idx}>
                  <span className="font-semibold text-[#091138]">{proj.name}</span>
                  <p className="text-slate-600">{proj.detail}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
                                                                                                            );
  }

                                                                                                            // Default: Modern Professional
                                                                                                            return (
                                                                                                            <div
                                                                                                              style={scaledRootStyle}
                                                                                                              className={`bg - white text - [#080D2B] w - full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full overflow-visible'} flex flex - col ${className = {`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${thumbnail
                                                                                                                  ? 'text-[8.5px] leading-[1.35]'
                                                                                                                  : compact
                                                                                                                    ? 'leading-[1.38]'
                                                                                                                    : 'leading-[1.5]'
                                                                                                                  } `
                                                                                                                }
      className={`bg-white text-[#080D2B] w-full ${thumbnail ? 'h-full overflow-hidden' : 'min-h-full flex-1 overflow-visible'} flex flex-col ${
                                                                                                              thumbnail ? 'text-[8.8px] leading-[1.38]' : compact ? 'leading-[1.42]' : 'leading-[1.56]'
                                                                                                            }`}
    >
                                                                                                            {/* Top Navy Header Band */}
                                                                                                            < header
                                                                                                              className={`bg-[#060B28] text-white relative overflow-hidden shrink-0 ${thumbnail ? 'px-3.5 py-2.5' : 'px-4 sm:px-5 py-3.5'
                                                                                                                } `
                                                                                                              }
                                                                                                              {/* Top Navy Header Band */}
      <header
                                                                                                              className={`bg-[#060B28] text-white relative overflow-hidden shrink-0 ${thumbnail ? 'px-3.5 py-2.5' : 'px-6 sm:px-7 py-5'
                                                                                                                }`}
                                                                                                            >
                                                                                                              <div className="absolute right-0 top-0 w-36 h-36 bg-gradient-to-bl from-[#7C3BFF]/35 via-[#268BFF]/25 to-transparent rounded-full blur-xl pointer-events-none" />
                                                                                                              <div className="relative z-10 flex justify-between items-center gap-3">
                                                                                                                <div className="flex items-center gap-3 min-w-0">
                                                                                                                  <ResumePhoto
                                                                                                                    src={safeData.photo}
                                                                                                                    alt={plainFullName}
                                                                                                                    thumbnail={thumbnail}
                                                                                                                    compact={compact}
                                                                                                                    className="ring-2 ring-[#5CE1FF]/70"
                                                                                                                  />
                                                                                                                  <div className="min-w-0">
                                                                                                                    <h3
                                                                                                                      className={`font-display font-bold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'
                                                                                                                        } `}
                                                                                                                    >
                                                                                                                      <h3 className={`font-display font-bold tracking-tight text-white truncate ${thumbnail ? 'text-[12.5px]' : 'text-[1.82em]'}`}>
                                                                                                                        {safeData.fullName}
                                                                                                                      </h3>
                                                                                                                      <p className="text-[#5CE1FF] font-medium mt-0.5 truncate">{safeData.role}</p>
                                                                                                                  </div>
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
                                                                                                            </header >
                                                                                                          </header>

                                                                                                          <div className={`${thumbnail ? 'p-3.5 space-y-2.5' : 'p-4 sm:p-5 space-y-3'} flex-1 flex flex-col justify-between`}>
                                                                                                            <div className="space-y-2.5">
                                                                                                              <div className={`${thumbnail ? 'p-3.5 space-y-2.5' : 'p-6 sm:p-7 space-y-4'} flex-1 flex flex-col`}>
                                                                                                                {safeData.summary && (
                                                                                                                  <section>
                                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1">
                                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1.5">
                                                                                                                        Professional Summary
                                                                                                                      </h4>
                                                                                                                      <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''} `}>{safeData.summary}</p>
                                                                                                                      <p className={`text-slate-600 ${thumbnail ? 'line-clamp-3' : ''}`}>{safeData.summary}</p>
                                                                                                                  </section>
                                                                                                                )}

                                                                                                                {experience.length > 0 && (
                                                                                                                  <section>
                                                                                                                    <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1.5">
                                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-2">
                                                                                                                        Experience
                                                                                                                      </h4>
                                                                                                                      <div className="space-y-2">
                                                                                                                        <div className={thumbnail ? 'space-y-2' : 'space-y-3'}>
                                                                                                                          {experience.map((exp, idx) => (
                                                                                                                            <div key={idx}>
                                                                                                                              <div className="flex justify-between items-baseline gap-2">
                                                                                                                                <span className="font-semibold text-[#080D2B] truncate">{exp.title}</span>
                                                                                                                                <span className="text-slate-500 text-[0.85em] shrink-0">{exp.period}</span>
                                                                                                                              </div>
                                                                                                                              <p className="text-slate-500 font-medium text-[0.9em]">{exp.company}</p>
                                                                                                                              <ul className="mt-0.5 space-y-0.5 text-slate-600 list-disc pl-3.5">
                                                                                                                                <ul className="mt-1 space-y-0.5 text-slate-600 list-disc pl-3.5">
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
                                                                                                                            <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] border-b border-slate-100 pb-0.5 mb-1.5">
                                                                                                                              Selected Projects
                                                                                                                            </h4>
                                                                                                                            <div className="space-y-1">
                                                                                                                              <div className="space-y-1.5">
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
                                                                                                                            <div className={`grid ${thumbnail ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 sm:grid-cols-2 gap-4'} pt-3 border-t border-slate-200/80`}>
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
                                                                                                                                  {skills.length > 0 && (
                                                                                                                                    <section>
                                                                                                                                      <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1.5">
                                                                                                                                        Skills
                                                                                                                                      </h4>
                                                                                                                                      <div className="flex flex-wrap gap-1.5">
                                                                                                                                        {skills.map((skill) => (
                                                                                                                                          <span
                                                                                                                                            key={skill}
                                                                                                                                            className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200/70 text-[#080D2B] font-medium text-[0.84em]"
                                                                                                                                          >
                                                                                                                                            {skill}
                                                                                                                                          </span>
                                                                                                                                        ))}
                                                                                                                                      </div>
                                                                                                                                    </section>
                                                                                                                                  )}
                                                                                                                                </div>

        {!thumbnail && certNames.length > 0 && (
                                                                                                                                <section className="pt-2 border-t border-slate-100">
                                                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                                                                                                                                    Skills
                                                                                                                                    Certifications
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
                                                                                                                                  <p className="text-slate-600">{certNames.join(' • ')}</p>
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
                                                                                                                            {!thumbnail &&
                                                                                                                              customSections.map((sec) => (
                                                                                                                                <section key={sec.keyId} className="pt-2 border-t border-slate-100">
                                                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-1">
                                                                                                                                    {sec.title}
                                                                                                                                  </h4>
                                                                                                                                  {Array.isArray(sec.items) && sec.items.length > 0 && (
                                                                                                                                    <ul className="space-y-1 text-slate-600 list-disc pl-4">
                                                                                                                                      {sec.items.map((item, idx) => (
                                                                                                                                        <li key={idx}>{item}</li>
                                                                                                                                      ))}
                                                                                                                                    </ul>
                                                                                                                                  )}
                                                                                                                                </section>
                                                                                                                              ))}

                                                                                                                            {!thumbnail &&
                                                                                                                              customSections.map((sec) => (
                                                                                                                                <section key={sec.keyId} className="pt-1.5 border-t border-slate-100">
                                                                                                                                  <h4 className="font-bold uppercase tracking-wider text-[0.75em] text-[#268BFF] mb-0.5">
                                                                                                                                    {sec.title}
                                                                                                                                  </h4>
                                                                                                                                  {Array.isArray(sec.items) && sec.items.length > 0 && (
                                                                                                                                    <ul className="space-y-0.5 text-slate-600 list-disc pl-3.5">
                                                                                                                                      {sec.items.map((item, idx) => (
                                                                                                                                        <li key={idx}>{item}</li>
                                                                                                                                      ))}
                                                                                                                                    </ul>
                                                                                                                                  )}
                                                                                                                                </section>
                                                                                                                              ))}

                                                                                                                            {!thumbnail && safeData.links && (
                                                                                                                              <div className="pt-1.5 border-t border-slate-100 flex items-center gap-1.5 text-[0.84em] text-slate-500">
                                                                                                                                <Globe className="w-3 h-3 text-[#7C3BFF]" />
                                                                                                                                <span>{safeData.links}</span>
                                                                                                                              </div>
                                                                                                                            )}
                                                                                                                            {!thumbnail && safeData.links && (
                                                                                                                              <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[0.84em] text-slate-500">
                                                                                                                                <Globe className="w-3 h-3 text-[#7C3BFF]" />
                                                                                                                                <span>{safeData.links}</span>
                                                                                                                              </div>
                                                                                                                            )}
                                                                                                                          </div>
                                                                                                                        </div>
    </div >
                                                                                                                    );
}
