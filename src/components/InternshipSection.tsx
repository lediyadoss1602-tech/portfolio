import { motion } from 'motion/react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolioData';

export default function InternshipSection() {
  return (
    <section
      id="internship"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B132B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-300">Internship</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Hands-on industry experience in frontend fundamentals
          </h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#101B38]"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Industry Internship</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {INTERNSHIP.role}
              </h3>

              <p className="mt-1.5 text-base font-medium text-slate-700 dark:text-slate-200">
                {INTERNSHIP.company}
              </p>

              <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                Focus Areas: HTML · Bootstrap · Responsive Webpage Design · Frontend Basics
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 dark:border-slate-800">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                Key Responsibilities &amp; Learnings
              </h4>

              <ul className="mt-4 space-y-4">
                {INTERNSHIP.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300"
                      aria-hidden="true"
                    />
                    <span className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
