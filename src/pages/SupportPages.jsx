import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, LifeBuoy, Scale, Send, Shield } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SectionHeroBanner } from '../components/dashboard/SectionHeroBanner';
import { useAuth } from '../context/AuthContext';

function SupportBackButton() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(isAuthenticated ? '/dashboard/help' : '/');
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleBack}
        className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md border border-slate-200/85 dark:border-white/15 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 shadow-xs hover:border-[#268BFF]/50 hover:text-[#060B28] dark:hover:text-white transition-all cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        Back
      </button>
    </div>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.08),_transparent_50%),linear-gradient(180deg,_#F4F6FD_0%,_#F7F8FD_100%)] dark:bg-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <SupportBackButton />
        <SectionHeroBanner
          badge="Support"
          icon={LifeBuoy}
          title="Contact"
          highlight="ResuNova"
          description="Questions about templates, resume formatting, or your account? Send us a note and our team will respond promptly."
        />

        <div className="rounded-2xl border border-slate-200/85 dark:border-white/15 bg-white dark:bg-[#0B1442] shadow-[0_8px_28px_-14px_rgba(8,13,43,0.12)] p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h2 className="font-display text-xl font-bold">Message Received</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Thank you for reaching out, {name}. We have recorded your message for {email}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Enter your email ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:bg-white focus:outline-none focus:border-[#268BFF]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.08),_transparent_50%),linear-gradient(180deg,_#F4F6FD_0%,_#F7F8FD_100%)] dark:bg-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <SupportBackButton />
        <SectionHeroBanner
          badge="Legal"
          icon={Shield}
          title="Privacy"
          highlight="Policy"
          description="Effective Date: 2026 — How ResuNova protects and handles your career information."
        />

        <div className="rounded-2xl border border-slate-200/85 dark:border-white/15 bg-white dark:bg-[#0B1442] shadow-[0_8px_28px_-14px_rgba(8,13,43,0.12)] p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            ResuNova respects your privacy and handles the career information you provide solely to help you build, preview, and export your resume documents.
          </p>
          <p>
            We do not sell your personal details, academic history, or resume content to third parties. Resume edits performed in the browser stay under your direct control.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top_right,_rgba(38,139,255,0.08),_transparent_50%),linear-gradient(180deg,_#F4F6FD_0%,_#F7F8FD_100%)] dark:bg-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <SupportBackButton />
        <SectionHeroBanner
          badge="Legal"
          icon={Scale}
          title="Terms of"
          highlight="Service"
          description="Effective Date: 2026 — Clear ownership and usage terms for your ResuNova workspace."
        />

        <div className="rounded-2xl border border-slate-200/85 dark:border-white/15 bg-white dark:bg-[#0B1442] shadow-[0_8px_28px_-14px_rgba(8,13,43,0.12)] p-6 sm:p-8 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            By using ResuNova, you retain full ownership of all resume content, project descriptions, and exported PDF documents you create.
          </p>
          <p>
            ResuNova templates and builder tools are provided to assist in formatting and presenting your qualifications clearly and accurately.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
