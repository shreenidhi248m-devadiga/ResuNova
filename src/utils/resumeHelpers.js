import { RESUME_TEMPLATES } from '../data/templates';
import {
  COUNTRY_OPTIONS,
  shouldResetCityForSelection,
  shouldResetStateForCountry,
} from '../data/locations';
import {
  CUSTOM_FONT_GROUPS,
  CUSTOM_FONT_OPTIONS,
  resolveCustomFontFamily,
  resolveCustomFontMeta,
} from '../data/fonts';
import { stripRichText } from './richText';

export {
  COUNTRY_OPTIONS,
  CUSTOM_FONT_GROUPS,
  CUSTOM_FONT_OPTIONS,
  resolveCustomFontFamily,
  resolveCustomFontMeta,
  shouldResetCityForSelection,
  shouldResetStateForCountry,
};

export const CUSTOM_ACCENT_PRESETS = [
  { name: 'ResuNova Blue', color: '#268BFF' },
  { name: 'Royal Violet', color: '#743BFF' },
  { name: 'Emerald', color: '#059669' },
  { name: 'Midnight Slate', color: '#1E293B' },
  { name: 'Crimson', color: '#E11D48' },
  { name: 'Amber Gold', color: '#D97706' },
];

export const CUSTOM_BG_PRESETS = [
  { name: 'Pure White', color: '#FFFFFF' },
  { name: 'Soft Ivory', color: '#FFFBEB' },
  { name: 'Ice Blue', color: '#F0F7FF' },
  { name: 'Soft Lavender', color: '#F6F4FF' },
  { name: 'Mint Cream', color: '#ECFDF5' },
  { name: 'Warm Slate', color: '#F1F5F9' },
  { name: 'Midnight Navy', color: '#0B1442' },
];

export const FONT_SCALE_MIN = 0.75;
export const FONT_SCALE_MAX = 1.4;
export const FONT_SCALE_STEP = 0.05;

export const FONT_SIZE_PRESETS = [
  { id: 'small', label: 'Small', scale: 0.88 },
  { id: 'normal', label: 'Normal', scale: 1 },
  { id: 'large', label: 'Large', scale: 1.15 },
  { id: 'xl', label: 'XL', scale: 1.3 },
];

export function clampFontScale(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return 1;
  return Number(Math.max(FONT_SCALE_MIN, Math.min(FONT_SCALE_MAX, numeric)).toFixed(2));
}

export const DEFAULT_CUSTOM_STYLE = {
  accentColor: '#268BFF',
  backgroundColor: '#FFFFFF',
  fontFamily: 'inter',
  fontScale: 1,
  headerStyle: 'banner',
  spacing: 'normal',
};

export const DEFAULT_SECTION_VISIBILITY = {
  summary: true,
  experience: true,
  projects: true,
  education: true,
  skills: true,
  certifications: true,
};

/**
 * Creates a clean blank resume data payload prefilled with user contact info when available.
 */
export function createBlankResumeData(user, profile) {
  const formattedName =
    profile?.fullName?.trim() ||
    (user?.name ? formatDisplayName(user.name, user.email) : '');
  return {
    fullName: formattedName,
    role: profile?.headline?.trim() || '',
    email: profile?.email?.trim() || user?.email || '',
    phone: sanitizePhoneInput(profile?.phone || ''),
    country: profile?.country || '',
    state: profile?.state || '',
    city: profile?.city || '',
    location: profile?.location || '',
    links: formatSocialLinksString(profile?.socialLinks, profile?.links || ''),
    socialLinks: parseSocialLinks(profile?.socialLinks, profile?.links || ''),
    photo: profile?.photo || '',
    summary: '',
    experience: [],
    education: {
      degree: profile?.education?.[0]?.degree || '',
      school: profile?.education?.[0]?.school || '',
      year: '',
    },
    skills: Array.isArray(profile?.skills) ? [...profile.skills] : [],
    projects: [],
    certifications: [],
    customStyle: { ...DEFAULT_CUSTOM_STYLE },
    visibleSections: { ...DEFAULT_SECTION_VISIBILITY },
    customSections: [],
  };
}

/**
 * Creates a customizable resume configured with user-selected layout, colors, fonts,
 * visible sections, and custom sections.
 */
