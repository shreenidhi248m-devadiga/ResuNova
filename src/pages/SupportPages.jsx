import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EDF2FF] via-[#F6F3FF] to-[#EAF5FF] dark:from-[#081038] dark:via-[#050922] dark:to-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#268BFF] dark:text-[#38D0FF]">
          Support
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mt-2">
          Contact ResuNova
        </h1>
        <p className="text-slate-600 dark:text-slate-300 mt-3">
          Questions about templates, resume formatting, or your account? Send us a note and our team will respond promptly.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-50/60 dark:bg-[#0B1442] p-6 sm:p-8">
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
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#081038] border border-slate-200 dark:border-white/15 text-sm text-[#060B28] dark:text-white focus:outline-none focus:border-[#268BFF]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C3BFF] via-[#268BFF] to-[#38C8FF] shadow-md hover:brightness-105 transition-all"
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EDF2FF] via-[#F6F3FF] to-[#EAF5FF] dark:from-[#081038] dark:via-[#050922] dark:to-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#268BFF] dark:text-[#38D0FF]">
          Legal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Effective Date: 2026</p>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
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
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EDF2FF] via-[#F6F3FF] to-[#EAF5FF] dark:from-[#081038] dark:via-[#050922] dark:to-[#050922] text-[#060B28] dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#7C3BFF] dark:text-[#38D0FF]">
          Legal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Terms of Service
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Effective Date: 2026</p>
        <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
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
