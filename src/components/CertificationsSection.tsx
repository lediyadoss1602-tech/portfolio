import { useState } from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

type IssuerFilter = 'All' | CertificationItem['issuer'];

const ISSUERS: IssuerFilter[] = ['All', 'Infosys', 'Cisco', 'FutureSkills Prime'];

export default function CertificationsSection() {
  const [selectedIssuer, setSelectedIssuer] = useState<IssuerFilter>('All');

  const filteredCerts =
    selectedIssuer === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.issuer === selectedIssuer);

  return (
    <section
      id="certifications"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B132B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Certifications
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Verified learning credentials
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter certifications by issuer"
            className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#101B38]"
          >
            {ISSUERS.map((issuer) => {
              const isSelected = selectedIssuer === issuer;
              return (
                <button
                  key={issuer}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIssuer(issuer)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                    isSelected
                      ? 'bg-[#0F172A] text-white dark:bg-violet-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {issuer}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCerts.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-[#101B38]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-violet-700 dark:text-violet-300">
                    {cert.issuer}
                  </span>
                  <Award className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                </div>

                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {cert.focus}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
