import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { RESUME_TEMPLATES } from '../data/templates';
import {
  createBlankResumeData,
  createCustomResumeData,
  createTemplateResumeData,
  formatSocialLinksString,
  parseSocialLinks,
} from '../utils/resumeHelpers';

const WORKSPACE_STORAGE_PREFIX = 'resunova-workspace-v1:';

function getStorageKey(email) {
  if (!email) return null;
  return `${WORKSPACE_STORAGE_PREFIX}${email.trim().toLowerCase()}`;
}

function createInitialProfile(user) {
  return {
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    photo: '',
    location: '',
    headline: '',
    links: '',
    socialLinks: [],
    education: [],
    skills: [],
    projects: [],
    experience: [],
    certifications: [],
    certificatePhotos: [],
  };
}

function createDefaultNotifications() {
  const now = new Date().toISOString();
  return [
    {
      id: 'notif-welcome',
      type: 'welcome',
      title: 'Welcome to ResuNova Studio',
      detail: 'Start from a curated template or blank layout to build your first resume.',
      actionPath: '/dashboard/create',
      timestamp: now,
      read: false,
    },
    {
      id: 'notif-profile-tip',
      type: 'profile',
      title: 'Complete your career profile',
      detail: 'Add education, skills, and projects to reach 100% profile readiness.',
      actionPath: '/dashboard/settings',
      timestamp: now,
      read: false,
    },
    {
      id: 'notif-templates-tip',
      type: 'template',
      title: `Explore ${RESUME_TEMPLATES.length} ATS-ready templates`,
      detail: 'Preview Modern, Executive, Engineering, Design, Academic & Minimal styles.',
      actionPath: '/dashboard/templates',
      timestamp: now,
      read: false,
    },
  ];
}

function createDefaultWorkspace(user) {
  return {
    resumes: [],
    profile: createInitialProfile(user),
    activities: [],
    notifications: createDefaultNotifications(),
    onboardingSeeded: true,
    feedbacks: [],
  };
}

function loadUserWorkspace(user) {
  const key = getStorageKey(user?.email);
  if (!key || typeof window === 'undefined') {
    return createDefaultWorkspace(user);
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return createDefaultWorkspace(user);
    const parsed = JSON.parse(raw);
    const existingNotifications = Array.isArray(parsed.notifications) ? parsed.notifications : [];
    const shouldSeed = !parsed.onboardingSeeded && existingNotifications.length === 0;
    return {
      resumes: Array.isArray(parsed.resumes) ? parsed.resumes : [],
      profile: {
        ...createInitialProfile(user),
        ...(parsed.profile || {}),
      },
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      notifications: shouldSeed ? createDefaultNotifications() : existingNotifications,
      onboardingSeeded: true,
      feedbacks: Array.isArray(parsed.feedbacks) ? parsed.feedbacks : [],
    };
  } catch {
    return createDefaultWorkspace(user);
  }
}

function makeId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const ResumeWorkspaceContext = createContext(null);

