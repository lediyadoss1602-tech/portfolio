import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Sun, Moon, Linkedin, Github, User } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSocialNotice: (platform: 'linkedin' | 'github') => void;
}

export default function HeroSection({
  theme,
  onToggleTheme,
  onOpenSocialNotice,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PORTFOLIO_PROFILE.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedText(PORTFOLIO_PROFILE.typingRoles[0]);
      return;
    }

    const currentFull = PORTFOLIO_PROFILE.typingRoles[roleIndex];
    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && typedText === currentFull) {
      delay = 1800;
    } else if (isDeleting && typedText === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentFull) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PORTFOLIO_PROFILE.typingRoles.length);
      } else if (isDeleting) {
        setTypedText(currentFull.slice(0, typedText.length - 1));
      } else {
        setTypedText(currentFull.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#070D1F]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20 lg:pt-8">
        {/* Hero Utility Strip with Theme Toggle */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span>B.E. Computer Science &amp; Engineering</span>
            <span aria-hidden="true">·</span>
            <span>St. Joseph&apos;s Institute of Technology, Chennai</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-violet-400 hover:text-violet-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-slate-700 dark:bg-[#101B38] dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-violet-300"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Asymmetric 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
                {PORTFOLIO_PROFILE.role}
              </p>

              <h1
                className="mt-3 font-display font-bold tracking-tight text-slate-900 dark:text-white"
                style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.75rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              {/* Animated Typing Role Line */}
              <div className="mt-4 flex min-h-[2rem] items-center text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-200">
                <span>{typedText}</span>
                <span
                  aria-hidden="true"
                  className="typing-cursor ml-1 inline-block h-5 w-0.5 bg-violet-600 dark:bg-violet-400"
                />
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PORTFOLIO_PROFILE.intro}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-violet-500 hover:text-violet-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-slate-700 dark:bg-[#101B38] dark:text-slate-100 dark:hover:border-violet-400 dark:hover:text-violet-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => onOpenSocialNotice('linkedin')}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <Linkedin className="h-4 w-4 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                <span>LinkedIn · {PORTFOLIO_PROFILE.linkedInName}</span>
              </button>

              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                /
              </span>

              <button
                type="button"
                onClick={() => onOpenSocialNotice('github')}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 dark:text-slate-300 dark:hover:text-violet-300"
              >
                <Github className="h-4 w-4 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                <span>GitHub</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#101B38]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.heroImage}
                  alt="Professional studio portrait of Lediya A., Computer Science Engineering student"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] p-8 text-center text-white">
                  <User className="mb-3 h-12 w-12 text-violet-300" aria-hidden="true" />
                  <p className="font-display text-xl font-bold">{PORTFOLIO_PROFILE.name}</p>
                  <p className="mt-1 text-sm text-slate-300">B.E. Computer Science &amp; Engineering</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Academic & Experience Summary Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4 dark:border-slate-800/80">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0D1733]">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              8.9 / 10
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Current B.E. CGPA
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0D1733]">
            <p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              2nd Year
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              B.E. Computer Science
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0D1733]">
            <p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              CBMTECH
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Web Development Intern
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#0D1733]">
            <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
              8
            </p>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
              Completed Certifications
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
