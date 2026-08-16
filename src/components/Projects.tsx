import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Code2, CheckCircle2, Layers } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              03 — Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              Featured Projects
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <motion.button
                key={project.id}
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => setSelected(project)}
                className="group text-left p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/40 transition-all duration-300 relative overflow-hidden"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-violet-500/0 group-hover:from-blue-500/5 group-hover:to-violet-500/10 transition-all duration-500" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full font-mono">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-white mb-4 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.overview}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs text-slate-300 bg-white/5 border border-white/10 rounded-md font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
                    <Layers className="w-4 h-4" />
                    View Details
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.7 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 bg-slate-900 border border-white/10 rounded-3xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full">
                {selected.category}
              </span>

              <h3 className="text-2xl font-bold text-white mt-5 mb-4">
                {selected.title}
              </h3>

              <p className="text-slate-300 leading-relaxed mb-6">
                {selected.details}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4" />
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-lg font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {selected.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-slate-300 text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
