import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Globe, Network, Wrench } from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/portfolioData';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Web Technologies',
  'Networking',
  'Tools',
];

function getCategoryIcon(category: SkillCategory) {
  switch (category) {
    case 'Programming':
      return Code2;
    case 'Web Technologies':
      return Globe;
    case 'Networking':
      return Network;
    case 'Tools':
      return Wrench;
  }
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [activeSkillId, setActiveSkillId] = useState<string>(SKILLS[0].id);

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  const activeSkill: SkillItem =
    visibleSkills.find((s) => s.id === activeSkillId) ?? visibleSkills[0];

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#070D1F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Technical Skills
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Programming, web development, and networking tools
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#0E1730]"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCategory(category);
                    const nextList =
                      category === 'All'
                        ? SKILLS
                        : SKILLS.filter((item) => item.category === category);
                    if (nextList.length > 0) {
                      setActiveSkillId(nextList[0].id);
                    }
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                    isSelected
                      ? 'bg-[#0F172A] text-white dark:bg-violet-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => {
            const Icon = getCategoryIcon(skill.category);
            const isActive = activeSkill?.id === skill.id;
            return (
              <motion.button
                key={skill.id}
                type="button"
                onClick={() => setActiveSkillId(skill.id)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${
                  isActive
                    ? 'border-violet-600 bg-violet-50/60 dark:border-violet-400 dark:bg-[#142044]'
                    : 'border-slate-200 bg-slate-50/70 hover:-translate-y-0.5 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1733] dark:hover:border-slate-700'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {skill.category}
                    </span>
                    <Icon
                      className={`h-4 w-4 ${
                        isActive
                          ? 'text-violet-700 dark:text-violet-300'
                          : 'text-slate-400 group-hover:text-violet-600 dark:text-slate-500 dark:group-hover:text-violet-300'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {skill.summary}
                  </p>
                </div>

                {/* Compositor-friendly Progress Indicator */}
                <div className="mt-5 w-full">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-600 dark:text-slate-300">{skill.stage}</span>
                    <span className="font-mono tabular-nums text-violet-700 dark:text-violet-300">
                      {skill.levelPercent}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full origin-left rounded-full bg-violet-600 transition-transform duration-300 dark:bg-violet-400"
                      style={{ transform: `scaleX(${skill.levelPercent / 100})` }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Skill Detail Callout */}
        {activeSkill && (
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0D1733]">
            <div>
              <span className="text-xs font-medium text-violet-700 dark:text-violet-300">
                Selected Skill · {activeSkill.category}
              </span>
              <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">
                {activeSkill.name} — {activeSkill.summary}
              </p>
            </div>
            <span className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 dark:text-slate-300">
              {activeSkill.stage}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
