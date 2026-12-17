import {
  Activity,
  Copy,
  Download,
  FilePlus2,
  LayoutTemplate,
  Pencil,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { formatRelativeDate, formatShortDateTime } from '../../utils/resumeHelpers';

const ACTIVITY_ICONS = {
  resume_created: { icon: FilePlus2, color: 'text-[#268BFF] bg-[#268BFF]/10' },
  resume_updated: { icon: Pencil, color: 'text-[#743BFF] bg-[#743BFF]/10' },
  resume_renamed: { icon: Pencil, color: 'text-indigo-500 bg-indigo-500/10' },
  resume_duplicated: { icon: Copy, color: 'text-[#743BFF] bg-[#743BFF]/10' },
  template_selected: { icon: LayoutTemplate, color: 'text-cyan-600 bg-cyan-500/10' },
  resume_exported: { icon: Download, color: 'text-emerald-600 bg-emerald-500/10' },
  resume_deleted: { icon: Trash2, color: 'text-rose-600 bg-rose-500/10' },
  profile_updated: { icon: UserCheck, color: 'text-emerald-600 bg-emerald-500/10' },
};

export function RecentActivityCard({ activities }) {
  return (
    <section className="h-full rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-[0_6px_22px_-12px_rgba(8,13,43,0.09)] flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#268BFF] dark:text-[#38D0FF]" />
          <h2 className="font-display text-base font-bold text-[#080D2B] dark:text-white">
            Recent Activity
          </h2>
        </div>
        {activities.length > 0 && (
          <span className="text-[11px] font-medium text-slate-400">
            Latest {Math.min(activities.length, 6)} events
          </span>
        )}
      </div>

      {activities.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-dashed border-slate-200 dark:border-white/10">
          <Activity className="w-7 h-7 text-slate-300 dark:text-slate-600 mb-2" />
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            No recent activity yet
          </p>
          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
            Create, edit, or export a resume and your workspace history will appear here automatically.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {activities.slice(0, 6).map((event) => {
            const meta = ACTIVITY_ICONS[event.type] || ACTIVITY_ICONS.resume_updated;
            const Icon = meta.icon;
            return (
              <li
                key={event.id}
                className="flex items-start justify-between gap-3 pb-3 last:pb-0 border-b last:border-b-0 border-slate-100 dark:border-white/10"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${meta.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#080D2B] dark:text-white">
                      {event.title}
                    </p>
                    <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {event.detail}
                    </p>
                  </div>
                </div>
                <span
                  title={formatShortDateTime(event.timestamp)}
                  className="text-[11px] text-slate-400 shrink-0 pt-0.5"
                >
                  {formatRelativeDate(event.timestamp)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
