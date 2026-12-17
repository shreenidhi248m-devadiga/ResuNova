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
import { formatDisplayName } from '../../utils/resumeHelpers';

export const DASHBOARD_NAV_ITEMS = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'create', label: 'Create Resume', icon: FilePlus2, path: '/dashboard/create' },
  { id: 'resumes', label: 'My Resumes', icon: Files, path: '/dashboard/resumes' },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate, path: '/dashboard/templates' },
  { id: 'assistant', label: 'AI Resume Assistant', icon: Sparkles, path: '/dashboard/assistant' },
  { id: 'analyzer', label: 'Resume Analyzer', icon: ScanSearch, path: '/dashboard/analyzer' },
  { id: 'feedback', label: 'Feedback', icon: MessageSquareText, path: '/dashboard/feedback' },
];

export const DASHBOARD_BOTTOM_ITEMS = [
  { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  { id: 'help', label: 'Help & Support', icon: LifeBuoy, path: '/dashboard/help' },
];

function getInitials(name, email) {
  const source = (name || email || 'U').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function DashboardSidebar({
  activeSection,
  onNavigateSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  user,
  onLogout,
  resumeCount,
}) {
  const displayName = formatDisplayName(user?.name, user?.email);
  const initials = getInitials(displayName, user?.email);

  const renderNavButton = (item) => {
    const Icon = item.icon;
    const isActive = activeSection === item.id;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => {
          onNavigateSection(item.path);
          onCloseMobile();
        }}
        title={collapsed ? item.label : undefined}
        aria-current={isActive ? 'page' : undefined}
        className={`group relative w-full flex items-center ${
          collapsed ? 'justify-center px-2.5' : 'justify-between px-3.5'
        } py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] ${
          isActive
            ? 'bg-gradient-to-r from-[#743BFF]/12 via-[#268BFF]/12 to-[#38C8FF]/10 dark:from-[#743BFF]/25 dark:via-[#268BFF]/20 dark:to-[#38C8FF]/15 text-[#080D2B] dark:text-white font-semibold shadow-[inset_0_0_0_1px_rgba(38,139,255,0.22)]'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/[0.06] hover:text-[#080D2B] dark:hover:text-white'
        }`}
      >
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-[#743BFF] to-[#268BFF]"
          />
        )}
        <span className={`flex items-center ${collapsed ? '' : 'gap-3 min-w-0'}`}>
          <Icon
            className={`w-[18px] h-[18px] shrink-0 transition-colors ${
              isActive
                ? 'text-[#268BFF] dark:text-[#38D0FF]'
                : 'text-slate-400 group-hover:text-[#268BFF] dark:group-hover:text-[#38D0FF]'
            }`}
          />
          {!collapsed && <span className="truncate">{item.label}</span>}
        </span>
        {!collapsed && item.id === 'resumes' && resumeCount > 0 && (
          <span className="ml-2 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#268BFF]/10 text-[#268BFF] dark:text-[#38D0FF]">
            {resumeCount}
          </span>
        )}
      </button>
    );
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white dark:bg-[#080E30] border-r border-slate-200/85 dark:border-white/10 select-none">
      {/* Brand Header */}
      <div
        className={`h-16 px-4 flex items-center ${
          collapsed ? 'justify-center' : 'justify-between'
        } border-b border-slate-100 dark:border-white/10 shrink-0`}
      >
        <button
          type="button"
          onClick={() => {
            onNavigateSection('/dashboard');
            onCloseMobile();
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268BFF] rounded-lg"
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
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:text-[#080D2B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Dashboard Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {!collapsed && (
          <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Workspace
          </p>
        )}
        {DASHBOARD_NAV_ITEMS.map(renderNavButton)}
      </nav>

      {/* Bottom Utility Navigation & Profile */}
      <div className="px-3 py-3 border-t border-slate-100 dark:border-white/10 space-y-1 shrink-0">
        {DASHBOARD_BOTTOM_ITEMS.map(renderNavButton)}

        {/* User Profile Card */}
        <div
          className={`mt-2 pt-2.5 border-t border-slate-100 dark:border-white/10 flex items-center ${
            collapsed ? 'justify-center' : 'gap-2.5 px-2'
          }`}
        >
          <div
            title={user?.name || user?.email}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm"
          >
            {initials}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#080D2B] dark:text-white truncate">
                {displayName}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {user?.email}
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? 'Logout' : undefined}
          className={`w-full flex items-center ${
            collapsed ? 'justify-center px-2.5' : 'gap-3 px-3.5'
          } py-2.5 rounded-xl text-[13.5px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400`}
        >
          <LogOut className="w-[18px] h-[18px] shrink-0" />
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
