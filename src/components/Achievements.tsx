import { motion } from 'framer-motion';
import { Trophy, Award, Globe } from 'lucide-react';
import { achievements } from '@/data/portfolio';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';

const icons = [Trophy, Globe, Award];
const accents = [
  { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', glow: 'hover:shadow-amber-500/20' },
  { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', glow: 'hover:shadow-blue-500/20' },
  { text: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20', glow: 'hover:shadow-violet-500/20' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              05 — Achievements
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              Achievements & Certifications
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = icons[index];
              const accent = accents[index];
              return (
                <motion.div
                  key={achievement.title}
                  variants={scaleIn}
                  whileHover={{ y: -6 }}
                  className={`group p-6 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-white/20 transition-all duration-300 hover:shadow-xl ${accent.glow}`}
                >
                  <div className={`p-3 ${accent.bg} ${accent.border} border rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${accent.text}`} />
                  </div>

                  <div className={`text-3xl font-bold font-heading ${accent.text} mb-2`}>
                    {achievement.metric}
                  </div>

                  <h3 className="text-white font-bold font-heading mb-1">
                    {achievement.title}
                  </h3>
                  <p className="text-xs text-slate-400 mb-3">{achievement.org}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
