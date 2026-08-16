import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '@/data/portfolio';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              04 — Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              Experience & Leadership
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/50 to-transparent" />

            <div className="space-y-8">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative pl-20"
                >
                  {/* Node */}
                  <div className="absolute left-0 top-1 w-12 h-12 flex items-center justify-center bg-slate-900 border-2 border-blue-500/30 rounded-xl group hover:border-blue-500/60 transition-colors duration-300">
                    <Briefcase className="w-5 h-5 text-blue-400" />
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-xl border-2 border-blue-500/0 group-hover:border-blue-500/20 group-hover:scale-125 transition-all duration-300" />
                  </div>

                  {/* Card */}
                  <div className="p-6 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 hover:translate-x-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold font-heading text-white">
                        {item.role}
                      </h3>
                      <span className="text-xs text-blue-400 font-mono px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-sm text-violet-300 mb-3">{item.org}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
