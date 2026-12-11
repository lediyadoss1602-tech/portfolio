import { useEffect, useState } from 'react';
import { X, Network, Github, Linkedin, Copy, Check, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECT_AIRPORT } from '../data/portfolioData';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [selectedZoneId, setSelectedZoneId] = useState(PROJECT_AIRPORT.zones[0].id);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeZone =
    PROJECT_AIRPORT.zones.find((z) => z.id === selectedZoneId) ?? PROJECT_AIRPORT.zones[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8 dark:border-slate-800 dark:bg-[#0D1733]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-violet-700 dark:text-violet-300">
              {PROJECT_AIRPORT.subtitle}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {PROJECT_AIRPORT.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <img
            src={PROJECT_AIRPORT.image}
            alt="Airport Networking Cisco Packet Tracer topology visualization"
            referrerPolicy="no-referrer"
            className="aspect-video w-full object-cover"
          />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {PROJECT_AIRPORT.description}
        </p>

        {/* Interactive Zone Explorer */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Explore Simulated Airport Network Zones
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {PROJECT_AIRPORT.zones.map((zone) => {
              const active = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-violet-600 bg-[#0F172A] text-white dark:border-violet-400 dark:bg-violet-600'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-400 dark:border-slate-700 dark:bg-[#101B38] dark:text-slate-200'
                  }`}
                >
                  {zone.zone}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#101B38]">
            <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
              <Network className="h-4 w-4" aria-hidden="true" />
              <span>{activeZone.subnet}</span>
            </div>
            <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
              {activeZone.zone}
            </h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{activeZone.purpose}</p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Components: {activeZone.devices}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NoticeModalProps {
  noticeType: 'github-project' | 'github' | 'linkedin' | null;
  onClose: () => void;
}

export function SocialNoticeModal({ noticeType, onClose }: NoticeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!noticeType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [noticeType, onClose]);

  if (!noticeType) return null;

  const isLinkedIn = noticeType === 'linkedin';
  const isProjectRepo = noticeType === 'github-project';

  const copyValue = isLinkedIn
    ? PORTFOLIO_PROFILE.linkedInName
    : isProjectRepo
    ? `${PROJECT_AIRPORT.title} — ${PROJECT_AIRPORT.description}`
    : PORTFOLIO_PROFILE.email;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1733]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {isLinkedIn ? (
              <Linkedin className="h-5 w-5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
            ) : (
              <Github className="h-5 w-5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
            )}
            <h3
              id="notice-modal-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              {isLinkedIn
                ? 'LinkedIn Profile'
                : isProjectRepo
                ? 'Project GitHub Repository'
                : 'GitHub Profile'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {isLinkedIn ? (
            <>
              <p>
                Connect with <span className="font-semibold text-slate-900 dark:text-white">{PORTFOLIO_PROFILE.linkedInName}</span> on LinkedIn for internship, hackathon, and academic updates.
              </p>
              <a
                href={`https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(
                  PORTFOLIO_PROFILE.linkedInName
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-violet-700 hover:underline dark:text-violet-300"
              >
                <span>Search &ldquo;{PORTFOLIO_PROFILE.linkedInName}&rdquo; on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </>
          ) : isProjectRepo ? (
            <p>
              No external GitHub repository URL has been linked for{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {PROJECT_AIRPORT.title}
              </span>{' '}
              yet. You can view the full network architecture breakdown using &ldquo;View Project&rdquo;
              or request the Cisco Packet Tracer (.pkt) simulation files via email.
            </p>
          ) : (
            <p>
              No public GitHub handle URL has been linked yet. Feel free to reach out directly at{' '}
              <span className="font-medium text-slate-900 dark:text-white">
                {PORTFOLIO_PROFILE.email}
              </span>{' '}
              for project files or code samples.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isLinkedIn ? 'Copy Name' : isProjectRepo ? 'Copy Summary' : 'Copy Email'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
