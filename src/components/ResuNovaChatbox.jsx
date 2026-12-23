import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Lock,
  LogIn,
  RotateCcw,
  Send,
  UserPlus,
  X,
} from 'lucide-react';
import { RESUME_TEMPLATES } from '../data/templates';
import { useAuth } from '../context/AuthContext';
import { analyzeResumeData, formatDisplayName } from '../utils/resumeHelpers';
import chatboxLogo from '../assets/chatbox-logo.jpg';

const GUEST_COMMAND_LIMIT = 5;
const GUEST_COUNT_KEY = 'resunova_guest_chat_count';

const LANDING_PROMPTS = [
  'Which template fits me?',
  'How do I export PDF?',
  'Is ResuNova free?',
  'How do I start a resume?',
];

const DASHBOARD_PROMPTS = [
  'How strong is my resume?',
  'Tips to improve ATS score',
  'Suggest a template',
  'How to add a photo?',
];

function createWelcomeMessage(variant, displayName) {
  const greeting =
    variant === 'dashboard' && displayName
      ? `Hi ${displayName}! I'm the ResuNova Studio Assistant. Ask me about your resume readiness, ATS keywords, template styles, or PDF export.`
      : `Hi there! I'm the ResuNova Assistant. Ask me about our ${RESUME_TEMPLATES.length} resume templates, live builder, ATS tips, or PDF export.`;

  return {
    id: `welcome-${variant}`,
    sender: 'bot',
    text: greeting,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

function buildChatResponse(input, { variant, resumes, onOpenCreateModal, onNavigateSection }) {
  const q = input.toLowerCase();
  const latestResume = Array.isArray(resumes) && resumes.length > 0 ? resumes[0] : null;

  // 1. Resume readiness / analyzer check
  if (
    q.includes('strong') ||
    q.includes('score') ||
    q.includes('check') ||
    q.includes('analy') ||
    q.includes('review') ||
    q.includes('my resume')
  ) {
    if (variant === 'dashboard') {
      if (!latestResume) {
        return {
          text: 'You do not have a saved resume yet. Create your first resume from any template or blank canvas, then run the Resume Analyzer for a real-time ATS and readability check.',
          action: onOpenCreateModal
            ? { label: 'Create Your First Resume', onClick: () => onOpenCreateModal('template') }
            : { label: 'Go to Create Resume', route: '/dashboard/create' },
        };
      }
      const report = analyzeResumeData(latestResume.data);
      const topGap =
        report.findings.find((f) => f.status === 'warning') ||
        report.findings.find((f) => f.status === 'info');
      return {
        text: `Your latest resume "${latestResume.title}" currently scores ${report.overallScore}% (${report.wordCount} words, ${report.bulletCount} bullets, ${report.skillCount} skills). ${
          topGap
            ? `Top suggestion: ${topGap.title} — ${topGap.detail}`
            : 'All core structure and ATS checks are passing!'
        }`,
        action: onNavigateSection
          ? { label: 'Open Resume Analyzer', onClick: () => onNavigateSection('/dashboard/analyzer') }
          : { label: 'Open Resume Analyzer', route: '/dashboard/analyzer' },
      };
    }
    return {
      text: 'Once signed in, ResuNova includes a built-in Resume Analyzer that checks contact completeness, summary length, action verbs, quantified metrics, and ATS skill coverage in real time.',
      action: { label: 'Sign In to Try Analyzer', route: '/login' },
    };
  }

  // 2. Templates
  if (
    q.includes('template') ||
    q.includes('design') ||
    q.includes('layout') ||
    q.includes('style') ||
    q.includes('fresher') ||
    q.includes('student')
  ) {
    return {
      text: `ResuNova offers ${RESUME_TEMPLATES.length} curated templates across Most Popular, ATS Friendly, Design & Media, and Students & Freshers. Popular picks include "Modern Professional", "Minimal Classic", "Creative Edge", and "Fresh Graduate".`,
      action:
        variant === 'dashboard'
          ? {
              label: 'Browse Templates Gallery',
              onClick: () => onNavigateSection?.('/dashboard/templates'),
            }
          : { label: 'Explore Templates', hash: '#templates' },
    };
  }

  // 3. Export / PDF / Print
  if (q.includes('pdf') || q.includes('export') || q.includes('download') || q.includes('print')) {
    return {
      text: 'In the Resume Builder, click "Export" in the top bar and choose either "Export PDF" for direct PDF file download or "Print Document" for crisp A4/Letter browser printing without any extra chrome.',
      action:
        variant === 'dashboard' && latestResume
          ? { label: 'Open Latest in Builder', route: `/builder?resumeId=${encodeURIComponent(latestResume.id)}` }
          : { label: 'Try Resume Builder', route: variant === 'dashboard' ? '/dashboard/create' : '/login' },
    };
  }

  // 4. Photo upload
  if (q.includes('photo') || q.includes('image') || q.includes('picture') || q.includes('avatar')) {
    return {
      text: 'Every ResuNova template supports an optional profile photo. Inside the Resume Builder under "1. Personal & Photo", upload a PNG, JPG, or WebP portrait—ResuNova auto-crops it neatly and includes it in live preview and PDF export.',
      action:
        variant === 'dashboard' && latestResume
          ? { label: 'Edit Resume Photo', route: `/builder?resumeId=${encodeURIComponent(latestResume.id)}` }
          : { label: 'Open Builder', route: variant === 'dashboard' ? '/dashboard/create' : '/login' },
    };
  }

  // 5. ATS / writing tips / AI assistant
  if (
    q.includes('ats') ||
    q.includes('tip') ||
    q.includes('improve') ||
    q.includes('summary') ||
    q.includes('bullet') ||
    q.includes('keyword') ||
    q.includes('ai')
  ) {
    return {
      text: 'To boost ATS readiness: lead experience bullets with strong action verbs (Built, Led, Optimized), include measurable outcomes (%, scale, speed), list 5–8 focused technical/domain skills, and keep your total length concise (90–550 words for 1 page).',
      action:
        variant === 'dashboard'
          ? {
              label: 'Open AI Resume Assistant',
              onClick: () => onNavigateSection?.('/dashboard/assistant'),
            }
          : { label: 'See Platform Features', hash: '#features' },
    };
  }

  // 6. Pricing / free / account
  if (q.includes('free') || q.includes('price') || q.includes('cost') || q.includes('plan')) {
    return {
      text: 'ResuNova lets you build, customize, preview, analyze, and export resumes to PDF with no paywalls. Create a workspace account in seconds to save multiple tailored resumes.',
      action:
        variant === 'dashboard'
          ? { label: 'Create New Resume', onClick: () => onOpenCreateModal?.('template') }
          : { label: 'Get Started Free', route: '/signup' },
    };
  }

  // 7. Start / create / login / signup / feedback / contact
  if (q.includes('start') || q.includes('create') || q.includes('new') || q.includes('build')) {
    return {
      text:
        variant === 'dashboard'
          ? 'Click "+ Create New Resume" from the top bar or Quick Actions to pick from 12 templates or start from a blank canvas.'
          : 'You can sign up or sign in to open your Career Studio Dashboard, pick any of the 12 templates, edit live side-by-side, and download your PDF.',
      action:
        variant === 'dashboard'
          ? { label: '+ Create New Resume', onClick: () => onOpenCreateModal?.('template') }
          : { label: 'Start Building', route: '/signup' },
    };
  }

  if (q.includes('help') || q.includes('support') || q.includes('feedback') || q.includes('contact')) {
    return {
      text:
        variant === 'dashboard'
          ? 'Need to share an idea or report an issue? Visit the Feedback tab or Help & Support center in your sidebar.'
          : 'Have questions or need assistance? You can reach out through our Contact page anytime.',
      action:
        variant === 'dashboard'
          ? { label: 'Open Feedback', onClick: () => onNavigateSection?.('/dashboard/feedback') }
          : { label: 'Contact Support', route: '/contact' },
    };
  }

  // Default helpful fallback
  return {
    text:
      variant === 'dashboard'
        ? `I can help with resume readiness checks, template suggestions, ATS tips, photo uploads, or PDF export. Try asking about your resume score or pick one of the quick prompts below!`
        : `I can help you pick a resume template (${RESUME_TEMPLATES.length} styles available), learn how live editing & PDF export work, or improve your ATS readiness. Try one of the quick questions below!`,
    action:
      variant === 'dashboard'
        ? { label: 'Open Templates Gallery', onClick: () => onNavigateSection?.('/dashboard/templates') }
        : { label: 'Explore Templates', hash: '#templates' },
  };
}

export function ResuNovaChatbox({
  variant = 'landing',
  user = null,
  resumes = [],
  onOpenCreateModal,
  onNavigateSection,
}) {
  const navigate = useNavigate();
  const { user: authUser, isAuthenticated } = useAuth();
  const activeUser = user || authUser;
  const isSignedIn = Boolean(isAuthenticated && activeUser);
  const displayName = activeUser ? formatDisplayName(activeUser.name, activeUser.email) : '';
  const storageKey = `resunova_chat_${variant}_${activeUser?.email || 'guest'}`;

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [guestCount, setGuestCount] = useState(() => {
    try {
      const stored = Number(localStorage.getItem(GUEST_COUNT_KEY) || 0);
      return Number.isFinite(stored) && stored > 0 ? stored : 0;
    } catch {
      return 0;
    }
  });
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage failures
    }
    return [createWelcomeMessage(variant, displayName)];
  });
  const [guestGateTriggered, setGuestGateTriggered] = useState(() =>
    messages.some((m) => m.kind === 'signup-gate'),
  );

  const endRef = useRef(null);
  const inputRef = useRef(null);

  const remainingGuestCommands = Math.max(0, GUEST_COMMAND_LIMIT - guestCount);

  const quickPrompts = useMemo(
    () => (variant === 'dashboard' ? DASHBOARD_PROMPTS : LANDING_PROMPTS),
    [variant],
  );

  useEffect(() => {
    if (!isSignedIn) {
      try {
        localStorage.setItem(GUEST_COUNT_KEY, String(guestCount));
      } catch {
        // Ignore storage failures
      }
    }
  }, [guestCount, isSignedIn]);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage failures
    }
  }, [messages, storageKey]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (rawText) => {
    const cleanText = String(rawText ?? input).trim();
    if (!cleanText) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: cleanText,
      time: nowTime,
    };

    if (!isSignedIn && guestCount >= GUEST_COMMAND_LIMIT) {
      const gateMsg = {
        id: `bot-gate-${Date.now() + 1}`,
        sender: 'bot',
        kind: 'signup-gate',
        text: `You have already used your ${GUEST_COMMAND_LIMIT} free guest commands. Please sign up for a free account first (or sign in) to continue chatting with ResuNova Assistant.`,
        time: nowTime,
      };
      setMessages((prev) => [...prev, userMsg, gateMsg]);
      setGuestGateTriggered(true);
      setInput('');
      return;
    }

    if (!isSignedIn) {
      setGuestCount((prev) => prev + 1);
    }

    const reply = buildChatResponse(cleanText, {
      variant,
      resumes,
      onOpenCreateModal,
      onNavigateSection,
    });

    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      actionType: reply.action?.route
        ? 'route'
        : reply.action?.hash
          ? 'hash'
          : reply.action?.onClick
            ? 'callback'
            : null,
      actionLabel: reply.action?.label || '',
      actionTarget: reply.action?.route || reply.action?.hash || '',
      time: nowTime,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleActionClick = (msg) => {
    if (msg.actionType === 'hash' && msg.actionTarget) {
      const targetEl = document.getElementById(msg.actionTarget.replace('#', ''));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(`/${msg.actionTarget}`);
      }
      return;
    }

    if (msg.actionType === 'route' && msg.actionTarget) {
      navigate(msg.actionTarget);
      return;
    }

    // Recompute live callback for restored sessionStorage messages
    const reply = buildChatResponse(msg.text, {
      variant,
      resumes,
      onOpenCreateModal,
      onNavigateSection,
    });
    if (reply.action?.onClick) {
      reply.action.onClick();
    } else if (msg.actionLabel === 'Create Your First Resume' || msg.actionLabel === 'Create New Resume' || msg.actionLabel === '+ Create New Resume') {
      onOpenCreateModal?.('template');
    } else if (msg.actionLabel === 'Open Resume Analyzer') {
      onNavigateSection?.('/dashboard/analyzer');
    } else if (msg.actionLabel === 'Browse Templates Gallery' || msg.actionLabel === 'Open Templates Gallery') {
      onNavigateSection?.('/dashboard/templates');
    } else if (msg.actionLabel === 'Open AI Resume Assistant') {
      onNavigateSection?.('/dashboard/assistant');
    } else if (msg.actionLabel === 'Open Feedback') {
      onNavigateSection?.('/dashboard/feedback');
    }
  };

  const handleClear = () => {
    setMessages([createWelcomeMessage(variant, displayName)]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 print:hidden flex flex-col items-end">
      {isOpen && (
        <section
          aria-label="ResuNova Assistant Chatbox"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[375px] h-[500px] max-h-[calc(100vh-6rem)] rounded-2xl bg-white dark:bg-[#0B1442] border border-slate-200/90 dark:border-white/15 shadow-[0_24px_60px_-15px_rgba(8,13,43,0.35)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-[#080D2B] via-[#0F1A52] to-[#122064] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#050819] ring-1 ring-[#38C8FF]/50 overflow-hidden shadow-md shrink-0 flex items-center justify-center">
                <img
                  src={chatboxLogo}
                  alt="ResuNova Assistant logo"
                  className="w-full h-full object-cover scale-115"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-white leading-tight truncate">
                  ResuNova Assistant
                </p>
                <p className="text-[11px] text-cyan-200/90 flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      !isSignedIn && remainingGuestCommands === 0
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                  {isSignedIn
                    ? variant === 'dashboard'
                      ? 'Workspace Guide'
                      : 'Career Studio Help'
                    : remainingGuestCommands > 0
                      ? `Guest trial · ${remainingGuestCommands}/${GUEST_COMMAND_LIMIT} free left`
                      : 'Sign up to continue chatting'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleClear}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chatbox"
                aria-label="Close chatbox"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto clean-scrollbar p-4 space-y-3 bg-gradient-to-b from-[#F7F9FF] to-white dark:from-[#081038] dark:to-[#0A1342]">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <span className="w-8 h-8 rounded-full bg-[#050819] ring-1 ring-[#268BFF]/40 overflow-hidden flex items-center justify-center shadow-xs shrink-0">
                      <img
                        src={chatboxLogo}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover scale-115"
                      />
                    </span>
                  )}

                  <div className={`max-w-[82%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                        isUser
                          ? 'bg-gradient-to-r from-[#743BFF] to-[#268BFF] text-white rounded-br-sm shadow-sm'
                          : 'bg-white dark:bg-[#0E184D] text-[#080D2B] dark:text-slate-100 border border-slate-200/80 dark:border-white/10 rounded-bl-sm shadow-2xs'
                      }`}
                    >
                      <p>{msg.text}</p>

                      {!isUser && msg.kind === 'signup-gate' && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => navigate('/signup')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] shadow-sm hover:brightness-105 transition-all cursor-pointer"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            Sign Up First
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate('/login')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold bg-slate-100 dark:bg-white/10 text-[#080D2B] dark:text-white hover:bg-slate-200/80 dark:hover:bg-white/15 transition-colors cursor-pointer"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            Sign In
                          </button>
                        </div>
                      )}

                      {!isUser && msg.kind !== 'signup-gate' && msg.actionLabel && (
                        <button
                          type="button"
                          onClick={() => handleActionClick(msg)}
                          className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11.5px] font-semibold bg-[#268BFF]/10 dark:bg-[#268BFF]/20 text-[#268BFF] dark:text-[#38D0FF] hover:bg-[#268BFF]/18 transition-colors cursor-pointer"
                        >
                          {msg.actionLabel}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p
                      className={`text-[10px] text-slate-400 px-1 ${
                        isUser ? 'text-right' : 'text-left'
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Quick Prompt Suggestions */}
          {(isSignedIn || !guestGateTriggered) && (
            <div className="px-3 py-2 border-t border-slate-100 dark:border-white/10 bg-slate-50/80 dark:bg-[#081038] flex items-center gap-1.5 overflow-x-auto clean-scrollbar shrink-0">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-white dark:bg-[#101B54] border border-slate-200/90 dark:border-white/15 text-slate-600 dark:text-slate-200 hover:border-[#268BFF] hover:text-[#268BFF] dark:hover:text-[#38D0FF] transition-colors cursor-pointer shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar or Sign-Up Gate Footer */}
          {!isSignedIn && guestGateTriggered ? (
            <div className="p-3 border-t border-slate-200/80 dark:border-white/10 bg-gradient-to-r from-[#743BFF]/[0.08] via-[#268BFF]/[0.08] to-[#38C8FF]/[0.1] dark:from-[#743BFF]/20 dark:via-[#268BFF]/20 dark:to-[#38C8FF]/20 flex items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Lock className="w-4 h-4 text-[#743BFF] dark:text-[#38D0FF] shrink-0" />
                <p className="text-[11.5px] font-semibold text-[#080D2B] dark:text-white truncate">
                  Sign up free to continue chatting
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] shadow-sm hover:brightness-105 transition-all cursor-pointer shrink-0"
              >
                <UserPlus className="w-3.5 h-3.5" />
                Sign Up
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0B1442] flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isSignedIn
                    ? 'Ask about templates, ATS, PDF...'
                    : remainingGuestCommands > 0
                      ? `Ask a question (${remainingGuestCommands} free left)...`
                      : 'Enter message or sign up free...'
                }
                aria-label="Type your message"
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-xs sm:text-[13px] text-[#080D2B] dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-[#0A1342] focus:outline-none focus:border-[#268BFF]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white bg-gradient-to-r from-[#743BFF] to-[#268BFF] shadow-md hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close ResuNova Assistant' : 'Open ResuNova Assistant'}
        aria-expanded={isOpen}
        className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-gradient-to-r from-[#743BFF] via-[#268BFF] to-[#38C8FF] text-white shadow-[0_14px_34px_-6px_rgba(38,139,255,0.6)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#050819] ring-1 ring-white/35 overflow-hidden shrink-0">
          {isOpen ? (
            <X className="w-4 h-4 text-white" />
          ) : (
            <img
              src={chatboxLogo}
              alt="ResuNova Assistant"
              className="w-full h-full object-cover scale-115"
            />
          )}
        </span>
        <span className="text-xs sm:text-[13px] font-bold tracking-tight">
          {isOpen ? 'Close Chat' : 'Ask ResuNova'}
        </span>
      </button>
    </div>
  );
}
