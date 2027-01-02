import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Camera,
  Check,
  ChevronDown,
  Download,
  FileDown,
  FolderKanban,
  Globe,
  GraduationCap,
  LayoutTemplate,
  Printer,
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Save,
  Upload,
  User,
  X,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { ResumeDocument } from '../components/ResumeDocument';
import { ResuNovaLogo } from '../components/ResuNovaLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { useResumeWorkspace } from '../context/ResumeWorkspaceContext';
import { SectionHeroBanner } from '../components/dashboard/SectionHeroBanner';
import { DegreeSearchInput } from '../components/DegreeSearchInput';
import { CustomResumeStudioPanel } from '../components/CustomResumeStudioPanel';
import { FontSizeControl } from '../components/FontSizeControl';
import { RichWordInput } from '../components/RichWordInput';
import { WordMiniToolbar, WordRibbonToolbar } from '../components/WordFormatBar';
import {
  DEFAULT_WORD_FORMAT,
  applyFormatToHtmlByOffsets,
  createRangeFromCharacterOffsets,
  getCharacterOffsetsInRoot,
  joinFormattedLines,
  readFormatFromRange,
  splitFormattedLines,
  stripRichText,
} from '../utils/richText';
import {
  CitySearchInput,
  CountrySearchInput,
  StateSearchInput,
} from '../components/LocationPickers';
import { SocialLinksEditor } from '../components/SocialLinksEditor';
import { exportResumeElementToPdf } from '../utils/pdfExport';
import {
  DEFAULT_CUSTOM_STYLE,
  DEFAULT_SECTION_VISIBILITY,
  calculateResumeProgress,
  combineLocationParts,
  createCustomResumeData,
  createTemplateResumeData,
  formatDisplayName,
  processResumePhotoFile,
  sanitizePhoneInput,
  shouldResetCityForSelection,
  shouldResetStateForCountry,
  splitLocationParts,
} from '../utils/resumeHelpers';

