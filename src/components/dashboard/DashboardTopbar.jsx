import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Download,
  FilePlus2,
  Files,
  LayoutTemplate,
  LogOut,
  Menu,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  User,
  UserCheck,
  X,
} from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';
import { formatDisplayName, formatRelativeDate } from '../../utils/resumeHelpers';

const NOTIF_META = {
  welcome: { icon: Sparkles, style: 'bg-[#743BFF]/12 text-[#743BFF] dark:text-[#A78BFA]' },
  profile: { icon: UserCheck, style: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300' },
  profile_updated: { icon: UserCheck, style: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300' },
  template: { icon: LayoutTemplate, style: 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]' },
  template_selected: { icon: LayoutTemplate, style: 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]' },
  resume_created: { icon: FilePlus2, style: 'bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF]' },
  resume_updated: { icon: Pencil, style: 'bg-[#743BFF]/12 text-[#743BFF] dark:text-[#A78BFA]' },
  resume_renamed: { icon: Pencil, style: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-300' },
  resume_exported: { icon: Download, style: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-300' },
  resume_deleted: { icon: Trash2, style: 'bg-rose-500/12 text-rose-600 dark:text-rose-400' },
  feedback: { icon: MessageSquareText, style: 'bg-amber-500/12 text-amber-600 dark:text-amber-300' },
};

function getInitials(name, email) {
  const source = (name || email || 'U').trim();
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function DashboardTopbar({
  pageTitle,
  breadcrumbLabel,
  searchQuery,
  onSearchChange,
  onOpenMobileSidebar,
  onCreateNewResume,
  notifications,
  unreadCount,
  onMarkNotificationRead,
  onMarkAllRead,
  onClearNotifications,
  user,
  onNavigateSection,
  onLogout,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState('all');
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const displayName = formatDisplayName(user?.name, user?.email);
  const initials = getInitials(displayName, user?.email);

  return (
    <header className="sticky top-0 z-20 bg-white/90 dark:bg-[#080E30]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Left: Mobile Menu + Breadcrumb & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <button
                type="button"
                onClick={() => onNavigateSection('/dashboard')}
                className="hover:text-[#268BFF] transition-colors"
              >
                Home
              </button>
              <ChevronRight className="w-3 h-3 shrink-0" />
              <button
                type="button"
                onClick={() => onNavigateSection('/dashboard')}
                className={breadcrumbLabel ? 'hover:text-[#268BFF] transition-colors' : 'text-[#080D2B] dark:text-slate-200 font-semibold'}
              >
                Dashboard
              </button>
              {breadcrumbLabel && (
                <>
                  <ChevronRight className="w-3 h-3 shrink-0" />
                  <span className="text-[#080D2B] dark:text-slate-200 font-semibold truncate">
                    {breadcrumbLabel}
                  </span>
                </>
              )}
            </nav>
            <h1 className="font-display text-base sm:text-lg font-bold text-[#080D2B] dark:text-white truncate leading-tight">
              {pageTitle}
            </h1>
          </div>
        </div>

        {/* Center/Right: Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Input */}
          <div className="relative hidden md:block w-56 lg:w-72">
            <Search className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search resumes or templates..."
              aria-label="Search saved resumes or templates"
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 text-xs sm:text-sm text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0E184E] focus:outline-none focus:border-[#268BFF] focus:ring-2 focus:ring-[#268BFF]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <ThemeToggle />

          {/* Notifications Dropdown */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative p-2 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#0B1442] text-slate-600 dark:text-slate-200 hover:border-[#268BFF]/50 hover:text-[#268BFF] transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div
                role="region"
                aria-label="Notifications"
                className="absolute right-0 mt-2.5 w-80 sm:w-[390px] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 shadow-[0_24px_60px_-15px_rgba(8,13,43,0.28)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden z-40"
              >
                {/* Top Brand Accent */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF]"
                />

                {/* Header */}
                <div className="px-4 pt-3.5 pb-3 border-b border-slate-100 dark:border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#080D2B] dark:text-white">
                        Notifications
                      </span>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-[#268BFF]/12 text-[#268BFF] dark:text-[#38D0FF] tabular-nums">
                          {unreadCount} new
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={onMarkAllRead}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:bg-[#268BFF]/10 transition-colors cursor-pointer"
                        >
                          <CheckCheck className="w-3.5 h-3.5" />
                          Mark read
                        </button>
                      )}
                      {notifications.length > 0 && onClearNotifications && (
                        <button
                          type="button"
                          onClick={onClearNotifications}
                          className="px-2 py-1 rounded-lg text-[11px] font-medium text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Filter Tabs */}
                  {notifications.length > 0 && (
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-slate-100/90 dark:bg-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => setNotifFilter('all')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                          notifFilter === 'all'
                            ? 'bg-white dark:bg-[#0B1442] text-[#080D2B] dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400 hover:text-[#080D2B] dark:hover:text-white'
                        }`}
                      >
                        All ({notifications.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setNotifFilter('unread')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                          notifFilter === 'unread'
                            ? 'bg-white dark:bg-[#0B1442] text-[#080D2B] dark:text-white shadow-2xs'
                            : 'text-slate-500 dark:text-slate-400 hover:text-[#080D2B] dark:hover:text-white'
                        }`}
                      >
                        Unread ({unreadCount})
                      </button>
                    </div>
                  )}
                </div>

                {/* Notification List */}
                {(() => {
                  const visibleItems =
                    notifFilter === 'unread'
                      ? notifications.filter((n) => !n.read)
                      : notifications;

                  if (notifications.length === 0) {
                    return (
                      <div className="px-5 py-10 text-center">
                        <span className="w-10 h-10 mx-auto rounded-xl bg-slate-100 dark:bg-white/10 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-2.5">
                          <Bell className="w-5 h-5" />
                        </span>
                        <p className="text-xs font-bold text-[#080D2B] dark:text-white">
                          All caught up
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 max-w-[230px] mx-auto leading-relaxed">
                          Resume updates, exports, and workspace tips will appear here.
                        </p>
                      </div>
                    );
                  }

                  if (visibleItems.length === 0) {
                    return (
                      <div className="px-5 py-9 text-center">
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          No unread notifications
                        </p>
                        <button
                          type="button"
                          onClick={() => setNotifFilter('all')}
                          className="mt-1.5 text-[11px] font-semibold text-[#268BFF] hover:underline cursor-pointer"
                        >
                          Show all notifications
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="clean-scrollbar max-h-[340px] overflow-y-auto divide-y divide-slate-100/90 dark:divide-white/10">
                      {visibleItems.slice(0, 8).map((item) => {
                        const meta = NOTIF_META[item.type] || NOTIF_META.template;
                        const Icon = meta.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              if (!item.read && onMarkNotificationRead) {
                                onMarkNotificationRead(item.id);
                              }
                              setNotifOpen(false);
                              if (item.actionPath) {
                                onNavigateSection(item.actionPath);
                              }
                            }}
                            className={`group relative w-full px-4 py-3 text-left flex items-start gap-3 hover:bg-slate-50/90 dark:hover:bg-white/[0.04] transition-colors cursor-pointer ${
                              item.read
                                ? 'bg-white dark:bg-transparent opacity-80'
                                : 'bg-[#F5F8FF]/70 dark:bg-[#268BFF]/[0.08]'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ring-1 ring-inset ring-black/[0.04] dark:ring-white/10 ${meta.style}`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-[#080D2B] dark:text-white truncate group-hover:text-[#268BFF] dark:group-hover:text-[#38D0FF] transition-colors">
                                  {item.title}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-slate-400 shrink-0 tabular-nums">
                                  {formatRelativeDate(item.timestamp)}
                                  {!item.read && (
                                    <span
                                      aria-label="Unread"
                                      className="w-2 h-2 rounded-full bg-[#268BFF] ring-2 ring-[#268BFF]/20"
                                    />
                                  )}
                                </span>
                              </div>
                              <p className="text-[11.5px] text-slate-500 dark:text-slate-300 mt-0.5 line-clamp-1">
                                {item.detail}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* Subtle Footer */}
                {notifications.length > 0 && (
                  <div className="px-4 py-2.5 bg-slate-50/80 dark:bg-[#080E30] border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Showing latest workspace activity</span>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        onNavigateSection('/dashboard');
                      }}
                      className="font-semibold text-[#268BFF] dark:text-[#38D0FF] hover:underline cursor-pointer"
                    >
                      Dashboard
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Primary Create CTA */}
          <button
            type="button"
            onClick={onCreateNewResume}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] shadow-[0_6px_18px_-4px_rgba(38,139,255,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create New Resume</span>
            <span className="sm:hidden">New</span>
          </button>

          {/* Profile Avatar Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="inline-flex items-center gap-2 p-1 pr-2 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#0B1442] hover:border-[#268BFF]/50 transition-colors"
            >
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#743BFF] to-[#268BFF] text-white text-[11px] font-bold flex items-center justify-center">
                {initials}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200 dark:border-white/15 shadow-xl overflow-hidden z-40"
              >
                <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10">
                  <p className="text-xs font-bold text-[#080D2B] dark:text-white truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {user?.email}
                  </p>
                </div>

                <div className="p-1.5 space-y-0.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigateSection('/dashboard/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-[#268BFF]" />
                    Profile &amp; Settings
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigateSection('/dashboard/resumes');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <Files className="w-3.5 h-3.5 text-[#743BFF]" />
                    My Resumes
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      onNavigateSection('/dashboard/settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    Workspace Settings
                  </button>
                </div>

                <div className="p-1.5 border-t border-slate-100 dark:border-white/10">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="pointer-events-none w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search saved resumes or templates..."
            aria-label="Search saved resumes or templates"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-50 dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 text-xs text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0E184E] focus:outline-none focus:border-[#268BFF]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
