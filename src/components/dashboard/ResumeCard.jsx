import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  Eye,
  MoreVertical,
  Pencil,
  Trash2,
} from 'lucide-react';
import { ResumeDocument } from '../ResumeDocument';
import { RESUME_TEMPLATES } from '../../data/templates';
import { calculateResumeProgress, formatRelativeDate } from '../../utils/resumeHelpers';

export function ResumeCard({
  resume,
  onEdit,
  onPreview,
  onDuplicate,
  onRename,
  onToggleComplete,
  onDelete,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  const template =
    RESUME_TEMPLATES.find((t) => t.id === resume.templateId) || RESUME_TEMPLATES[0];
  const templateLabel = resume.templateId === 'custom' ? 'Custom Studio' : template.name;
  const progress = calculateResumeProgress(resume.data);
  const isCompleted = Boolean(resume.isCompleted);

  return (
    <article className="group rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/85 dark:border-white/10 shadow-[0_4px_20px_-10px_rgba(8,13,43,0.08)] hover:border-[#268BFF]/45 hover:shadow-[0_16px_36px_-16px_rgba(38,139,255,0.22)] transition-all duration-200 flex flex-col overflow-hidden">
      {/* Miniature Template Preview */}
      <div className="relative h-48 bg-gradient-to-br from-[#F4F6FC] to-[#EEF1FF] dark:from-[#070D33] dark:to-[#0A1344] p-3.5 overflow-hidden border-b border-slate-100 dark:border-white/10">
        <div
          onClick={() => onPreview(resume)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPreview(resume);
            }
          }}
          aria-label={`Preview ${resume.title}`}
          className="w-full h-full rounded-xl overflow-hidden shadow-sm border border-slate-200/80 bg-white cursor-pointer group-hover:scale-[1.015] transition-transform duration-200"
        >
          <ResumeDocument templateId={resume.templateId} data={resume.data} thumbnail />
        </div>

        {/* Status Pill */}
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-semibold backdrop-blur-md shadow-xs ${
            isCompleted
              ? 'bg-emerald-500/95 text-white'
              : 'bg-white/95 dark:bg-[#080D2B]/90 text-[#080D2B] dark:text-slate-100 border border-slate-200/80 dark:border-white/15'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-3 h-3" />
              Completed
            </>
          ) : (
            <>
              <Clock className="w-3 h-3 text-[#268BFF]" />
              {progress.score}% Complete
            </>
          )}
        </span>

        {/* Top-Right Quick Actions: Direct Delete + Contextual Menu */}
        <div ref={menuRef} className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(false);
              onDelete(resume);
            }}
            aria-label={`Delete ${resume.title}`}
            title="Delete resume"
            className="w-8 h-8 rounded-xl bg-white/95 dark:bg-[#080D2B]/90 border border-rose-200/80 dark:border-rose-400/25 text-rose-500 hover:text-white hover:bg-rose-600 hover:border-rose-600 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={`More actions for ${resume.title}`}
            aria-expanded={menuOpen}
            className="w-8 h-8 rounded-xl bg-white/95 dark:bg-[#080D2B]/90 border border-slate-200/80 dark:border-white/15 text-slate-600 dark:text-slate-200 hover:text-[#268BFF] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-1.5 w-44 rounded-xl bg-white dark:bg-[#080E30] border border-slate-200 dark:border-white/15 shadow-xl p-1 z-30"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onRename(resume);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <Pencil className="w-3.5 h-3.5 text-[#268BFF]" />
                Rename
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onDuplicate(resume.id);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <Copy className="w-3.5 h-3.5 text-[#743BFF]" />
                Duplicate
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onToggleComplete(resume.id);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {isCompleted ? 'Mark In Progress' : 'Mark Complete'}
              </button>
              <div className="my-1 border-t border-slate-100 dark:border-white/10" />
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(resume);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#080D2B] dark:text-white truncate">
            {resume.title}
          </h3>
          <div className="flex items-center justify-between gap-2 text-[11.5px] text-slate-500 dark:text-slate-400 mt-1">
            <span className="truncate">{templateLabel}</span>
            <span className="shrink-0">Edited {formatRelativeDate(resume.updatedAt)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
          <button
            type="button"
            onClick={() => onEdit(resume.id)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-xs hover:brightness-105 transition-all cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Resume
          </button>
          <button
            type="button"
            onClick={() => onPreview(resume)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
        </div>
      </div>
    </article>
  );
}
