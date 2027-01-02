import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useResumeWorkspace } from '../context/ResumeWorkspaceContext';
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar';
import { DashboardTopbar } from '../components/dashboard/DashboardTopbar';
import { DashboardOverview } from '../components/dashboard/DashboardOverview';
import {
  AnalyzerView,
  AssistantView,
  CreateResumeView,
  FeedbackView,
  HelpSupportView,
  MyResumesView,
  SettingsProfileView,
  TemplatesGalleryView,
} from '../components/dashboard/DashboardViews';
import {
  ConfirmDialog,
  CreateResumeModal,
  RenameResumeModal,
  ResumePreviewModal,
} from '../components/dashboard/DashboardModals';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { ResuNovaChatbox } from '../components/ResuNovaChatbox';

const SECTION_META = {
  overview: { title: 'Dashboard', breadcrumb: null },
  create: { title: 'Create Resume', breadcrumb: 'Create Resume' },
  resumes: { title: 'My Resumes', breadcrumb: 'My Resumes' },
  templates: { title: 'Templates Gallery', breadcrumb: 'Templates' },
  assistant: { title: 'AI Resume Assistant', breadcrumb: 'AI Resume Assistant' },
  analyzer: { title: 'Resume Analyzer', breadcrumb: 'Resume Analyzer' },
  feedback: { title: 'Feedback', breadcrumb: 'Feedback' },
  settings: { title: 'Settings & Profile', breadcrumb: 'Settings' },
  help: { title: 'Help & Support', breadcrumb: 'Help & Support' },
};

