import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Github, Network } from 'lucide-react';
import { PROJECT_AIRPORT } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenProjectModal: () => void;
  onOpenGitHubNotice: () => void;
}

export default function ProjectsSection({
  onOpenProjectModal,
  onOpenGitHubNotice,
}: ProjectsSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#070D1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-300">Projects</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Applied systems and networking simulations
          </h2>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#0D1733]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Project Visual */}
            <div className="relative min-h-[260px] bg-slate-100 lg:col-span-6 dark:bg-[#101B38]">
              {!imgError ? (
                <img
                  src={PROJECT_AIRPORT.image}
                  alt="Isometric enterprise network architecture diagram for Airport Networking in Cisco Packet Tracer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] p-8 text-center text-white">
                  <Network className="mb-3 h-10 w-10 text-violet-300" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">{PROJECT_AIRPORT.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{PROJECT_AIRPORT.subtitle}</p>
                </div>
              )}
            </div>

            {/* Project Content */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-violet-700 dark:text-violet-300">
                  {PROJECT_AIRPORT.subtitle}
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {PROJECT_AIRPORT.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {PROJECT_AIRPORT.description}
                </p>

                <p className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {PROJECT_AIRPORT.tools.join(' · ')}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onOpenProjectModal}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Project</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenGitHubNotice}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-violet-500 hover:text-violet-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-slate-700 dark:bg-[#101B38] dark:text-slate-100 dark:hover:border-violet-400 dark:hover:text-violet-300"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </button>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
