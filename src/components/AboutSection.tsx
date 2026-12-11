import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, School, MapPin, Award } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#0B132B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-300">About Me</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Academic background and engineering focus
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Square Profile Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-square h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111C3B]">
              {!imgError ? (
                <img
                  src={PORTFOLIO_PROFILE.aboutImage}
                  alt="Lediya A. studying with a laptop in a university library"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#2E1065] p-6 text-center text-white">
                  <GraduationCap className="mb-3 h-10 w-10 text-violet-300" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">{PORTFOLIO_PROFILE.name}</p>
                  <p className="mt-1 text-sm text-slate-300">{PORTFOLIO_PROFILE.college}</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Biographical Narrative + Education Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                I am a second-year B.E. Computer Science and Engineering student at{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {PORTFOLIO_PROFILE.college}
                </span>
                , maintaining a{' '}
                <span className="font-mono font-semibold tabular-nums text-violet-700 dark:text-violet-300">
                  {PORTFOLIO_PROFILE.cgpa}
                </span>{' '}
                CGPA while actively developing practical web and networking skills.
              </p>
              <p>
                My technical interests span building responsive websites with HTML, CSS, Bootstrap,
                and JavaScript, strengthening core programming logic in C, C++, Python, and Java,
                and simulating enterprise network topologies using Cisco Packet Tracer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* College Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101B38]">
                <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Undergraduate Degree</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {PORTFOLIO_PROFILE.college}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {PORTFOLIO_PROFILE.degree}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                  <Award className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                  <span className="font-mono tabular-nums">CGPA: {PORTFOLIO_PROFILE.cgpa}</span>
                </div>
              </div>

              {/* School Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101B38]">
                <div className="flex items-center gap-2 text-xs font-medium text-violet-700 dark:text-violet-300">
                  <School className="h-4 w-4" aria-hidden="true" />
                  <span>Higher Secondary Education</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {PORTFOLIO_PROFILE.school}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Completed schooling with a strong foundation in mathematics and computing.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                  <span>Thoothukudi, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