export function createCustomResumeData(user, profile, customConfig = {}) {
  const base = createBlankResumeData(user, profile);
  const style = {
    ...DEFAULT_CUSTOM_STYLE,
    ...(customConfig.customStyle || {}),
  };
  const visibleSections = {
    ...DEFAULT_SECTION_VISIBILITY,
    ...(customConfig.visibleSections || {}),
  };
  const customSections = Array.isArray(customConfig.customSections)
    ? customConfig.customSections.map((sec, idx) => ({
        id: sec.id || `custom-sec-${Date.now()}-${idx}`,
        title: String(sec.title || 'Custom Section').trim() || 'Custom Section',
        items: Array.isArray(sec.items) && sec.items.length > 0
          ? sec.items
          : ['Add your details for this section.'],
      }))
    : [];

  return {
    ...base,
    summary: visibleSections.summary ? base.summary : '',
    experience:
      Array.isArray(profile?.experience) && profile.experience.length > 0
        ? profile.experience.map((exp) => ({
            title: exp.title || 'Role Title',
            company: exp.company || 'Organization',
            period: exp.period || '2024 – Present',
            bullets: Array.isArray(exp.bullets) && exp.bullets.length > 0
              ? exp.bullets
              : ['Key achievement or project impact.'],
          }))
        : [],
    projects:
      Array.isArray(profile?.projects) && profile.projects.length > 0
        ? profile.projects.map((p) => ({
            name: p.name || 'Project Name',
            detail: p.detail || '',
          }))
        : [],
    certifications: Array.isArray(profile?.certifications) ? [...profile.certifications] : [],
    customStyle: style,
    visibleSections,
    customSections,
  };
}

/**
 * Creates resume data cloned from a template sample, optionally overriding owner identity.
 */
export function createTemplateResumeData(templateId, user, profile) {
  const tpl = RESUME_TEMPLATES.find((item) => item.id === templateId) || RESUME_TEMPLATES[0];
  const sample = structuredClone(tpl.sample);
  const formattedName =
    profile?.fullName?.trim() ||
    (user?.name ? formatDisplayName(user.name, user.email) : '');
  const mergedLinks = profile?.links || (Array.isArray(profile?.socialLinks) ? formatSocialLinksString(profile.socialLinks) : '') || sample.links || '';
  return {
    ...sample,
    photo: profile?.photo || sample.photo || '',
    links: mergedLinks,
    socialLinks: parseSocialLinks(
      profile?.links || (Array.isArray(profile?.socialLinks) && profile.socialLinks.length > 0)
        ? profile?.socialLinks
        : sample.socialLinks,
      mergedLinks,
    ),
    certifications: Array.isArray(sample.certifications) ? sample.certifications : [],
    customStyle: { ...DEFAULT_CUSTOM_STYLE, accentColor: tpl.accentColor },
    visibleSections: { ...DEFAULT_SECTION_VISIBILITY },
    customSections: [],
    ...(formattedName ? { fullName: formattedName } : {}),
    ...(profile?.email?.trim() || user?.email ? { email: profile?.email?.trim() || user.email } : {}),
  };
}

/**
 * Calculates real completeness percentage and itemized checks for a single resume object.
 */
export function calculateResumeProgress(data) {
  const safe = data || {};
  const experience = Array.isArray(safe.experience) ? safe.experience : [];
  const skills = Array.isArray(safe.skills) ? safe.skills : [];
  const projects = Array.isArray(safe.projects) ? safe.projects : [];
  const certifications = Array.isArray(safe.certifications) ? safe.certifications : [];
  const education = safe.education || {};

  const cleanName = stripRichText(safe.fullName).trim();
  const cleanSummary = stripRichText(safe.summary).trim();

  const checks = [
    {
      key: 'contact',
      label: 'Contact information',
      pass: Boolean(cleanName && safe.email?.trim() && (safe.phone?.trim() || safe.location?.trim())),
      pts: 20,
    },
    {
      key: 'summary',
      label: 'Professional summary',
      pass: cleanSummary.length >= 35,
      pts: 15,
    },
    {
      key: 'experience',
      label: 'Experience',
      pass: experience.some((e) => Boolean(stripRichText(e?.title).trim() && stripRichText(e?.company).trim())),
      pts: 20,
    },
    {
      key: 'education',
      label: 'Education',
      pass: Boolean(stripRichText(education.degree).trim() && stripRichText(education.school).trim()),
      pts: 15,
    },
    {
      key: 'skills',
      label: 'Skills',
      pass: skills.length >= 3,
      pts: 15,
    },
    {
      key: 'projects',
      label: 'Projects',
      pass: projects.some((p) => Boolean(stripRichText(p?.name).trim())),
      pts: 10,
    },
    {
      key: 'certifications',
      label: 'Certifications',
      pass: certifications.some((c) => Boolean(c?.name?.trim() || (typeof c === 'string' && c.trim()))),
      pts: 5,
    },
  ];

  const score = checks.reduce((sum, item) => sum + (item.pass ? item.pts : 0), 0);
  const completedCount = checks.filter((item) => item.pass).length;

  return {
    score,
    completedCount,
    totalCount: checks.length,
    checks,
    missing: checks.filter((item) => !item.pass),
  };
}

