import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  Files,
  LayoutDashboard,
  LayoutTemplate,
  LifeBuoy,
  LogOut,
  MessageSquareText,
  ScanSearch,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { ResuNovaLogo } from '../ResuNovaLogo';

export const DASHBOARD_NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
    iconGrad: 'from-[#268BFF] to-[#4F46E5]',
    iconSoft: 'bg-blue-500/12 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300 ring-blue-500/20',
    activeBg: 'bg-gradient-to-r from-[#268BFF]/15 via-[#4F46E5]/10 to-cyan-400/10 dark:from-[#268BFF]/28 dark:to-[#4F46E5]/18',
    hoverBg: 'hover:bg-blue-50/85 dark:hover:bg-blue-500/12',
    ringColor: 'ring-blue-500/30',
    barGrad: 'from-[#268BFF] to-[#4F46E5]',
  },
  {
    id: 'create',
    label: 'Create Resume',
    icon: FilePlus2,
    path: '/dashboard/create',
    iconGrad: 'from-[#10B981] to-[#0D9488]',
    iconSoft: 'bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 ring-emerald-500/20',
    activeBg: 'bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-400/10 dark:from-emerald-500/28 dark:to-teal-500/18',
    hoverBg: 'hover:bg-emerald-50/85 dark:hover:bg-emerald-500/12',
    ringColor: 'ring-emerald-500/30',
    barGrad: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'resumes',
    label: 'My Resumes',
    icon: Files,
    path: '/dashboard/resumes',
    iconGrad: 'from-[#743BFF] to-[#9333EA]',
    iconSoft: 'bg-violet-500/12 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300 ring-violet-500/20',
    activeBg: 'bg-gradient-to-r from-[#743BFF]/15 via-purple-500/10 to-fuchsia-400/10 dark:from-[#743BFF]/28 dark:to-purple-500/18',
    hoverBg: 'hover:bg-violet-50/85 dark:hover:bg-violet-500/12',
    ringColor: 'ring-violet-500/30',
    barGrad: 'from-[#743BFF] to-purple-500',
  },
  {
    id: 'templates',
    label: 'Templates',
    icon: LayoutTemplate,
    path: '/dashboard/templates',
    iconGrad: 'from-[#F59E0B] to-[#EA580C]',
    iconSoft: 'bg-amber-500/14 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300 ring-amber-500/25',
    activeBg: 'bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-yellow-400/10 dark:from-amber-500/28 dark:to-orange-500/18',
    hoverBg: 'hover:bg-amber-50/85 dark:hover:bg-amber-500/12',
    ringColor: 'ring-amber-500/30',
    barGrad: 'from-amber-500 to-orange-500',
  },
  {
    id: 'assistant',
    label: 'AI Resume Assistant',
    icon: Sparkles,
    path: '/dashboard/assistant',
    iconGrad: 'from-[#EC4899] to-[#8B5CF6]',
    iconSoft: 'bg-pink-500/12 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300 ring-pink-500/20',
    activeBg: 'bg-gradient-to-r from-pink-500/15 via-fuchsia-500/10 to-violet-500/10 dark:from-pink-500/28 dark:to-violet-500/18',
    hoverBg: 'hover:bg-pink-50/85 dark:hover:bg-pink-500/12',
    ringColor: 'ring-pink-500/30',
    barGrad: 'from-pink-500 to-violet-500',
  },
  {
    id: 'analyzer',
    label: 'Resume Analyzer',
    icon: ScanSearch,
    path: '/dashboard/analyzer',
    iconGrad: 'from-[#06B6D4] to-[#268BFF]',
    iconSoft: 'bg-cyan-500/14 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300 ring-cyan-500/25',
    activeBg: 'bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-blue-500/10 dark:from-cyan-500/28 dark:to-blue-500/18',
    hoverBg: 'hover:bg-cyan-50/85 dark:hover:bg-cyan-500/12',
    ringColor: 'ring-cyan-500/30',
    barGrad: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'feedback',
    label: 'Feedback',
    icon: MessageSquareText,
    path: '/dashboard/feedback',
    iconGrad: 'from-[#F43F5E] to-[#FB7185]',
    iconSoft: 'bg-rose-500/12 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300 ring-rose-500/20',
    activeBg: 'bg-gradient-to-r from-rose-500/15 via-pink-500/10 to-orange-400/10 dark:from-rose-500/28 dark:to-pink-500/18',
    hoverBg: 'hover:bg-rose-50/85 dark:hover:bg-rose-500/12',
    ringColor: 'ring-rose-500/30',
    barGrad: 'from-rose-500 to-pink-500',
  },
];