export function BuilderPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    resumes,
    profile,
    createResume,
    updateResume,
    toggleResumeComplete,
    recordResumeExport,
  } = useResumeWorkspace();
  const [searchParams, setSearchParams] = useSearchParams();

  const resumeIdParam = searchParams.get('resumeId');
  const existingResume = useMemo(
    () => resumes.find((r) => r.id === resumeIdParam) || null,
    [resumes, resumeIdParam],
  );

  const initialTemplateId =
    existingResume?.templateId ||
    searchParams.get('template') ||
    RESUME_TEMPLATES[0].id;
  const isInitialCustom = initialTemplateId === 'custom';
  const matchedTemplate =
    RESUME_TEMPLATES.find((t) => t.id === initialTemplateId) || RESUME_TEMPLATES[0];

  const [activeResumeId, setActiveResumeId] = useState(existingResume?.id || null);
  const [resumeTitle, setResumeTitle] = useState(
    () =>
      existingResume?.title ||
      (isInitialCustom ? 'Custom Resume' : `${matchedTemplate.name} Resume`),
  );
  const [templateId, setTemplateId] = useState(isInitialCustom ? 'custom' : matchedTemplate.id);
  const [resume, setResume] = useState(() =>
    existingResume
      ? structuredClone(existingResume.data)
      : isInitialCustom
        ? createCustomResumeData(user, profile)
        : createTemplateResumeData(matchedTemplate.id, user, profile),
  );
  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState('');
  const [newCustomSectionTitle, setNewCustomSectionTitle] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const autoSaveTimerRef = useRef(null);
  const printTriggeredRef = useRef(false);
  const exportMenuRef = useRef(null);
  const previewSheetRef = useRef(null);
  const photoInputRef = useRef(null);
  const activeEditorSelectionRef = useRef(null);
  const [wordSelection, setWordSelection] = useState(null);

  const computeMiniBarCoords = useCallback((rect) => {
    if (!rect) return { top: 90, left: 20 };
    const barW = Math.min(356, window.innerWidth - 16);
    const barH = 90;
    const margin = 8;
    let left = rect.left + rect.width / 2 - barW / 2;
    left = Math.max(margin, Math.min(window.innerWidth - barW - margin, left));
    let top = rect.top - barH - 10;
    if (top < margin) {
      top = Math.min(window.innerHeight - barH - margin, rect.bottom + 10);
    }
    return { top, left };
  }, []);

  const readResumePath = useCallback((sourceResume, pathStr) => {
    const parts = String(pathStr || '').split('.');
    if (parts[0] === 'fullName') return sourceResume.fullName || '';
    if (parts[0] === 'role') return sourceResume.role || '';
    if (parts[0] === 'summary') return sourceResume.summary || '';
    if (parts[0] === 'education') return sourceResume.education?.[parts[1]] || '';
    if (parts[0] === 'experience') {
      const idx = Number(parts[1]);
      const item = sourceResume.experience?.[idx];
      if (!item) return '';
      if (parts[2] === 'bullets') return item.bullets?.[Number(parts[3])] || '';
      return item[parts[2]] || '';
    }
    if (parts[0] === 'projects') {
      const idx = Number(parts[1]);
      return sourceResume.projects?.[idx]?.[parts[2]] || '';
    }
    if (parts[0] === 'customSections') {
      const idx = Number(parts[1]);
      const sec = sourceResume.customSections?.[idx];
      if (!sec) return '';
      if (parts[2] === 'items') return sec.items?.[Number(parts[3])] || '';
      return sec[parts[2]] || '';
    }
    return '';
  }, []);

  const writeResumePath = useCallback((prevResume, pathStr, nextVal) => {
    const parts = String(pathStr || '').split('.');
    if (parts[0] === 'fullName') return { ...prevResume, fullName: nextVal };
    if (parts[0] === 'role') return { ...prevResume, role: nextVal };
    if (parts[0] === 'summary') return { ...prevResume, summary: nextVal };
    if (parts[0] === 'education') {
      return {
        ...prevResume,
        education: { ...(prevResume.education || {}), [parts[1]]: nextVal },
      };
    }
    if (parts[0] === 'experience') {
      const idx = Number(parts[1]);
      const nextExp = [...(prevResume.experience || [])];
      if (!nextExp[idx]) return prevResume;
      if (parts[2] === 'bullets') {
        const nextBullets = [...(nextExp[idx].bullets || [])];
        nextBullets[Number(parts[3])] = nextVal;
        nextExp[idx] = { ...nextExp[idx], bullets: nextBullets };
      } else {
        nextExp[idx] = { ...nextExp[idx], [parts[2]]: nextVal };
      }
      return { ...prevResume, experience: nextExp };
    }
    if (parts[0] === 'projects') {
      const idx = Number(parts[1]);
      const nextProj = [...(prevResume.projects || [])];
      if (!nextProj[idx]) return prevResume;
      nextProj[idx] = { ...nextProj[idx], [parts[2]]: nextVal };
      return { ...prevResume, projects: nextProj };
    }
    if (parts[0] === 'customSections') {
      const idx = Number(parts[1]);
      const nextSecs = [...(prevResume.customSections || [])];
      if (!nextSecs[idx]) return prevResume;
      if (parts[2] === 'items') {
        const nextItems = [...(nextSecs[idx].items || [])];
        nextItems[Number(parts[3])] = nextVal;
        nextSecs[idx] = { ...nextSecs[idx], items: nextItems };
      } else {
        nextSecs[idx] = { ...nextSecs[idx], [parts[2]]: nextVal };
      }
      return { ...prevResume, customSections: nextSecs };
    }
    return prevResume;
  }, []);

  const handleEditorWordSelection = useCallback(
    (session, ownerEl) => {
      if (!session) {
        if (activeEditorSelectionRef.current?.ownerEl === ownerEl) {
          activeEditorSelectionRef.current = null;
          setWordSelection((prev) => (prev?.source === 'editor' ? null : prev));
        }
        return;
      }
      activeEditorSelectionRef.current = session;
      const coords = computeMiniBarCoords(session.rect);
      setWordSelection({
        source: 'editor',
        top: coords.top,
        left: coords.left,
        selectedText: session.selectedText,
        format: session.format || DEFAULT_WORD_FORMAT,
      });
    },
    [computeMiniBarCoords],
  );

  const handlePreviewSelection = useCallback(() => {
    const sheetEl = previewSheetRef.current;
    if (!sheetEl) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      setWordSelection((prev) => (prev?.source === 'preview' ? null : prev));
      return;
    }
    const range = sel.getRangeAt(0);
    const text = range.toString().trim();
    if (range.collapsed || !text || !sheetEl.contains(range.commonAncestorContainer)) {
      setWordSelection((prev) => (prev?.source === 'preview' ? null : prev));
      return;
    }

    const startEl =
      range.startContainer.nodeType === 3
        ? range.startContainer.parentElement
        : range.startContainer;
    const endEl =
      range.endContainer.nodeType === 3
        ? range.endContainer.parentElement
        : range.endContainer;
    const pathEl = startEl?.closest?.('[data-rn-path]');
    if (!pathEl || !endEl || !pathEl.contains(endEl)) {
      setWordSelection((prev) => (prev?.source === 'preview' ? null : prev));
      return;
    }

    const offsets = getCharacterOffsetsInRoot(pathEl, range);
    if (!offsets || offsets.start >= offsets.end) return;

    const rect = range.getBoundingClientRect();
    const coords = computeMiniBarCoords(rect);
    const format = readFormatFromRange(range, pathEl);
    activeEditorSelectionRef.current = null;

    setWordSelection({
      source: 'preview',
      path: pathEl.getAttribute('data-rn-path'),
      startOffset: offsets.start,
      endOffset: offsets.end,
      top: coords.top,
      left: coords.left,
      selectedText: text,
      format,
    });
  }, [computeMiniBarCoords]);

  const handleApplyWordFormat = useCallback(
    (action) => {
      if (!wordSelection) return;

      if (wordSelection.source === 'editor' && activeEditorSelectionRef.current?.applyFormat) {
        const res = activeEditorSelectionRef.current.applyFormat(action);
        if (res) {
          const coords = computeMiniBarCoords(res.rect);
          setWordSelection((prev) =>
            prev
              ? {
                ...prev,
                top: res.rect ? coords.top : prev.top,
                left: res.rect ? coords.left : prev.left,
                selectedText: res.selectedText || prev.selectedText,
                format: res.format || prev.format,
              }
              : null,
          );
        }
        return;
      }

      if (wordSelection.source === 'preview' && wordSelection.path) {
        const { path, startOffset, endOffset } = wordSelection;
        const currentHtml = readResumePath(resume, path);
        const { html, format: nextFmt } = applyFormatToHtmlByOffsets(
          currentHtml,
          startOffset,
          endOffset,
          action,
          { multiline: path === 'summary' },
        );
        setResume((prev) => writeResumePath(prev, path, html));

        requestAnimationFrame(() => {
          const sheetEl = previewSheetRef.current;
          if (!sheetEl) return;
          const targetEl = sheetEl.querySelector(`[data-rn-path="${path}"]`);
          if (!targetEl) return;
          const nextRange = createRangeFromCharacterOffsets(
            targetEl,
            startOffset,
            endOffset,
          );
          if (nextRange) {
            const sel = window.getSelection();
            if (sel) {
              sel.removeAllRanges();
              sel.addRange(nextRange);
            }
            const rect = nextRange.getBoundingClientRect();
            const coords = computeMiniBarCoords(rect);
            setWordSelection((prev) =>
              prev
                ? {
                  ...prev,
                  top: coords.top,
                  left: coords.left,
                  format: nextFmt,
                }
                : null,
            );
          } else {
            setWordSelection((prev) => (prev ? { ...prev, format: nextFmt } : null));
          }
        });
      }
    },
    [computeMiniBarCoords, readResumePath, resume, wordSelection, writeResumePath],
  );

  const handleDocumentAlignChange = useCallback((align) => {
    setResume((prev) => ({
      ...prev,
      customStyle: {
        ...DEFAULT_CUSTOM_STYLE,
        ...(prev.customStyle || {}),
        textAlign: align,
      },
    }));
  }, []);

  useEffect(() => {
    if (!wordSelection) return undefined;
    const handleOutside = (e) => {
      if (e.target.closest?.('[role="toolbar"], .rich-word-editor, [data-rn-path]')) {
        return;
      }
      activeEditorSelectionRef.current = null;
      setWordSelection(null);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [wordSelection]);

  useEffect(() => {
    if (!exportMenuOpen) return;
    const handleOutside = (e) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setExportMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setExportMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [exportMenuOpen]);

  // Sync when navigating between resumeId query params
  useEffect(() => {
    if (resumeIdParam && existingResume && resumeIdParam !== activeResumeId) {
      setActiveResumeId(existingResume.id);
      setResumeTitle(existingResume.title);
      setTemplateId(existingResume.templateId);
      setResume(structuredClone(existingResume.data));
    }
  }, [resumeIdParam, existingResume, activeResumeId]);

  // Auto-save edits back to saved resume in workspace
  useEffect(() => {
    if (!activeResumeId) return;
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }
    autoSaveTimerRef.current = setTimeout(() => {
      updateResume(
        activeResumeId,
        {
          title: resumeTitle.trim() || 'Untitled Resume',
          templateId,
          data: resume,
        },
        { logUpdate: false },
      );
    }, 450);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [activeResumeId, resumeTitle, templateId, resume, updateResume]);

  // Support automatic print trigger from Preview modal Export button
  useEffect(() => {
    if (searchParams.get('print') === '1' && !printTriggeredRef.current) {
      printTriggeredRef.current = true;
      const timer = setTimeout(() => {
        window.print();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  const handleSaveToWorkspace = () => {
    const cleanTitle = resumeTitle.trim() || 'Untitled Resume';
    if (activeResumeId) {
      updateResume(activeResumeId, {
        title: cleanTitle,
        templateId,
        data: resume,
      });
      setSaveNotice('Saved changes to your workspace.');
    } else {
      const created = createResume({
        title: cleanTitle,
        templateId,
        mode: 'template',
        initialData: resume,
      });
      setActiveResumeId(created.id);
      setSearchParams({ resumeId: created.id }, { replace: true });
      setSaveNotice('Saved to My Resumes.');
    }
    setTimeout(() => setSaveNotice(''), 2500);
  };

  const handleTemplateSwitch = (id) => {
    setTemplateId(id);
    if (activeResumeId) {
      setSearchParams({ resumeId: activeResumeId }, { replace: true });
    } else {
      setSearchParams({ template: id }, { replace: true });
    }
  };

  const handleFieldChange = (field, value) => {
    setResume((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setPhotoError('');
    try {
      const dataUrl = await processResumePhotoFile(file);
      setResume((prev) => ({ ...prev, photo: dataUrl }));
    } catch (err) {
      setPhotoError(err?.message || 'Unable to process this image.');
    }
  };

  const handleRemovePhoto = () => {
    setPhotoError('');
    setResume((prev) => ({ ...prev, photo: '' }));
  };

  const handleEducationChange = (field, value) => {
    setResume((prev) => ({
      ...prev,
      education: { ...prev.education, [field]: value },
    }));
  };

  const handleExperienceChange = (idx, field, value) => {
    setResume((prev) => {
      const next = [...prev.experience];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, experience: next };
    });
  };

  const handleBulletChange = (expIdx, text) => {
    const bullets = splitFormattedLines(text).filter((line) => stripRichText(line).trim() !== '');
    handleExperienceChange(expIdx, 'bullets', bullets);
  };

  const handleAddExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          title: 'Role Title',
          company: 'Organization',
          period: '2025 – Present',
          bullets: ['Key responsibility or project outcome.'],
        },
      ],
    }));
  };

  const handleRemoveExperience = (idx) => {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== idx),
    }));
  };

  const handleAddProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...(Array.isArray(prev.projects) ? prev.projects : []),
        { name: 'Project Name', detail: 'Brief summary of impact and stack used.' },
      ],
    }));
  };

  const handleProjectChange = (idx, field, value) => {
    setResume((prev) => {
      const next = [...(Array.isArray(prev.projects) ? prev.projects : [])];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, projects: next };
    });
  };

  const handleRemoveProject = (idx) => {
    setResume((prev) => ({
      ...prev,
      projects: (Array.isArray(prev.projects) ? prev.projects : []).filter((_, i) => i !== idx),
    }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (!trimmed || resume.skills.includes(trimmed)) return;
    setResume((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    const trimmed = newCert.trim();
    if (!trimmed) return;
    const current = Array.isArray(resume.certifications) ? resume.certifications : [];
    setResume((prev) => ({
      ...prev,
      certifications: [...current, { name: trimmed }],
    }));
    setNewCert('');
  };

  const handleRemoveCert = (idx) => {
    const current = Array.isArray(resume.certifications) ? resume.certifications : [];
    setResume((prev) => ({
      ...prev,
      certifications: current.filter((_, i) => i !== idx),
    }));
  };

  const handleFontScaleChange = (nextScale) => {
    setResume((prev) => ({
      ...prev,
      customStyle: {
        ...DEFAULT_CUSTOM_STYLE,
        ...(prev.customStyle || {}),
        fontScale: nextScale,
      },
    }));
  };

    if (rawOrEvent?.preventDefault) rawOrEvent.preventDefault();
    const clean = String(
      typeof rawOrEvent === 'string' ? rawOrEvent : newCustomSectionTitle,
    ).trim();
    if (!clean) return;
    setTemplateId('custom');
    setResume((prev) => {
      const current = {
        ...DEFAULT_SECTION_VISIBILITY,
        ...(prev.visibleSections || {}),
      };
      const existing = Array.isArray(prev.customSections) ? prev.customSections : [];
      if (existing.some((s) => stripRichText(s.title).toLowerCase() === clean.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        visibleSections: {
          ...current,
          [sectionKey]: !current[sectionKey],
        },
        customSections: [
          ...existing,
          {
            id: `custom-sec-${Date.now()}`,
            title: clean,
            items: ['Add key detail or achievement.'],
          },
        ],
      };
    });
  };

  const handleAddCustomSection = (e) => {
    e.preventDefault();
    const clean = newCustomSectionTitle.trim();
    if (!clean) return;
    setResume((prev) => ({
      const handleAddCustomSection = (rawOrEvent) => {
        if (rawOrEvent?.preventDefault) rawOrEvent.preventDefault();
        const clean = String(
          typeof rawOrEvent === 'string' ? rawOrEvent : newCustomSectionTitle,
        ).trim();
        if (!clean) return;
        setTemplateId('custom');
        setResume((prev) => {
          const existing = Array.isArray(prev.customSections) ? prev.customSections : [];
          if (existing.some((s) => stripRichText(s.title).toLowerCase() === clean.toLowerCase())) {
            return prev;
          }
          return {
            ...prev,
            customSections: [
              ...(Array.isArray(prev.customSections) ? prev.customSections : []),
              ...existing,
              {
                id: `custom-sec-${Date.now()}`,
                title: clean,
                items: ['Add key detail or achievement.'],
              },
            ],
          }));
    setNewCustomSectionTitle('');
  };
};
    });
setNewCustomSectionTitle('');
  };

const handleCustomSectionChange = (idx, field, value) => {
  setResume((prev) => {
    const list = [...(Array.isArray(prev.customSections) ? prev.customSections : [])];
    if (!list[idx]) return prev;
    list[idx] = {
      ...list[idx],
      [field]:
        field === 'items'
          ? splitFormattedLines(value).filter((line) => stripRichText(line).trim() !== '')
          : value,
    };
    return { ...prev, customSections: list };
  });
};

const handleRemoveCustomSection = (idx) => {
  setResume((prev) => ({
    ...prev,
    customSections: (Array.isArray(prev.customSections) ? prev.customSections : []).filter(
      (_, i) => i !== idx,
    ),
  }));
};

const handleEnhanceSummary = () => {
  const roleLabel = stripRichText(resume.role).trim() || 'professional';
  setResume((prev) => ({
    ...prev,
    summary: `Results-oriented ${roleLabel} dedicated to building reliable solutions, collaborating across teams, and delivering clear, measurable outcomes.`,
  }));
};

const ensureSavedForExport = () => {
  let targetId = activeResumeId;
  if (!targetId) {
    const created = createResume({
      title: resumeTitle.trim() || 'Untitled Resume',
      templateId,
      mode: 'template',
      initialData: resume,
    });
    targetId = created.id;
    setActiveResumeId(created.id);
    setSearchParams({ resumeId: created.id }, { replace: true });
  }
  recordResumeExport(targetId, resumeTitle);
};

const handlePrintDocument = () => {
  setExportMenuOpen(false);
  setIsExporting(true);
  ensureSavedForExport();

  const prevTitle = document.title;
  document.title = resumeTitle.trim() || 'ResuNova Resume';
  setTimeout(() => {
    window.print();
    document.title = prevTitle;
    setIsExporting(false);
  }, 150);
};

const handleExportPdfDocument = async () => {
  setExportMenuOpen(false);
  setIsExporting(true);
  ensureSavedForExport();

  try {
    await exportResumeElementToPdf(previewSheetRef.current, resumeTitle);
    setSaveNotice('Exported PDF document.');
    setTimeout(() => setSaveNotice(''), 3000);
  } catch {
    // Fallback to print dialog if canvas export is unavailable
    window.print();
  } finally {
    setIsExporting(false);
  }
};

const strength = useMemo(() => calculateResumeProgress(resume), [resume]);
const isCompleted = Boolean(existingResume?.isCompleted);
const certifications = Array.isArray(resume.certifications) ? resume.certifications : [];
const projects = Array.isArray(resume.projects) ? resume.projects : [];

return (
  <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.06),_transparent_50%),radial-gradient(ellipse_at_top_left,_rgba(116,59,255,0.05),_transparent_45%),linear-gradient(180deg,_#F4F6FD_0%,_#F7F8FD_100%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(124,59,255,0.2),_transparent_50%),linear-gradient(180deg,_#081038_0%,_#050922_100%)] text-[#060B28] dark:text-slate-100 flex flex-col transition-colors duration-200">
    {/* Builder Header */}
    <header className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#060B28]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#268BFF] dark:hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </Link>
          <div className="h-5 w-px bg-slate-200 dark:bg-white/15 hidden sm:block" />
          <ResuNovaLogo variant="auto" size="sm" showWordmark={false} />
          <input
            type="text"
            value={resumeTitle}
            onChange={(e) => setResumeTitle(e.target.value)}
            aria-label="Resume title"
            className="hidden md:block w-56 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-white/10 border border-slate-200/80 dark:border-white/15 text-xs font-semibold text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {saveNotice && (
            <span className="hidden xl:inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {saveNotice}
            </span>
          )}
          <ThemeToggle />
          {user && (
            <span className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/10 text-xs font-semibold text-[#060B28] dark:text-slate-100">
              <User className="w-3.5 h-3.5 text-[#268BFF] dark:text-[#38D0FF]" />
              {formatDisplayName(user.name, user.email)}
            </span>
          )}
          {activeResumeId && (
            <button
              type="button"
              onClick={() => toggleResumeComplete(activeResumeId)}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-200'
                : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-[#268BFF]'
                }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
          )}
          <button
            type="button"
            onClick={handleSaveToWorkspace}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#060B28] dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 transition-colors"
          >
            <Save className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF]" />
            <span className="hidden sm:inline">Save</span>
          </button>
          <div ref={exportMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setExportMenuOpen((prev) => !prev)}
              disabled={isExporting}
              aria-haspopup="menu"
              aria-expanded={exportMenuOpen}
              className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 disabled:opacity-60 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isExporting ? 'Exporting…' : 'Export'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${exportMenuOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            {exportMenuOpen && (
              <div
                role="menu"
                aria-label="Export options"
                className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-2xl p-1.5 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={handlePrintDocument}
                  className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-slate-50 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/10 text-[#060B28] dark:text-[#38D0FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Printer className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#060B28] dark:text-white">
                      Print
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Print resume or use system print dialog
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleExportPdfDocument}
                  className="w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[#268BFF]/[0.08] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] flex items-center justify-center shrink-0 mt-0.5">
                    <FileDown className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#060B28] dark:text-white">
                        Export Document
                      </p>
                      <span className="px-1.5 py-0.5 rounded bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] text-[10px] font-bold">
                        PDF
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Download directly as a .pdf file
                    </p>
                  </div>
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            aria-label="Log Out"
            title="Log Out"
            className="hidden sm:inline-flex items-center p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>

    <WordRibbonToolbar
      hasSelection={Boolean(wordSelection)}
      selectedPreview={wordSelection?.selectedText || ''}
      format={wordSelection?.format || DEFAULT_WORD_FORMAT}
      onApplyFormat={handleApplyWordFormat}
      documentAlign={resume.customStyle?.textAlign || 'left'}
      onChangeDocumentAlign={handleDocumentAlignChange}
    />

    <WordMiniToolbar
      open={Boolean(wordSelection)}
      top={wordSelection?.top || 0}
      left={wordSelection?.left || 0}
      format={wordSelection?.format || DEFAULT_WORD_FORMAT}
      onApplyFormat={handleApplyWordFormat}
    />

    {/* Main Split Workspace */}
    <div className="print-container-reset flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <div className="no-print">
        <SectionHeroBanner
          badge="Live Resume Studio"
          icon={Sparkles}
          title={resumeTitle.trim() || 'Untitled Resume'}
          highlight={`· ${strength.score}% Ready`}
          description="Edit any section on the left to update your print-sharp resume preview in real time."
        />
      </div>

      <div className="print-container-reset grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Editor Panel */}
        <div className="no-print lg:col-span-5 space-y-5">
          {/* 1. Template Style & Custom Studio */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
            />

            <div className="md:hidden">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Resume Title
              </label>
              <input
                type="text"
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#743BFF]/15 to-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                  <LayoutTemplate className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white leading-tight">
                    1. Template Style
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Switch anytime without losing text
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F4F7FF] dark:bg-white/10 border border-[#268BFF]/20 text-[11px] font-bold text-[#268BFF] dark:text-[#38D0FF] shrink-0">
                {RESUME_TEMPLATES.length} + Custom
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleTemplateSwitch('custom')}
              className={`w-full p-3 rounded-xl text-left transition-all flex items-center justify-between gap-2.5 cursor-pointer border ${templateId === 'custom'
                ? 'border-[#268BFF] bg-gradient-to-r from-[#743BFF]/12 via-[#268BFF]/12 to-[#38C8FF]/12 text-[#060B28] dark:text-white shadow-xs ring-2 ring-[#268BFF]/15'
                : 'border-dashed border-[#268BFF]/45 bg-[#F6F9FF] dark:bg-[#081038] text-[#060B28] dark:text-slate-200 hover:bg-[#EEF5FF]'
                }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white flex items-center justify-center shadow-2xs shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold truncate">
                    Custom Resume Studio
                  </span>
                  <span className="block text-[10.5px] text-slate-500 dark:text-slate-400 truncate">
                    Design custom header, colors, font &amp; sections
                  </span>
                </span>
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 ${templateId === 'custom'
                  ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white'
                  : 'bg-white dark:bg-white/10 text-[#268BFF] dark:text-[#38D0FF] border border-[#268BFF]/25'
                  }`}
              >
                {templateId === 'custom' ? 'Active' : 'Select'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto clean-scrollbar pr-1 pt-0.5">
              {RESUME_TEMPLATES.map((tpl) => {
                const isActive = templateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleTemplateSwitch(tpl.id)}
                    className={`px-3 py-2.5 rounded-xl text-left transition-all flex items-center gap-2.5 cursor-pointer border ${isActive
                      ? 'border-[#268BFF] bg-gradient-to-r from-[#268BFF]/[0.1] to-[#38C8FF]/[0.08] text-[#060B28] dark:text-white shadow-2xs ring-1 ring-[#268BFF]/25'
                      : 'border-slate-200/90 dark:border-white/12 bg-slate-50/70 dark:bg-[#081038] text-slate-700 dark:text-slate-200 hover:border-[#268BFF]/45 hover:bg-white dark:hover:bg-[#0D174A]'
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-7 rounded-full shrink-0"
                      style={{
                        background: `linear-gradient(180deg, ${tpl.secondaryColor}, ${tpl.accentColor})`,
                      }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold truncate">{tpl.name}</span>
                      <span className="block text-[10px] text-slate-400 dark:text-slate-400 truncate mt-0.5">
                        {tpl.category}
                      </span>
                    </span>
                    {isActive && (
                      <Check className="w-3.5 h-3.5 text-[#268BFF] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Resume Strength Checker */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#F9FAFF] to-[#F3F8FF] dark:from-[#0E174A] dark:via-[#0B1442] dark:to-[#081038] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-3.5">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] to-[#38C8FF]"
            />

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white leading-tight">
                    Resume Strength Checker
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {strength.completedCount} of {strength.totalCount} core checks passed
                  </p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${strength.score >= 80
                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25'
                  : strength.score >= 50
                    ? 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] border border-[#268BFF]/25'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25'
                  }`}
              >
                {strength.score}%
              </span>
            </div>

            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] transition-all duration-300"
                style={{ width: `${strength.score}%` }}
              />
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
              {strength.checks.map((item) => (
                <li
                  key={item.key}
                  className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-xs ${item.pass
                    ? 'bg-emerald-50/55 dark:bg-emerald-500/[0.07] border-emerald-200/75 dark:border-emerald-400/20 text-[#060B28] dark:text-slate-100'
                    : 'bg-amber-50/60 dark:bg-amber-500/[0.07] border-amber-200/80 dark:border-amber-400/20 text-slate-700 dark:text-slate-200'
                    }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    {item.pass ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    )}
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  {!item.pass && (
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 shrink-0 tabular-nums">
                      +{item.pts}%
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Personal Details */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] to-[#268BFF]"
            />
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#743BFF]/12 text-[#743BFF] dark:text-[#C4B5FD] ring-1 ring-[#743BFF]/20 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white leading-tight">
                  2. Personal Details
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Header identity, contact info &amp; summary
                </p>
              </div>
            </div>

            {/* Optional Resume Photo */}
            <div className="rounded-xl bg-slate-50/80 dark:bg-[#081038] border border-slate-200/80 dark:border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 flex items-center justify-center shrink-0">
                  {resume.photo ? (
                    <img
                      src={resume.photo}
                      alt={resume.fullName || 'Resume profile'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#060B28] dark:text-white">
                    Profile Photo <span className="font-normal text-slate-400">(optional)</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {resume.photo ? 'Photo added to resume header' : 'JPG, PNG, or WebP square portrait'}
                  </p>
                  {photoError && (
                    <p className="text-[11px] text-rose-600 font-medium mt-0.5">{photoError}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  aria-label="Upload resume photo"
                />
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#7C3BFF] to-[#268BFF] hover:brightness-105 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {resume.photo ? 'Change' : 'Add Photo'}
                </button>
                {resume.photo && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    aria-label="Remove photo"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/15 hover:bg-rose-100 dark:hover:bg-rose-500/25 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Full Name</label>
                <RichWordInput onWordSelection={handleEditorWordSelection}
                  value={resume.fullName}
                  onChange={(nextVal) => handleFieldChange('fullName', nextVal)}
                  placeholder="Full Name"
                  ariaLabel="Full Name"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Target Role</label>
                <RichWordInput onWordSelection={handleEditorWordSelection}
                  value={resume.role}
                  onChange={(nextVal) => handleFieldChange('role', nextVal)}
                  placeholder="Target Role"
                  ariaLabel="Target Role"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  value={resume.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">Phone (10 digits)</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  placeholder="10-digit phone number"
                  value={resume.phone}
                  onChange={(e) => handleFieldChange('phone', sanitizePhoneInput(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                />
              </div>
              {(() => {
                const {
                  city: currentCity,
                  state: currentState,
                  country: currentCountry,
                } = splitLocationParts(
                  resume.location,
                  resume.city,
                  resume.country,
                  resume.state,
                );

                return (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                        Country
                      </label>
                      <CountrySearchInput
                        value={currentCountry}
                        onChange={(nextCountry) => {
                          const nextState = shouldResetStateForCountry(currentState, nextCountry)
                            ? ''
                            : currentState;
                          const nextCity = shouldResetCityForSelection(
                            currentCity,
                            nextCountry,
                            nextState,
                          )
                            ? ''
                            : currentCity;
                          setResume((prev) => ({
                            ...prev,
                            country: nextCountry,
                            state: nextState,
                            city: nextCity,
                            location: combineLocationParts(nextCity, nextState, nextCountry),
                          }));
                        }}
                        className="py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                        State
                      </label>
                      <StateSearchInput
                        value={currentState}
                        country={currentCountry}
                        onChange={(nextState) => {
                          const nextCity = shouldResetCityForSelection(
                            currentCity,
                            currentCountry,
                            nextState,
                          )
                            ? ''
                            : currentCity;
                          setResume((prev) => ({
                            ...prev,
                            country: currentCountry,
                            state: nextState,
                            city: nextCity,
                            location: combineLocationParts(nextCity, nextState, currentCountry),
                          }));
                        }}
                        className="py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                        City / District (letters only)
                      </label>
                      <CitySearchInput
                        value={currentCity}
                        country={currentCountry}
                        state={currentState}
                        onChange={(cleanCity) => {
                          setResume((prev) => ({
                            ...prev,
                            country: currentCountry,
                            state: currentState,
                            city: cleanCity,
                            location: combineLocationParts(cleanCity, currentState, currentCountry),
                          }));
                        }}
                        className="py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                      />
                    </div>
                  </>
                );
              })()}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">Professional Summary</label>
                <button
                  type="button"
                  onClick={handleEnhanceSummary}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C3BFF] dark:text-[#38D0FF] hover:text-[#268BFF]"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Smart Rewrite
                </button>
              </div>
              <RichWordInput onWordSelection={handleEditorWordSelection}
                multiline
                rows={3}
                value={resume.summary}
                onChange={(nextVal) => handleFieldChange('summary', nextVal)}
                placeholder="Write your professional summary..."
                ariaLabel="Professional Summary"
                className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
              />
            </div>
          </section>

          {/* Experience */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] to-[#38C8FF]"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" />
                </span>
                <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white">
                  3. Experience
                </h2>
              </div>
              <button
                type="button"
                onClick={handleAddExperience}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#268BFF]/10 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:bg-[#268BFF]/18 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Role
              </button>
            </div>

            <div className="space-y-4">
              {resume.experience.map((exp, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200/80 dark:border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">Role #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(idx)}
                      aria-label={`Remove role ${idx + 1}`}
                      className="text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <RichWordInput onWordSelection={handleEditorWordSelection}
                      placeholder="Job Title"
                      ariaLabel={`Role ${idx + 1} Job Title`}
                      value={exp.title}
                      onChange={(nextVal) => handleExperienceChange(idx, 'title', nextVal)}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                    />
                    <RichWordInput onWordSelection={handleEditorWordSelection}
                      placeholder="Company"
                      ariaLabel={`Role ${idx + 1} Company`}
                      value={exp.company}
                      onChange={(nextVal) => handleExperienceChange(idx, 'company', nextVal)}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                    />
                  </div>
                  <RichWordInput onWordSelection={handleEditorWordSelection}
                    placeholder="Period (e.g. 2024 – Present)"
                    ariaLabel={`Role ${idx + 1} Period`}
                    value={exp.period}
                    onChange={(nextVal) => handleExperienceChange(idx, 'period', nextVal)}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                  />
                  <RichWordInput onWordSelection={handleEditorWordSelection}
                    multiline
                    rows={2}
                    placeholder="One bullet per line"
                    ariaLabel={`Role ${idx + 1} Bullets`}
                    value={joinFormattedLines(exp.bullets)}
                    onChange={(nextVal) => handleBulletChange(idx, nextVal)}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed focus:border-[#268BFF]"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#743BFF] to-[#38C8FF]"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#743BFF]/12 text-[#743BFF] dark:text-[#C4B5FD] ring-1 ring-[#743BFF]/20 flex items-center justify-center shrink-0">
                  <FolderKanban className="w-4 h-4" />
                </span>
                <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white">
                  4. Projects
                </h2>
              </div>
              <button
                type="button"
                onClick={handleAddProject}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#268BFF]/10 text-xs font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:bg-[#268BFF]/18 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Project
              </button>
            </div>
            <div className="space-y-3">
              {projects.map((proj, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200/80 dark:border-white/10 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <RichWordInput onWordSelection={handleEditorWordSelection}
                        placeholder="Project Name"
                        ariaLabel={`Project ${idx + 1} Name`}
                        value={proj.name}
                        onChange={(nextVal) => handleProjectChange(idx, 'name', nextVal)}
                        className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveProject(idx)}
                      aria-label={`Remove project ${idx + 1}`}
                      className="mt-1.5 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <RichWordInput onWordSelection={handleEditorWordSelection}
                    placeholder="Short description"
                    ariaLabel={`Project ${idx + 1} Description`}
                    value={proj.detail}
                    onChange={(nextVal) => handleProjectChange(idx, 'detail', nextVal)}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white focus:border-[#268BFF]"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Education, Skills & Certifications */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#268BFF] via-[#38C8FF] to-[#743BFF]"
            />
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] ring-1 ring-[#268BFF]/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </span>
              <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white">
                5. Education, Skills &amp; Certifications
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <DegreeSearchInput
                value={resume.education?.degree || ''}
                onChange={(nextDegree) => handleEducationChange('degree', nextDegree)}
                placeholder="Search course / degree..."
                className="py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
              />
              <RichWordInput onWordSelection={handleEditorWordSelection}
                placeholder="School / University"
                ariaLabel="School or University"
                value={resume.education?.school || ''}
                onChange={(nextVal) => handleEducationChange('school', nextVal)}
                className="px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:border-[#268BFF]"
              />
            </div>

            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input
                type="text"
                placeholder="Add a skill (e.g. Python)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#060B28] dark:bg-gradient-to-r dark:from-[#7C3BFF] dark:to-[#268BFF] text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Add
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5">
              {resume.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  title="Click to remove"
                  className="px-2.5 py-1 rounded-full bg-[#F6F4FF] dark:bg-white/10 border border-[#743BFF]/20 dark:border-white/15 text-xs font-medium text-[#060B28] dark:text-slate-100 hover:bg-rose-50 dark:hover:bg-rose-500/20 hover:border-rose-200 transition-colors"
                >
                  {skill} &times;
                </button>
              ))}
            </div>

            <form onSubmit={handleAddCert} className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Add certification (e.g. AWS Cloud Practitioner)"
                value={newCert}
                onChange={(e) => setNewCert(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/10 text-[#060B28] dark:text-white text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                Add
              </button>
            </form>

            {certifications.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {certifications.map((cert, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleRemoveCert(idx)}
                    title="Click to remove"
                    className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 text-xs font-medium text-[#060B28] dark:text-slate-100 hover:bg-rose-50"
                  >
                    {typeof cert === 'string' ? cert : cert.name} &times;
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Optional Social Media Links */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-3">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF]"
            />
            <SocialLinksEditor
              embedded
              socialLinks={resume.socialLinks}
              links={resume.links}
              onChange={({ socialLinks, links }) =>
                setResume((prev) => ({
                  ...prev,
                  socialLinks,
                  links,
                }))
              }
            />
          </section>

          {/* 6. Custom Design & Custom Sections */}
          <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 shadow-[0_10px_28px_-14px_rgba(8,13,43,0.12)] p-5 space-y-4">
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-emerald-500 via-[#268BFF] to-[#743BFF]"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-300 ring-1 ring-emerald-500/20 flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </span>
                <h2 className="font-display text-sm font-bold text-[#060B28] dark:text-white">
                  6. Custom Options &amp; Sections
                </h2>
              </div>
              {templateId !== 'custom' && (
                <button
                  type="button"
                  onClick={() => handleTemplateSwitch('custom')}
                  className="text-[11px] font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline cursor-pointer"
                >
                  Use Custom Layout
                </button>
              )}
            </div>

            {(() => {
              const activeStyle = {
                ...DEFAULT_CUSTOM_STYLE,
                ...(resume.customStyle || {}),
              };
              const activeVisible = {
                ...DEFAULT_SECTION_VISIBILITY,
                ...(resume.visibleSections || {}),
              };
              const customSections = Array.isArray(resume.customSections)
                ? resume.customSections
                : [];

              return (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5">
                        Header Style
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: 'banner', label: 'Banner' },
                          { id: 'clean', label: 'Clean' },
                          { id: 'split', label: 'Sidebar' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleCustomStyleChange('headerStyle', opt.id)}
                            className={`px-2 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${activeStyle.headerStyle === opt.id
                              ? 'bg-[#268BFF] text-white border-transparent'
                              : 'bg-slate-50 dark:bg-[#081038] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15'
                              }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                const setStudioStyle = (updater) => {
                  const nextStyle =
                    typeof updater === 'function' ? updater(activeStyle) : updater;
                    const changedKeys = Object.keys(nextStyle || { }).filter(
                    (k) => nextStyle[k] !== activeStyle[k],
                    );
                  if (changedKeys.some((k) => k !== 'fontScale')) {
                      setTemplateId('custom');
                  }
                  setResume((prev) => ({
                      ...prev,
                      customStyle: nextStyle,
                  }));
                };
                  const setStudioStyle = (updater) => {
                    const nextStyle =
                    typeof updater === 'function' ? updater(activeStyle) : updater;
                    const changedKeys = Object.keys(nextStyle || { }).filter(
                      (k) => nextStyle[k] !== activeStyle[k],
                    );
                    if (changedKeys.some((k) => k !== 'fontScale')) {
                      setTemplateId('custom');
                    }
                    setResume((prev) => ({
                      ...prev,
                      customStyle: nextStyle,
                    }));
                  };

                    <div>
                      <label
                        htmlFor="builder-font-select"
                        className="block text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5"
                      >
                        Font Family
                      </label>
                      <select
                        id="builder-font-select"
                        value={activeStyle.fontFamily || 'inter'}
                        onChange={(e) => handleCustomStyleChange('fontFamily', e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-semibold text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF] cursor-pointer"
                      >
                        {CUSTOM_FONT_GROUPS.map((group) => (
                          <optgroup key={group.category} label={group.category}>
                            {group.options.map((fontOpt) => (
                              <option
                                key={fontOpt.id}
                                value={fontOpt.id}
                                style={{
                                  fontFamily: fontOpt.cssFamily,
                                  fontWeight: fontOpt.fontWeight || 'normal',
                                  fontStyle: fontOpt.fontStyle || 'normal',
                                }}
                              >
                                {fontOpt.label}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>
                const setStudioVisibleSections = (updater) => {
                    setTemplateId('custom');
                  setResume((prev) => {
                    const prevVisible = {
                  const setStudioVisibleSections = (updater) => {
                    setTemplateId('custom');
                    setResume((prev) => {
                      const prevVisible = {
                    ...DEFAULT_SECTION_VISIBILITY,
                      ...(prev.visibleSections || { }),
                    };
                  ...(prev.visibleSections || { }),
                      };
                  return {
                    ...prev,
                    visibleSections:
                  typeof updater === 'function' ? updater(prevVisible) : updater,
                    };
                  });
                };
                  typeof updater === 'function' ? updater(prevVisible) : updater,
                      };
                    });
                  };

                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5">
                      Resume Font Size
                    </p>
                    <FontSizeControl
                      value={activeStyle.fontScale ?? 1}
                      onChange={handleFontScaleChange}
                      variant="studio"
                    />
                  </div>
                const setStudioCustomSections = (updater) => {
                    setTemplateId('custom');
                  setResume((prev) => {
                    const prevCustom = Array.isArray(prev.customSections)
                  ? prev.customSections
                  : [];
                  const setStudioCustomSections = (updater) => {
                    setTemplateId('custom');
                    setResume((prev) => {
                      const prevCustom = Array.isArray(prev.customSections)
                  ? prev.customSections
                  : [];
                  return {
                    ...prev,
                    customSections:
                  typeof updater === 'function' ? updater(prevCustom) : updater,
                    };
                  });
                };
                  typeof updater === 'function' ? updater(prevCustom) : updater,
                      };
                    });
                  };

                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-[#268BFF]" />
                      Accent Color
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {CUSTOM_ACCENT_PRESETS.map((preset) => {
                        const isSelected = activeStyle.accentColor?.toUpperCase() === preset.color.toUpperCase();
                        return (
                          <button
                            key={preset.color}
                            type="button"
                            title={preset.name}
                            onClick={() => handleCustomStyleChange('accentColor', preset.color)}
                            className={`w-6.5 h-6.5 rounded-full border-2 transition-all cursor-pointer ${isSelected
                              ? 'border-white ring-2 ring-[#268BFF] scale-115 shadow-md'
                              : 'border-white/80 dark:border-white/25 hover:scale-110'
                              }`}
                            style={{
                              backgroundColor: preset.color,
                              boxShadow: isSelected ? `0 0 12px 1px ${preset.color}88` : undefined,
                            }}
                          />
                        );
                      })}
                      <ColorPickerControl
                        value={activeStyle.accentColor}
                        onChange={(nextColor) => handleCustomStyleChange('accentColor', nextColor)}
                        title="Custom Accent Color"
                        variant="accent"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5">
                      Resume Font Size
                    </p>
                    <FontSizeControl
                      value={activeStyle.fontScale ?? 1}
                      onChange={handleFontScaleChange}
                      variant="studio"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-emerald-500" />
                      Resume Background Color
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {CUSTOM_BG_PRESETS.map((preset) => {
                        const isSelected = (activeStyle.backgroundColor || '#FFFFFF').toUpperCase() === preset.color.toUpperCase();
                        return (
                          <button
                            key={preset.color}
                            type="button"
                            title={preset.name}
                            onClick={() => handleCustomStyleChange('backgroundColor', preset.color)}
                            className={`w-6.5 h-6.5 rounded-full border-2 transition-all cursor-pointer shadow-2xs ${isSelected
                              ? 'border-[#268BFF] ring-2 ring-[#268BFF]/55 scale-115 shadow-md'
                              : 'border-slate-300 dark:border-white/25 hover:scale-110'
                              }`}
                            style={{
                              backgroundColor: preset.color,
                              boxShadow: isSelected ? '0 0 10px 1px rgba(38,139,255,0.4)' : undefined,
                            }}
                          />
                        );
                      })}
                      <ColorPickerControl
                        value={activeStyle.backgroundColor || '#FFFFFF'}
                        onChange={(nextColor) =>
                          handleCustomStyleChange('backgroundColor', nextColor)
                        }
                        title="Resume Background Color"
                        variant="background"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300 mb-1.5">
                      Toggle Sections
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { key: 'summary', label: 'Summary' },
                        { key: 'experience', label: 'Experience' },
                        { key: 'projects', label: 'Projects' },
                        { key: 'education', label: 'Education' },
                        { key: 'skills', label: 'Skills' },
                        { key: 'certifications', label: 'Certifications' },
                      ].map((sec) => {
                        const on = activeVisible[sec.key];
                        return (
                          <button
                            key={sec.key}
                            type="button"
                            onClick={() => handleToggleSectionVisibility(sec.key)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${on
                              ? 'bg-[#268BFF]/10 border-[#268BFF]/40 text-[#268BFF] dark:text-[#38D0FF]'
                              : 'bg-slate-50 dark:bg-[#081038] border-slate-200 dark:border-white/15 text-slate-400 line-through'
                              }`}
                            return (
                              <CustomResumeStudioPanel
                                customStyle={activeStyle}
                                setCustomStyle={setStudioStyle}
                                visibleSections={activeVisible}
                                setVisibleSections={setStudioVisibleSections}
                                customSections={customSections}
                                setCustomSections={setStudioCustomSections}
                                newSectionTitle={newCustomSectionTitle}
                                setNewSectionTitle={setNewCustomSectionTitle}
                                onAddCustomSection={handleAddCustomSection}
                                fontSelectId="builder-font-select"
                                showSuggestions
                                compact
                                renderCustomSections={() =>
                                  customSections.length > 0 ? (
                                    <div className="space-y-2.5 pt-1">
                                      {customSections.map((sec, idx) => (
                                        <div
                                          key={sec.id || idx}
                                          className="p-3 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 space-y-2"
                                        >
                                          {on && <Check className="w-3 h-3" />}
                                          {sec.label}
                                        </button>
                                      );
                        })}
                                    </div>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-white/10">
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                        Custom Sections (Languages, Awards, Volunteer Work, etc.)
                      </p>
                      <form onSubmit={handleAddCustomSection} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="New custom section title..."
                          value={newCustomSectionTitle}
                          onChange={(e) => setNewCustomSectionTitle(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#060B28] dark:bg-gradient-to-r dark:from-[#7C3BFF] dark:to-[#268BFF] text-white text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </button>
                      </form>

                      {customSections.map((sec, idx) => (
                        <div
                          key={sec.id || idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200/80 dark:border-white/10 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <RichWordInput onWordSelection={handleEditorWordSelection}
                                placeholder="Section title"
                                ariaLabel={`Custom section ${idx + 1} title`}
                                value={sec.title}
                                onChange={(nextVal) => handleCustomSectionChange(idx, 'title', nextVal)}
                                className="w-full px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs font-bold text-[#060B28] dark:text-white focus:border-[#268BFF]"
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <RichWordInput
                                    onWordSelection={handleEditorWordSelection}
                                    placeholder="Section title"
                                    ariaLabel={`Custom section ${idx + 1} title`}
                                    value={sec.title}
                                    onChange={(nextVal) =>
                                      handleCustomSectionChange(idx, 'title', nextVal)
                                    }
                                    className="w-full px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-bold text-[#060B28] dark:text-white focus:border-[#268BFF]"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveCustomSection(idx)}
                                  aria-label={`Remove ${stripRichText(sec.title)}`}
                                  className="mt-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                return (
                                <CustomResumeStudioPanel
                                  customStyle={activeStyle}
                                  setCustomStyle={setStudioStyle}
                                  visibleSections={activeVisible}
                                  setVisibleSections={setStudioVisibleSections}
                                  customSections={customSections}
                                  setCustomSections={setStudioCustomSections}
                                  newSectionTitle={newCustomSectionTitle}
                                  setNewSectionTitle={setNewCustomSectionTitle}
                                  onAddCustomSection={handleAddCustomSection}
                                  fontSelectId="builder-font-select"
                                  showSuggestions
                                  compact
                                  renderCustomSections={() =>
                                    customSections.length > 0 ? (
                                      <div className="space-y-2.5 pt-1">
                                        {customSections.map((sec, idx) => (
                              <div
                                key={sec.id || idx}
                                className="p-3 rounded-xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/12 space-y-2"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1 min-w-0">
                                    <RichWordInput
                                      onWordSelection={handleEditorWordSelection}
                                      placeholder="Section title"
                                      ariaLabel={`Custom section ${idx + 1} title`}
                                      value={sec.title}
                                      onChange={(nextVal) =>
                                        handleCustomSectionChange(idx, 'title', nextVal)
                                      }
                                      className="w-full px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs font-bold text-[#060B28] dark:text-white focus:border-[#268BFF]"
                                    />
                                  </div>
                                  <RichWordInput
                                    onWordSelection={handleEditorWordSelection}
                                    multiline
                                    rows={2}
                                    placeholder="One item per line"
                                    ariaLabel={`Custom section ${idx + 1} items`}
                                    value={joinFormattedLines(sec.items)}
                                    onChange={(nextVal) =>
                                      handleCustomSectionChange(idx, 'items', nextVal)
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed focus:border-[#268BFF]"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveCustomSection(idx)}
                                    aria-label={`Remove ${stripRichText(sec.title)}`}
                                    className="mt-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveCustomSection(idx)}
                                  aria-label={`Remove ${stripRichText(sec.title)}`}
                                  className="mt-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                                <RichWordInput
                                  onWordSelection={handleEditorWordSelection}
                                  multiline
                                  rows={2}
                                  placeholder="One item per line"
                                  ariaLabel={`Custom section ${idx + 1} items`}
                                  value={joinFormattedLines(sec.items)}
                                  onChange={(nextVal) =>
                                    handleCustomSectionChange(idx, 'items', nextVal)
                                  }
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed focus:border-[#268BFF]"
                                />
                              </div>
                              <RichWordInput onWordSelection={handleEditorWordSelection}
                                multiline
                                rows={2}
                                placeholder="One item per line"
                                ariaLabel={`Custom section ${idx + 1} items`}
                                value={joinFormattedLines(sec.items)}
                                onChange={(nextVal) => handleCustomSectionChange(idx, 'items', nextVal)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0E184E] border border-slate-200 dark:border-white/15 text-xs text-[#060B28] dark:text-white leading-relaxed focus:border-[#268BFF]"
                              />
                                        ))}
                                      </div>
                                    ))}
                              </div>
                            </div>
                            ) : null
                    }
                  />
                            );
              })()}
                          </section>
                            ))}
                        </div>
                      ) : null
                      }
                    />
                      );
                })()}
                    </section>
                  </div>

                  {/* Right Live Resume Document */}
                  <div className="print-container-reset lg:col-span-7 lg:sticky lg:top-32">
                    <div className="print-container-reset rounded-3xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 shadow-[0_26px_65px_-20px_rgba(8,13,43,0.22)] dark:shadow-[0_26px_65px_-20px_rgba(0,0,0,0.7)] overflow-hidden">
                      {/* Studio Preview Top Bar */}
                      <div className="no-print px-5 py-3.5 bg-gradient-to-r from-[#060B28] via-[#0D174A] to-[#081038] text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3BFF]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#268BFF]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#38C8FF]" />
                          </div>
                          <span className="text-xs font-semibold tracking-wide text-white">
                            Live Resume Preview
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-medium text-cyan-200">
                            {templateId === 'custom'
                              ? 'Custom Studio'
                              : RESUME_TEMPLATES.find((t) => t.id === templateId)?.name || 'Template'}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-[10px] font-mono font-bold text-emerald-200">
                            A4
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <FontSizeControl
                            value={resume.customStyle?.fontScale ?? 1}
                            onChange={handleFontScaleChange}
                            variant="toolbar"
                          />
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            {activeResumeId ? 'Auto-saved' : 'Updates live'}
                          </span>
                        </div>
                      </div>

                      {/* Studio Paper Stage */}
                      <div className="print-container-reset bg-[radial-gradient(ellipse_at_top,_rgba(38,139,255,0.08),_transparent_60%),linear-gradient(180deg,_#EEF2FB_0%,_#E8EEF9_100%)] dark:bg-[#050922] p-4 sm:p-7">
                        <div
                          ref={previewSheetRef}
                          onMouseUp={() => requestAnimationFrame(handlePreviewSelection)}
                          onKeyUp={() => requestAnimationFrame(handlePreviewSelection)}
                          className="print-only-sheet a4-sheet w-full max-w-[794px] mx-auto rounded-2xl overflow-hidden bg-white shadow-[0_22px_55px_-16px_rgba(8,13,43,0.24)] ring-1 ring-slate-200/90 select-text"
                        >
                          <ResumeDocument
                            templateId={templateId}
                            data={resume}
                            interactivePaths
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
        </div>
      </div>
      );
  }