/**
 * Calculates profile completion from actual user profile fields across the 6 core sections.
 */
export function calculateProfileProgress(profile, latestResume) {
  const p = profile || {};
  const r = latestResume?.data || {};

  const fullName = p.fullName?.trim() || r.fullName?.trim();
  const email = p.email?.trim() || r.email?.trim();
  const phoneOrLocation = p.phone?.trim() || p.location?.trim() || r.phone?.trim() || r.location?.trim();

  const educationList = Array.isArray(p.education) ? p.education : [];
  const hasProfileEdu = educationList.some((ed) => Boolean(ed?.degree?.trim() && ed?.school?.trim()));
  const hasResumeEdu = Boolean(r.education?.degree?.trim() && r.education?.school?.trim());

  const profileSkills = Array.isArray(p.skills) ? p.skills : [];
  const resumeSkills = Array.isArray(r.skills) ? r.skills : [];

  const profileProjects = Array.isArray(p.projects) ? p.projects : [];
  const resumeProjects = Array.isArray(r.projects) ? r.projects : [];

  const profileExp = Array.isArray(p.experience) ? p.experience : [];
  const resumeExp = Array.isArray(r.experience) ? r.experience : [];

  const profileCerts = Array.isArray(p.certifications) ? p.certifications : [];
  const resumeCerts = Array.isArray(r.certifications) ? r.certifications : [];

  const sections = [
    {
      key: 'contact',
      label: 'Contact information',
      completed: Boolean(fullName && email && phoneOrLocation),
      hint: 'Add your name, email, and phone or location',
    },
    {
      key: 'education',
      label: 'Education',
      completed: hasProfileEdu || hasResumeEdu,
      hint: 'Add your degree and institution',
    },
    {
      key: 'skills',
      label: 'Skills',
      completed: profileSkills.length >= 3 || resumeSkills.length >= 3,
      hint: 'List at least 3 key skills',
    },
    {
      key: 'projects',
      label: 'Projects',
      completed:
        profileProjects.some((item) => Boolean(item?.name?.trim())) ||
        resumeProjects.some((item) => Boolean(item?.name?.trim())),
      hint: 'Highlight at least 1 relevant project',
    },
    {
      key: 'experience',
      label: 'Experience',
      completed:
        profileExp.some((item) => Boolean(item?.title?.trim())) ||
        resumeExp.some((item) => Boolean(item?.title?.trim())),
      hint: 'Add work, internship, or leadership experience',
    },
    {
      key: 'certifications',
      label: 'Certifications',
      completed:
        profileCerts.some((item) => Boolean(item?.name?.trim() || (typeof item === 'string' && item.trim()))) ||
        resumeCerts.some((item) => Boolean(item?.name?.trim() || (typeof item === 'string' && item.trim()))),
      hint: 'Include certifications or credentials',
    },
  ];

  const completedCount = sections.filter((s) => s.completed).length;
  const percentage = Math.round((completedCount / sections.length) * 100);

  return {
    percentage,
    completedCount,
    totalCount: sections.length,
    sections,
    missingSections: sections.filter((s) => !s.completed),
  };
}

/**
 * Deterministic client-side resume structure & readability analyzer.
 */
