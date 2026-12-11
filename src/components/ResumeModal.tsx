import { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import {
  CERTIFICATIONS,
  INTERNSHIP,
  PORTFOLIO_PROFILE,
  PROJECT_AIRPORT,
  SKILLS,
  STRENGTHS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function buildResumeText(): string {
  const programming = SKILLS.filter((s) => s.category === 'Programming')
    .map((s) => s.name)
    .join(', ');
  const web = SKILLS.filter((s) => s.category === 'Web Technologies')
    .map((s) => s.name)
    .join(', ');
  const networking = SKILLS.filter((s) => s.category === 'Networking')
    .map((s) => s.name)
    .join(', ');
  const tools = SKILLS.filter((s) => s.category === 'Tools')
    .map((s) => s.name)
    .join(', ');

  return [
    `${PORTFOLIO_PROFILE.name}`,
    `${PORTFOLIO_PROFILE.role}`,
    `Email: ${PORTFOLIO_PROFILE.email} | Location: ${PORTFOLIO_PROFILE.location} | LinkedIn: ${PORTFOLIO_PROFILE.linkedInName}`,
    '',
    'PROFILE',
    PORTFOLIO_PROFILE.intro,
    '',
    'EDUCATION',
    `- ${PORTFOLIO_PROFILE.degree} — ${PORTFOLIO_PROFILE.college} (CGPA: ${PORTFOLIO_PROFILE.cgpa})`,
    `- Higher Secondary Education — ${PORTFOLIO_PROFILE.school}`,
    '',
    'TECHNICAL SKILLS',
    `- Programming: ${programming}`,
    `- Web Technologies: ${web}`,
    `- Networking: ${networking}`,
    `- Tools: ${tools}`,
    '',
    'INTERNSHIP',
    `${INTERNSHIP.role} — ${INTERNSHIP.company}`,
    ...INTERNSHIP.highlights.map((h) => `  * ${h}`),
    '',
    'PROJECT',
    `${PROJECT_AIRPORT.title}`,
    `  ${PROJECT_AIRPORT.description}`,
    '',
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `- ${c.issuer}: ${c.title}`),
    '',
    'STRENGTHS',
    STRENGTHS.map((s) => s.title).join(', '),
  ].join('\n');
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const content = buildResumeText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Lediya_A_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8 print:max-h-none print:border-none print:shadow-none dark:border-slate-800 dark:bg-[#0D1733] dark:text-slate-100">
        {/* Action Header */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-bold">
              Resume Preview — {PORTFOLIO_PROFILE.name}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Print or save as PDF, or download a plain-text copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download (.txt)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Verified Resume Sheet */}
        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
            <h4 className="font-display text-2xl font-bold tracking-tight">
              {PORTFOLIO_PROFILE.name}
            </h4>
            <p className="mt-1 font-medium text-violet-700 dark:text-violet-300">
              {PORTFOLIO_PROFILE.role}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.location} · LinkedIn:{' '}
              {PORTFOLIO_PROFILE.linkedInName}
            </p>
          </div>

          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Education
            </h5>
            <div className="mt-2 space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="font-semibold">
                  {PORTFOLIO_PROFILE.college} — {PORTFOLIO_PROFILE.degree}
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums">
                  CGPA: {PORTFOLIO_PROFILE.cgpa}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300">{PORTFOLIO_PROFILE.school}</p>
            </div>
          </div>

          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Technical Skills
            </h5>
            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <p>
                <span className="font-semibold">Programming:</span> C, C++, Python, Java (Learning)
              </p>
              <p>
                <span className="font-semibold">Web:</span> HTML, CSS, Bootstrap, JavaScript
              </p>
              <p>
                <span className="font-semibold">Networking:</span> Computer Networking, Cisco Packet Tracer
              </p>
              <p>
                <span className="font-semibold">Tools:</span> VS Code, NetBeans
              </p>
            </div>
          </div>

          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Internship
            </h5>
            <p className="mt-2 font-semibold">
              {INTERNSHIP.role} — {INTERNSHIP.company}
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
              {INTERNSHIP.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Project
            </h5>
            <p className="mt-2 font-semibold">{PROJECT_AIRPORT.title}</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{PROJECT_AIRPORT.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Certifications
              </h5>
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {c.issuer}:
                    </span>{' '}
                    {c.title}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Strengths
              </h5>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {STRENGTHS.map((s) => s.title).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