export const DASHBOARD_BOTTOM_ITEMS = [
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    path: '/dashboard/settings',
    iconGrad: 'from-[#6366F1] to-[#4F46E5]',
    iconSoft: 'bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300 ring-indigo-500/20',
    activeBg: 'bg-gradient-to-r from-indigo-500/15 to-blue-500/10 dark:from-indigo-500/28 dark:to-blue-500/18',
    hoverBg: 'hover:bg-indigo-50/85 dark:hover:bg-indigo-500/12',
    ringColor: 'ring-indigo-500/30',
    barGrad: 'from-indigo-500 to-blue-500',
  },
  {
    id: 'help',
    label: 'Help & Support',
    icon: LifeBuoy,
    path: '/dashboard/help',
    iconGrad: 'from-[#0EA5E9] to-[#14B8A6]',
    iconSoft: 'bg-sky-500/12 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300 ring-sky-500/20',
    activeBg: 'bg-gradient-to-r from-sky-500/15 to-teal-500/10 dark:from-sky-500/28 dark:to-teal-500/18',
    hoverBg: 'hover:bg-sky-50/85 dark:hover:bg-sky-500/12',
    ringColor: 'ring-sky-500/30',
    barGrad: 'from-sky-500 to-teal-500',
  },
];

export function DashboardSidebar({
  activeSection,
  onNavigateSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogout,
  resumeCount,
}) {
  const [hoveredTip, setHoveredTip] = useState(null);

  useEffect(() => {
    if (!collapsed) {
      setHoveredTip(null);
    }
  }, [collapsed]);

  const showTooltip = (e, label, extra = null, tone = 'default') => {
    if (!collapsed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredTip({
      label,
      extra,
      tone,
      top: rect.top + rect.height / 2,
      left: rect.right + 12,
    });
  };

  const hideTooltip = () => {
    setHoveredTip(null);
  };

  const renderNavButton = (item) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;
    const extraBadge = item.id === 'resumes' && resumeCount > 0 ? resumeCount : null;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          hideTooltip();
          onNavigateSection(item.path);
          onCloseMobile();
        }}
        onMouseEnter={(e) => showTooltip(e, item.label, extraBadge)}
        onMouseLeave={hideTooltip}
        onFocus={(e) => showTooltip(e, item.label, extraBadge)}
        onBlur={hideTooltip}
        aria-label={item.label}
        aria-current={isActive ? 'page' : undefined}
        className={`group relative w-full flex items-center ${
          collapsed ? 'justify-center px-2' : 'justify-between px-2.5'
        } py-1.5 rounded-xl text-[13px] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] ${
          isActive
            ? `bg-white/85 dark:bg-white/12 ring-1 ${item.ringColor} text-[#080D2B] dark:text-white font-bold shadow-sm`
            : `text-[#11193F] dark:text-slate-100 font-medium hover:bg-white/55 dark:hover:bg-white/10 hover:text-[#080D2B] dark:hover:text-white`
        }`}
      >
        {isActive && (
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-gradient-to-b ${item.barGrad}`}
          />
        )}
        <span className={`flex items-center ${collapsed ? '' : 'gap-2 min-w-0'}`}>
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
              isActive
                ? `bg-gradient-to-br ${item.iconGrad} text-white shadow-sm`
                : `${item.iconSoft} ring-1`
            }`}
          >
            <Icon className="w-[15px] h-[15px]" />
          </span>
          {!collapsed && <span className="truncate">{item.label}</span>}
        </span>
        {!collapsed && item.id === 'resumes' && resumeCount > 0 && (
          <span className="ml-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white shadow-2xs tabular-nums">
            {resumeCount}
          </span>
        )}
      </button>
    );
  };

  const sidebarContent = (
    <div className="relative h-full flex flex-col bg-[radial-gradient(circle_at_15%_12%,rgba(116,59,255,0.22),transparent_42%),radial-gradient(circle_at_88%_82%,rgba(56,200,255,0.24),transparent_46%),linear-gradient(180deg,#E5DEFF_0%,#DFEAFF_52%,#D9F1FF_100%)] dark:bg-[radial-gradient(circle_at_15%_12%,rgba(116,59,255,0.34),transparent_45%),radial-gradient(circle_at_88%_82%,rgba(38,139,255,0.28),transparent_48%),linear-gradient(180deg,#121D66_0%,#0B144A_55%,#070D33_100%)] border-r border-indigo-300/70 dark:border-indigo-400/20 select-none overflow-hidden">
      {/* Top Rainbow Brand Accent */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full shrink-0"
        style={{
          background: 'linear-gradient(90deg, #743BFF 0%, #268BFF 35%, #06B6D4 68%, #EC4899 100%)',
        }}
      />

      {/* Brand Header */}
      <div
        className={`relative h-16 px-4 flex items-center ${
          collapsed ? 'justify-center' : 'justify-between'
        } border-b border-indigo-300/45 dark:border-white/12 bg-white/25 dark:bg-white/[0.04] backdrop-blur-xs shrink-0`}
      >
        <button
          type="button"
          onClick={() => {
            hideTooltip();
            onNavigateSection('/dashboard');
            onCloseMobile();
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] rounded-lg cursor-pointer"
          aria-label="ResuNova Dashboard Home"
        >
          <ResuNovaLogo
            variant="auto"
            size="sm"
            showWordmark={!collapsed}
          />
        </button>

        <button
          type="button"
          onClick={() => {
            hideTooltip();
            onToggleCollapse();
          }}
          onMouseEnter={(e) =>
            showTooltip(e, collapsed ? 'Expand Sidebar' : 'Collapse Sidebar')
          }
          onMouseLeave={hideTooltip}
          onFocus={(e) =>
            showTooltip(e, collapsed ? 'Expand Sidebar' : 'Collapse Sidebar')
          }
          onBlur={hideTooltip}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-lg text-indigo-700 dark:text-cyan-300 bg-white/60 dark:bg-white/12 hover:bg-gradient-to-r hover:from-[#743BFF] hover:to-[#268BFF] hover:text-white transition-all cursor-pointer shadow-2xs"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 dark:text-slate-200 hover:bg-white/50 dark:hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Dashboard Navigation" className="flex-1 overflow-y-auto clean-scrollbar px-2.5 py-3 space-y-1">
        {!collapsed && (
          <p className="px-2.5 pb-1 text-[10.5px] font-extrabold uppercase tracking-widest text-[#5B21B6] dark:text-[#67E8F9]">
            Workspace
          </p>
        )}
        {DASHBOARD_NAV_ITEMS.map(renderNavButton)}
      </nav>

      {/* Bottom Utility Navigation */}
      <div className="px-2.5 py-2 border-t border-indigo-300/45 dark:border-white/12 bg-white/25 dark:bg-white/[0.04] space-y-1 shrink-0">
        {DASHBOARD_BOTTOM_ITEMS.map(renderNavButton)}

        <button
          type="button"
          onClick={() => {
            hideTooltip();
            onLogout();
          }}
          onMouseEnter={(e) => showTooltip(e, 'Logout', null, 'danger')}
          onMouseLeave={hideTooltip}
          onFocus={(e) => showTooltip(e, 'Logout', null, 'danger')}
          onBlur={hideTooltip}
          aria-label="Logout"
          className={`group w-full flex items-center ${
            collapsed ? 'justify-center px-2' : 'gap-2 px-2.5'
          } py-1.5 rounded-xl text-[13px] font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/15 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400`}
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
            <LogOut className="w-[15px] h-[15px]" />
          </span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed/Collapsible Sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 transition-all duration-200 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Instant Floating Tooltip for Collapsed Sidebar Icons */}
      {collapsed && hoveredTip && (
        <div
          role="tooltip"
          style={{ top: hoveredTip.top, left: hoveredTip.left }}
          className={`hidden lg:flex pointer-events-none fixed z-50 -translate-y-1/2 items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-[0_12px_28px_-6px_rgba(8,13,43,0.45)] border whitespace-nowrap ${
            hoveredTip.tone === 'danger'
              ? 'bg-rose-600 text-white border-rose-400/50'
              : 'bg-[#080D2B] dark:bg-[#13205E] text-white border-[#38C8FF]/30'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 border-l border-b ${
              hoveredTip.tone === 'danger'
                ? 'bg-rose-600 border-rose-400/50'
                : 'bg-[#080D2B] dark:bg-[#13205E] border-[#38C8FF]/30'
            }`}
          />
          <span className="relative z-10">{hoveredTip.label}</span>
          {hoveredTip.extra !== null && (
            <span className="relative z-10 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#268BFF]/25 text-[#38D0FF] tabular-nums">
              {hoveredTip.extra}
            </span>
          )}
        </div>
      )}

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#080D2B]/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