export function analyzeResumeData(data) {
  const safe = data || {};
  const progress = calculateResumeProgress(safe);
  const experience = Array.isArray(safe.experience) ? safe.experience : [];
  const skills = Array.isArray(safe.skills) ? safe.skills : [];
  const projects = Array.isArray(safe.projects) ? safe.projects : [];
  const allBullets = experience.flatMap((exp) => (Array.isArray(exp.bullets) ? exp.bullets : []));

  const cleanFullName = stripRichText(safe.fullName);
  const cleanRole = stripRichText(safe.role);
  const cleanSummary = stripRichText(safe.summary);
  const cleanBullets = allBullets.map((b) => stripRichText(b));
  const cleanProjects = projects.map((p) => `${stripRichText(p.name)} ${stripRichText(p.detail)}`);

  const wordCount = [
    cleanFullName,
    cleanRole,
    cleanSummary,
    stripRichText(safe.education?.degree),
    stripRichText(safe.education?.school),
    ...cleanBullets,
    ...cleanProjects,
    ...skills,
  ]
    .filter(Boolean)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const hasMetrics = cleanBullets.some((b) => /\d+%|\d+\+|\$\d+|\d+x|\b\d{2,}\b/i.test(b));
  const hasActionVerbs = cleanBullets.some((b) =>
    /^(built|led|designed|developed|implemented|created|improved|launched|managed|analyzed|coordinated|optimized|standardized|maintained|hosted|reviewed|wrote)/i.test(
      b.trim(),
    ),
  );

  const findings = [
    {
      id: 'contact',
      title: 'Contact & Identity Completeness',
      status: progress.checks.find((c) => c.key === 'contact')?.pass ? 'pass' : 'warning',
      detail: progress.checks.find((c) => c.key === 'contact')?.pass
        ? 'Full name, email, and location/phone are clearly present.'
        : 'Add complete contact details (name, email, phone or location) so recruiters can reach you.',
    },
    {
      id: 'summary',
      title: 'Summary Clarity & Length',
      status: cleanSummary.trim().length >= 60 ? 'pass' : 'warning',
      detail:
        cleanSummary.trim().length >= 60
          ? `Strong summary length (${cleanSummary.trim().length} characters).`
          : 'Expand your professional summary to 2–3 concise sentences tailored to your target role.',
    },
    {
      id: 'bullets',
      title: 'Action Verbs in Experience Bullets',
      status: allBullets.length > 0 && hasActionVerbs ? 'pass' : 'warning',
      detail:
        allBullets.length === 0
          ? 'No experience bullets found yet. Add bullet points describing your impact.'
          : hasActionVerbs
            ? 'Experience bullets lead with clear action verbs.'
            : 'Start experience bullets with strong action verbs (e.g., Built, Led, Designed, Optimized).',
    },
    {
      id: 'metrics',
      title: 'Quantified Outcomes & Metrics',
      status: hasMetrics ? 'pass' : 'info',
      detail: hasMetrics
        ? 'Includes measurable numbers or scope indicators.'
        : 'Consider adding numbers (%, users, team size, time saved) to strengthen impact.',
    },
    {
      id: 'skills',
      title: 'ATS Keyword & Skills Coverage',
      status: skills.length >= 5 ? 'pass' : skills.length >= 3 ? 'info' : 'warning',
      detail:
        skills.length >= 5
          ? `${skills.length} relevant skills listed for ATS keyword matching.`
          : `Currently ${skills.length} skill(s) listed. Aim for 5–8 focused technical or domain skills.`,
    },
    {
      id: 'length',
      title: 'Overall Document Density',
      status: wordCount >= 90 && wordCount <= 550 ? 'pass' : 'info',
      detail:
        wordCount < 90
          ? `Currently ${wordCount} words. Add more project or experience detail for a balanced one-page resume.`
          : wordCount > 550
            ? `Currently ${wordCount} words. Trim older bullets to keep your one-page layout scannable.`
            : `Balanced content density (${wordCount} words) suited for a clean single-page resume.`,
    },
  ];

  const passCount = findings.filter((f) => f.status === 'pass').length;
  const infoCount = findings.filter((f) => f.status === 'info').length;
  const overallScore = Math.round(((passCount + infoCount * 0.5) / findings.length) * 100);

  return {
    overallScore,
    wordCount,
    bulletCount: allBullets.length,
    skillCount: skills.length,
    findings,
  };
}

/**
 * Formats an ISO timestamp into a clean human-readable date or relative string.
 */
export function formatRelativeDate(isoString) {
  if (!isoString) return 'Never';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown';

  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 45) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatShortDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Formats a raw username or email prefix (e.g. "alex.morgan") into a clean display name ("Alex Morgan").
 */
