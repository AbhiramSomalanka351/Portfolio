import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills, type SkillCategory } from '@/data/portfolio';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';

const categories: ('All' | SkillCategory)[] = [
  'All',
  'Programming & Web',
  'AI & Machine Learning',
  'Creative & Design',
];

const categoryColors: Record<SkillCategory, string> = {
  'Programming & Web': 'from-blue-500 to-cyan-500',
  'AI & Machine Learning': 'from-violet-500 to-purple-500',
  'Creative & Design': 'from-emerald-500 to-teal-500',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              02 — Skills
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              Technical & Creative Skills
            </h2>
          </motion.div>

          {/* Filter tabs */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 ${
                  activeCategory === cat
                    ? 'text-white bg-gradient-to-r from-blue-500 to-violet-500 shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 bg-white/5 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Skills grid */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -4 }}
                  className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-white/20 transition-colors duration-300 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-bold font-heading">{skill.name}</h3>
                    <span className="text-sm text-slate-400 font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-full bg-gradient-to-r ${categoryColors[skill.category]} rounded-full shadow-[0_0_8px_rgba(59,130,246,0.4)]`}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-3">{skill.category}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
