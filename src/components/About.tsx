import { motion } from 'framer-motion';
import { GraduationCap, Languages, Heart, Target } from 'lucide-react';
import { about } from '@/data/portfolio';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from '@/lib/animations';

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <span className="text-sm font-medium text-blue-400 tracking-widest uppercase">
              01 — About
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mt-2">
              About Me
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Bio card */}
            <motion.div
              variants={slideInLeft}
              className="md:col-span-2 p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/30 transition-colors duration-300"
            >
              <p className="text-slate-300 text-lg leading-relaxed">{about.bio}</p>
            </motion.div>

            {/* Education */}
            <motion.div
              variants={slideInLeft}
              className="p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold font-heading text-lg">Education</h3>
              </div>
              <p className="text-slate-200 font-medium">{about.degree}</p>
              <p className="text-slate-400 text-sm mt-1">{about.institution}</p>
              <p className="text-blue-400 text-sm mt-3 font-medium">{about.score}</p>
            </motion.div>

            {/* Core Focus */}
            <motion.div
              variants={slideInRight}
              className="p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-violet-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold font-heading text-lg">Core Focus</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {about.coreFocus.map((focus) => (
                  <span
                    key={focus}
                    className="px-3 py-1.5 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-lg"
                  >
                    {focus}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              variants={slideInLeft}
              className="p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                  <Languages className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold font-heading text-lg">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {about.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-lg"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div
              variants={slideInRight}
              className="p-8 bg-slate-900/50 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-violet-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-violet-500/10 rounded-xl text-violet-400 group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-white font-bold font-heading text-lg">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-lg"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