export function ResumeWorkspaceProvider({ children }) {
  const { user } = useAuth();
  const [workspace, setWorkspace] = useState(() => loadUserWorkspace(user));

  // Reload workspace whenever the authenticated user changes
  useEffect(() => {
    setWorkspace(loadUserWorkspace(user));
  }, [user?.email, user?.name]);

  // Persist workspace strictly scoped to the authenticated user's key
  useEffect(() => {
    const key = getStorageKey(user?.email);
    if (!key || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota errors
    }
  }, [workspace, user?.email]);

  const appendEvent = (prev, { type, title, detail, actionPath = '/dashboard/resumes' }) => {
    const now = new Date().toISOString();
    const activity = {
      id: makeId('act'),
      type,
      title,
      detail,
      timestamp: now,
    };
    const notification = {
      id: makeId('notif'),
      type,
      title,
      detail,
      actionPath,
      timestamp: now,
      read: false,
    };
    return {
      activities: [activity, ...prev.activities].slice(0, 30),
      notifications: [notification, ...prev.notifications].slice(0, 15),
    };
  };

  const createResume = useCallback(
    ({
      title,
      templateId = RESUME_TEMPLATES[0].id,
      mode = 'template',
      customConfig,
      initialData,
      socialLinks,
      links,
    } = {}) => {
      const now = new Date().toISOString();
      const isCustomMode = mode === 'custom' || templateId === 'custom';
      const tpl = RESUME_TEMPLATES.find((t) => t.id === templateId) || RESUME_TEMPLATES[0];
      const resolvedTemplateId = isCustomMode ? 'custom' : tpl.id;
      const baseData =
        initialData ||
        (isCustomMode
          ? createCustomResumeData(user, workspace.profile, customConfig)
          : mode === 'blank'
            ? createBlankResumeData(user, workspace.profile)
            : createTemplateResumeData(tpl.id, user, workspace.profile));
      const hasProvidedLinks =
        (Array.isArray(socialLinks) && socialLinks.length > 0) ||
        Boolean(String(links || '').trim());
      const formattedProvidedLinks = hasProvidedLinks
        ? formatSocialLinksString(socialLinks, links)
        : '';
      const data = hasProvidedLinks
        ? {
            ...baseData,
            socialLinks: parseSocialLinks(socialLinks, formattedProvidedLinks),
            links: formattedProvidedLinks,
          }
        : baseData;

      const cleanTitle =
        title?.trim() ||
        (isCustomMode
          ? 'Custom Resume'
          : mode === 'blank'
            ? 'Untitled Resume'
            : `${tpl.name} Resume`);

      const newResume = {
        id: makeId('res'),
        title: cleanTitle,
        templateId: resolvedTemplateId,
        data,
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
        lastExportedAt: null,
      };

      setWorkspace((prev) => {
        const logs = appendEvent(prev, {
          type: mode === 'blank' || isCustomMode ? 'resume_created' : 'template_selected',
          title: 'Resume created',
          detail: isCustomMode
            ? `"${cleanTitle}" with Custom Studio layout`
            : mode === 'blank'
              ? `"${cleanTitle}" from blank canvas`
              : `"${cleanTitle}" using ${tpl.name}`,
        });
        return {
          ...prev,
          resumes: [newResume, ...prev.resumes],
          ...logs,
        };
      });

      return newResume;
    },
    [user, workspace.profile],
  );

  const updateResume = useCallback((resumeId, patch, { logUpdate = true } = {}) => {
    const now = new Date().toISOString();
    setWorkspace((prev) => {
      const target = prev.resumes.find((r) => r.id === resumeId);
      if (!target) return prev;

      const updatedTitle = patch.title !== undefined ? patch.title : target.title;
      const updated = prev.resumes.map((r) =>
        r.id === resumeId
          ? {
              ...r,
              ...patch,
              updatedAt: now,
            }
          : r,
      );

      let nextEvents = {};
      if (logUpdate) {
        nextEvents = appendEvent(prev, {
          type: 'resume_updated',
          title: 'Resume updated',
          detail: `Saved changes to "${updatedTitle}"`,
        });
      }

      return {
        ...prev,
        resumes: updated,
        ...nextEvents,
      };
    });
  }, []);

  const renameResume = useCallback((resumeId, nextTitle) => {
    const clean = nextTitle?.trim();
    if (!clean) return false;
    const now = new Date().toISOString();

    setWorkspace((prev) => {
      const target = prev.resumes.find((r) => r.id === resumeId);
      if (!target || target.title === clean) return prev;

      const logs = appendEvent(prev, {
        type: 'resume_renamed',
        title: 'Resume renamed',
        detail: `Renamed "${target.title}" to "${clean}"`,
      });

      return {
        ...prev,
        resumes: prev.resumes.map((r) =>
          r.id === resumeId ? { ...r, title: clean, updatedAt: now } : r,
        ),
        ...logs,
      };
    });
    return true;
  }, []);

  const duplicateResume = useCallback(
    (resumeId) => {
      const source = workspace.resumes.find((r) => r.id === resumeId);
      if (!source) return null;

      const now = new Date().toISOString();
      const copyTitle = `${source.title} (Copy)`;
      const createdCopy = {
        ...structuredClone(source),
        id: makeId('res'),
        title: copyTitle,
        createdAt: now,
        updatedAt: now,
        lastExportedAt: null,
      };

      setWorkspace((prev) => {
        const logs = appendEvent(prev, {
          type: 'resume_created',
          title: 'Resume duplicated',
          detail: `Created "${copyTitle}" from "${source.title}"`,
        });

        return {
          ...prev,
          resumes: [createdCopy, ...prev.resumes],
          ...logs,
        };
      });

      return createdCopy;
    },
    [workspace.resumes],
  );

  const deleteResume = useCallback((resumeId) => {
    setWorkspace((prev) => {
      const target = prev.resumes.find((r) => r.id === resumeId);
      if (!target) return prev;

      const logs = appendEvent(prev, {
        type: 'resume_deleted',
        title: 'Resume deleted',
        detail: `Removed "${target.title}"`,
      });

      return {
        ...prev,
        resumes: prev.resumes.filter((r) => r.id !== resumeId),
        ...logs,
      };
    });
  }, []);

  const toggleResumeComplete = useCallback((resumeId) => {
    const now = new Date().toISOString();
    setWorkspace((prev) => {
      const target = prev.resumes.find((r) => r.id === resumeId);
      if (!target) return prev;
      const nextState = !target.isCompleted;

      const logs = appendEvent(prev, {
        type: 'resume_updated',
        title: nextState ? 'Resume marked complete' : 'Resume marked in progress',
        detail: `"${target.title}"`,
      });

      return {
        ...prev,
        resumes: prev.resumes.map((r) =>
          r.id === resumeId ? { ...r, isCompleted: nextState, updatedAt: now } : r,
        ),
        ...logs,
      };
    });
  }, []);

  const recordResumeExport = useCallback((resumeId, fallbackTitle = 'Resume') => {
    const now = new Date().toISOString();
    setWorkspace((prev) => {
      const target = resumeId ? prev.resumes.find((r) => r.id === resumeId) : null;
      const label = target?.title || fallbackTitle;

      const logs = appendEvent(prev, {
        type: 'resume_exported',
        title: 'Resume exported',
        detail: `Exported "${label}" as PDF`,
      });

      return {
        ...prev,
        resumes: target
          ? prev.resumes.map((r) =>
              r.id === resumeId ? { ...r, lastExportedAt: now, updatedAt: now } : r,
            )
          : prev.resumes,
        ...logs,
      };
    });
  }, []);

  const updateProfile = useCallback((nextProfile) => {
    setWorkspace((prev) => {
      const logs = appendEvent(prev, {
        type: 'profile_updated',
        title: 'Profile updated',
        detail: 'Saved career profile details',
        actionPath: '/dashboard/settings',
      });
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...nextProfile,
        },
        ...logs,
      };
    });
  }, []);

  const markNotificationRead = useCallback((notificationId) => {
    setWorkspace((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n,
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setWorkspace((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const clearNotifications = useCallback(() => {
    setWorkspace((prev) => ({
      ...prev,
      notifications: [],
      onboardingSeeded: true,
    }));
  }, []);

  const submitFeedback = useCallback(({ category, rating, title, tags = [], message }) => {
    const now = new Date().toISOString();
    const entry = {
      id: makeId('fb'),
      category,
      rating,
      title: title?.trim() || '',
      tags: Array.isArray(tags) ? tags : [],
      message: message.trim(),
      createdAt: now,
    };
    const notif = {
      id: makeId('notif'),
      type: 'feedback',
      title: 'Feedback saved',
      detail: `Recorded your ${category} note (${rating}/5).`,
      actionPath: '/dashboard/feedback',
      timestamp: now,
      read: false,
    };
    setWorkspace((prev) => ({
      ...prev,
      feedbacks: [entry, ...prev.feedbacks],
      notifications: [notif, ...prev.notifications].slice(0, 15),
    }));
    return entry;
  }, []);

  const deleteFeedback = useCallback((feedbackId) => {
    setWorkspace((prev) => ({
      ...prev,
      feedbacks: prev.feedbacks.filter((f) => f.id !== feedbackId),
    }));
  }, []);

  const unreadNotificationsCount = useMemo(
    () => workspace.notifications.filter((n) => !n.read).length,
    [workspace.notifications],
  );

  const value = useMemo(
    () => ({
      resumes: workspace.resumes,
      profile: workspace.profile,
      activities: workspace.activities,
      notifications: workspace.notifications,
      feedbacks: workspace.feedbacks,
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
    }),
    [
      workspace,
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
    ],
  );

  return (
    <ResumeWorkspaceContext.Provider value={value}>
      {children}
    </ResumeWorkspaceContext.Provider>
  );
}

export function useResumeWorkspace() {
  const ctx = useContext(ResumeWorkspaceContext);
  if (!ctx) {
    throw new Error('useResumeWorkspace must be used inside ResumeWorkspaceProvider');
  }
  return ctx;
}
