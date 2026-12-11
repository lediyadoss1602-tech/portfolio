import { motion } from 'motion/react';
import { STRENGTHS } from '../data/portfolioData';

export default function StrengthsSection() {
  return (
    <section
      id="strengths"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#070D1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-300">Strengths</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Core personal and collaborative qualities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STRENGTHS.map((strength, index) => (
            <motion.div
              key={strength.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-transform duration-150 hover:-translate-y-0.5 dark:border-slate-800 dark:bg-[#0D1733]"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-violet-700 dark:text-violet-300">
                0{index + 1}.
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {strength.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {strength.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
