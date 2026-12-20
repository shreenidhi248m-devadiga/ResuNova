import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Download,
  Edit3,
  FilePlus2,
  LayoutTemplate,
  X,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../../data/templates';
import { ResumeDocument } from '../ResumeDocument';

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          {destructive && (
            <span className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </span>
          )}
          <div>
            <h3
              id="confirm-dialog-title"
              className="font-display text-base font-bold text-[#080D2B] dark:text-white"
            >
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-xs font-semibold text-white transition-all ${
              destructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function RenameResumeModal({ resume, onClose, onSave }) {
  const [title, setTitle] = useState(resume?.title || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(resume?.title || '');
    setError('');
  }, [resume]);

  useEffect(() => {
    if (!resume) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [resume, onClose]);

  if (!resume) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a resume title.');
      return;
    }
    onSave(resume.id, title.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rename-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            id="rename-modal-title"
            className="font-display text-base font-bold text-[#080D2B] dark:text-white"
          >
            Rename Resume
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rename dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="rename-resume-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Resume Title
            </label>
            <input
              id="rename-resume-input"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Software Developer Resume"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15"
            />
            {error && <p className="text-xs text-rose-600 mt-1.5">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] hover:brightness-105"
            >
              Save Title
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function CreateResumeModal({ open, initialMode = 'template', initialTemplateId, onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState(initialMode);
  const [templateId, setTemplateId] = useState(initialTemplateId || RESUME_TEMPLATES[0].id);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setTemplateId(initialTemplateId || RESUME_TEMPLATES[0].id);
    setTitle('');
    setError('');
  }, [open, initialMode, initialTemplateId]);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a name for your new resume.');
      return;
    }
    onCreate({
      title: title.trim(),
      templateId,
      mode,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080D2B]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-resume-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3
              id="create-resume-title"
              className="font-display text-lg font-bold text-[#080D2B] dark:text-white"
            >
              Create New Resume
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Start from a structured template sample or build from a clean slate.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="new-resume-title"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Resume Title
            </label>
            <input
              id="new-resume-title"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Software Developer Resume"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#080D2B] dark:text-white focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15"
            />
            {error && <p className="text-xs text-rose-600 mt-1.5">{error}</p>}
          </div>

          {/* Starting Mode */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('template')}
              className={`p-3 rounded-xl border text-left transition-all ${
                mode === 'template'
                  ? 'border-[#268BFF] bg-[#268BFF]/10 text-[#080D2B] dark:text-white'
                  : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300'
              }`}
            >
              <LayoutTemplate className="w-4 h-4 text-[#268BFF] mb-1.5" />
              <p className="text-xs font-bold">Use Template Sample</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Pre-filled sections ready to edit
              </p>
            </button>

            <button
              type="button"
              onClick={() => setMode('blank')}
              className={`p-3 rounded-xl border text-left transition-all ${
                mode === 'blank'
                  ? 'border-[#743BFF] bg-[#743BFF]/10 text-[#080D2B] dark:text-white'
                  : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300'
              }`}
            >
              <FilePlus2 className="w-4 h-4 text-[#743BFF] mb-1.5" />
              <p className="text-xs font-bold">Start from Scratch</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Clean layout with your name &amp; email
              </p>
            </button>
          </div>

          {/* Template Picker */}
          <div>
            <p className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Select Style
            </p>
            <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {RESUME_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateId(tpl.id)}
                  className={`px-3 py-2.5 rounded-xl border text-left transition-all ${
                    templateId === tpl.id
                      ? 'border-[#268BFF] bg-[#268BFF]/10 text-[#080D2B] dark:text-white'
                      : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <p className="text-xs font-bold flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: tpl.accentColor }}
                    />
                    <span className="truncate">{tpl.name}</span>
                  </p>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {tpl.category}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 cursor-pointer"
            >
              Open Editor
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ResumePreviewModal({ resume, onClose, onEdit, onExport }) {
  useEffect(() => {
    if (!resume) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [resume, onClose]);

  if (!resume) return null;

  const tpl = RESUME_TEMPLATES.find((t) => t.id === resume.templateId) || RESUME_TEMPLATES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080D2B]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white dark:bg-[#09113B] border border-white/20 dark:border-white/15 shadow-[0_32px_90px_-20px_rgba(5,9,34,0.75)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 bg-gradient-to-br from-[#080D2B] via-[#0D174A] to-[#091138] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h3
              id="resume-preview-modal-title"
              className="font-display text-base sm:text-lg font-extrabold text-white truncate"
            >
              {resume.title}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {tpl.name} · {resume.isCompleted ? 'Completed' : 'In Progress'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 rounded-xl bg-white/10 border border-white/15 text-slate-200 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,_rgba(38,139,255,0.08),_transparent_60%),linear-gradient(180deg,_#EEF2FB_0%,_#E8EEF9_100%)] dark:bg-[#050922] p-5 sm:p-8 flex justify-center items-start">
          <div className="w-full max-w-[680px] self-start rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(8,13,43,0.28)] ring-1 ring-slate-200/90 bg-white">
            <ResumeDocument templateId={resume.templateId} data={resume.data} />
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#060B28] flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onExport(resume)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#080D2B] dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15"
          >
            <Download className="w-3.5 h-3.5" />
            Export PDF
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(resume.id);
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Resume
          </button>
        </div>
      </div>
    </div>
  );
}