export function formatDisplayName(rawName, email) {
  const source = (rawName || email?.split('@')[0] || 'there').trim();
  const cleaned = source.replace(/[._-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'there';
  return cleaned
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/**
 * Keeps numeric digits only, capped at 10 digits for phone fields.
 */
export function sanitizePhoneInput(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

/**
 * Strips numeric digits from place names such as City or Country.
 */
export function sanitizePlaceInput(value) {
  return String(value || '').replace(/\d/g, '');
}

export function splitLocationParts(location, explicitCity, explicitCountry, explicitState) {
  if (
    typeof explicitCity === 'string' ||
    typeof explicitCountry === 'string' ||
    typeof explicitState === 'string'
  ) {
    return {
      city: sanitizePlaceInput(explicitCity || ''),
      state: sanitizePlaceInput(explicitState || ''),
      country: sanitizePlaceInput(explicitCountry || ''),
    };
  }
  const parts = sanitizePlaceInput(location || '')
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return { city: '', state: '', country: '' };
  }
  if (parts.length === 1) {
    return { city: parts[0], state: '', country: '' };
  }
  if (parts.length === 2) {
    return { city: parts[0], state: '', country: parts[1] };
  }
  return {
    city: parts[0],
    state: parts[1],
    country: parts.slice(2).join(', '),
  };
}

export function combineLocationParts(city, stateOrCountry, maybeCountry) {
  const parts =
    maybeCountry !== undefined
      ? [city, stateOrCountry, maybeCountry]
      : [city, stateOrCountry];
  return parts
    .map((part) => sanitizePlaceInput(part).trim())
    .filter(Boolean)
    .join(', ');
}

/**
 * Reads an image File, center-crops & resizes it to a compact square portrait data URL
 * so it stores cleanly in localStorage and exports reliably to PDF.
 */
export function processResumePhotoFile(file, maxSize = 320) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const sx = Math.max(0, (img.width - side) / 2);
        const sy = Math.max(0, (img.height - side) / 2);
        const target = Math.min(maxSize, side);

        const canvas = document.createElement('canvas');
        canvas.width = target;
        canvas.height = target;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, target, target);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, target, target);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Reads a certificate image File, preserving its natural aspect ratio and resizing
 * cleanly so multiple certificate photos store reliably in localStorage.
 */
export function processCertificatePhotoFile(file, maxDimension = 960) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Please select valid image files (PNG, JPG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected certificate image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted certificate image file.'));
      img.onload = () => {
        const largest = Math.max(img.width, img.height);
        const scale = largest > maxDimension ? maxDimension / largest : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const SOCIAL_PLATFORM_OPTIONS = [
  { id: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/yourname' },
  { id: 'github', label: 'GitHub', placeholder: 'github.com/username' },
  { id: 'portfolio', label: 'Portfolio / Website', placeholder: 'yourwebsite.com' },
  { id: 'x', label: 'X / Twitter', placeholder: 'x.com/handle' },
  { id: 'instagram', label: 'Instagram', placeholder: 'instagram.com/username' },
  { id: 'behance', label: 'Behance', placeholder: 'behance.net/username' },
  { id: 'dribbble', label: 'Dribbble', placeholder: 'dribbble.com/username' },
  { id: 'youtube', label: 'YouTube', placeholder: 'youtube.com/@handle' },
  { id: 'other', label: 'Other Link', placeholder: 'https://...' },
];

export function inferSocialPlatform(url = '') {
  const lower = String(url).toLowerCase();
  if (lower.includes('linkedin.')) return 'linkedin';
  if (lower.includes('github.')) return 'github';
  if (lower.includes('x.com') || lower.includes('twitter.')) return 'x';
  if (lower.includes('instagram.')) return 'instagram';
  if (lower.includes('behance.')) return 'behance';
  if (lower.includes('dribbble.')) return 'dribbble';
  if (lower.includes('youtube.') || lower.includes('youtu.be')) return 'youtube';
  if (lower) return 'portfolio';
  return 'linkedin';
}

export function stripUrlProtocolForDisplay(url = '') {
  return String(url || '')
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/+$/, '');
}

/**
 * Normalizes social media links from structured array or legacy `' • '`-separated string.
 */
export function parseSocialLinks(socialLinks, linksString = '') {
  if (Array.isArray(socialLinks)) {
    return socialLinks.map((item, idx) => {
      const url = typeof item === 'string' ? item : String(item?.url || '');
      const platform =
        (typeof item === 'object' && item?.platform) || inferSocialPlatform(url);
      return {
        id: (typeof item === 'object' && item?.id) || `social-${idx}-${platform}`,
        platform,
        url,
      };
    });
  }

  const raw = String(linksString || '').trim();
  if (!raw) return [];
  return raw
    .split(/\s*[•|\n]\s*|\s*,\s*/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((url, idx) => {
      const platform = inferSocialPlatform(url);
      return {
        id: `social-${idx}-${platform}`,
        platform,
        url,
      };
    });
}

/**
 * Formats non-empty social links into a clean display string used across templates.
 */
export function formatSocialLinksString(socialLinks, fallbackLinks = '') {
  if (Array.isArray(socialLinks)) {
    return socialLinks
      .map((item) => stripUrlProtocolForDisplay(typeof item === 'string' ? item : item?.url))
      .filter(Boolean)
      .join(' • ');
  }
  return String(fallbackLinks || '')
    .split(/\s*[•|\n]\s*/)
    .map((part) => stripUrlProtocolForDisplay(part))
    .filter(Boolean)
    .join(' • ');
}