export function DashboardPage() {
  const { section } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const {
    resumes,
    profile,
    activities,
    notifications,
    feedbacks,
    unreadNotificationsCount,
    createResume,
    updateResume,
    renameResume,
    duplicateResume,
    deleteResume,
    toggleResumeComplete,
    recordResumeExport,
    updateProfile,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    submitFeedback,
    deleteFeedback,
  } = useResumeWorkspace();

  const activeSection = section && SECTION_META[section] ? section : 'overview';
  const meta = SECTION_META[activeSection];

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [createModalState, setCreateModalState] = useState({
    open: false,
    mode: 'template',
    templateId: undefined,
  });
  const [previewResume, setPreviewResume] = useState(null);
  const [renameTarget, setRenameTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (section && !SECTION_META[section]) {
      navigate('/dashboard', { replace: true });
    }
  }, [section, navigate]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleEditResume = (resumeId) => {
    navigate(`/builder?resumeId=${encodeURIComponent(resumeId)}`);
  };

  const handleCreateAndOpen = ({ title, templateId, mode, customConfig, socialLinks, links }) => {
    const created = createResume({ title, templateId, mode, customConfig, socialLinks, links });
    setCreateModalState({ open: false, mode: 'template', templateId: undefined });
    navigate(`/builder?resumeId=${encodeURIComponent(created.id)}`);
  };

  const handleUseTemplate = (template) => {
    setPreviewTemplate(null);
    const created = createResume({
      title: `${template.name} Resume`,
      templateId: template.id,
      mode: 'template',
    });
    navigate(`/builder?resumeId=${encodeURIComponent(created.id)}`);
  };

  const handleExportFromPreview = (resume) => {
    recordResumeExport(resume.id, resume.title);
    setPreviewResume(null);
    navigate(`/builder?resumeId=${encodeURIComponent(resume.id)}&print=1`);
  };

  const handleDuplicate = (resumeId) => {
    const copy = duplicateResume(resumeId);
    if (copy) showToast(`Duplicated "${copy.title}"`);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const deletedTitle = deleteTarget.title;
    deleteResume(deleteTarget.id);
    setDeleteTarget(null);
    showToast(`Deleted "${deletedTitle}"`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.06),_transparent_50%),radial-gradient(ellipse_at_top_left,_rgba(116,59,255,0.05),_transparent_45%),linear-gradient(180deg,_#F4F6FD_0%,_#F7F8FD_100%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.12),_transparent_50%),linear-gradient(180deg,_#050922_0%,_#060B28_100%)] text-[#080D2B] dark:text-slate-100 transition-colors duration-200">
      <DashboardSidebar
        activeSection={activeSection}
        onNavigateSection={(path) => navigate(path)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogout={handleLogout}
        resumeCount={resumes.length}
      />

      <div
        className={`min-h-screen flex flex-col transition-all duration-200 ${
          sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <DashboardTopbar
          pageTitle={meta.title}
          breadcrumbLabel={meta.breadcrumb}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onCreateNewResume={() =>
            setCreateModalState({ open: true, mode: 'template', templateId: undefined })
          }
          notifications={notifications}
          unreadCount={unreadNotificationsCount}
          onMarkNotificationRead={markNotificationRead}
          onMarkAllRead={markAllNotificationsRead}
          onClearNotifications={clearNotifications}
          user={user}
          onNavigateSection={(path) => navigate(path)}
          onLogout={handleLogout}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {toast && (
            <div
              role="status"
              className="mb-5 rounded-xl bg-white dark:bg-[#0B1442] border border-[#268BFF]/35 px-4 py-2.5 text-xs font-semibold text-[#080D2B] dark:text-white shadow-sm"
            >
              {toast}
            </div>
          )}

          {activeSection === 'overview' && (
            <DashboardOverview
              user={user}
              resumes={resumes}
              profile={profile}
              activities={activities}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              onOpenCreateModal={(mode) =>
                setCreateModalState({ open: true, mode: mode || 'template', templateId: undefined })
              }
              onNavigateSection={(path) => navigate(path)}
              onEditResume={handleEditResume}
              onPreviewResume={setPreviewResume}
              onDuplicateResume={handleDuplicate}
              onRenameResume={setRenameTarget}
              onToggleCompleteResume={toggleResumeComplete}
              onDeleteResume={setDeleteTarget}
              onPreviewTemplate={setPreviewTemplate}
              onUseTemplate={handleUseTemplate}
            />
          )}

          {activeSection === 'create' && (
            <CreateResumeView
              onCreateResume={handleCreateAndOpen}
              onPreviewTemplate={setPreviewTemplate}
            />
          )}

          {activeSection === 'resumes' && (
            <MyResumesView
              resumes={resumes}
              searchQuery={searchQuery}
              onOpenCreateModal={(mode) =>
                setCreateModalState({ open: true, mode: mode || 'template', templateId: undefined })
              }
              onEditResume={handleEditResume}
              onPreviewResume={setPreviewResume}
              onDuplicateResume={handleDuplicate}
              onRenameResume={setRenameTarget}
              onToggleCompleteResume={toggleResumeComplete}
              onDeleteResume={setDeleteTarget}
            />
          )}

          {activeSection === 'templates' && (
            <TemplatesGalleryView
              searchQuery={searchQuery}
              onPreviewTemplate={setPreviewTemplate}
              onUseTemplate={handleUseTemplate}
            />
          )}

          {activeSection === 'assistant' && (
            <AssistantView
              resumes={resumes}
              onUpdateResume={updateResume}
              onOpenCreateModal={(mode) =>
                setCreateModalState({ open: true, mode: mode || 'template', templateId: undefined })
              }
              onEditResume={handleEditResume}
            />
          )}

          {activeSection === 'analyzer' && (
            <AnalyzerView
              resumes={resumes}
              onEditResume={handleEditResume}
              onOpenCreateModal={(mode) =>
                setCreateModalState({ open: true, mode: mode || 'template', templateId: undefined })
              }
            />
          )}

          {activeSection === 'feedback' && (
            <FeedbackView
              feedbacks={feedbacks}
              onSubmitFeedback={submitFeedback}
              onDeleteFeedback={deleteFeedback}
            />
          )}

          {activeSection === 'settings' && (
            <SettingsProfileView
              profile={profile}
              latestResume={resumes[0] || null}
              onUpdateProfile={updateProfile}
            />
          )}

          {activeSection === 'help' && <HelpSupportView />}
        </main>
      </div>

      {/* Modals */}
      <CreateResumeModal
        open={createModalState.open}
        initialMode={createModalState.mode}
        initialTemplateId={createModalState.templateId}
        onClose={() =>
          setCreateModalState({ open: false, mode: 'template', templateId: undefined })
        }
        onCreate={handleCreateAndOpen}
      />

      <ResumePreviewModal
        resume={previewResume}
        onClose={() => setPreviewResume(null)}
        onEdit={handleEditResume}
        onExport={handleExportFromPreview}
      />

      <RenameResumeModal
        resume={renameTarget}
        onClose={() => setRenameTarget(null)}
        onSave={(id, nextTitle) => {
          renameResume(id, nextTitle);
          showToast(`Renamed resume to "${nextTitle}"`);
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Resume"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title || ''}"? This action cannot be undone.`}
        confirmLabel="Delete Resume"
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={handleUseTemplate}
      />

      <ResuNovaChatbox
        variant="dashboard"
        user={user}
        resumes={resumes}
        onOpenCreateModal={(mode) =>
          setCreateModalState({ open: true, mode: mode || 'template', templateId: undefined })
        }
        onNavigateSection={(path) => navigate(path)}
      />
    </div>
  );
}
