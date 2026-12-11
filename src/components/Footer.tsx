import { Github, Linkedin, Mail, Sun, Moon } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSocialNotice: (platform: 'linkedin' | 'github') => void;
}

export default function Footer({ theme, onToggleTheme, onOpenSocialNotice }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-[#070D1F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            © {year} {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
          <a
            href="#home"
            className="text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-slate-600 transition-colors hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenSocialNotice('linkedin')}
            aria-label="LinkedIn profile details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-300"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenSocialNotice('github')}
            aria-label="GitHub repository notice"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-300"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            aria-label="Email Lediya A."
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-violet-500 hover:text-violet-700 dark:border-slate-800 dark:text-slate-300 dark:hover:border-violet-400 dark:hover:text-violet-300"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
