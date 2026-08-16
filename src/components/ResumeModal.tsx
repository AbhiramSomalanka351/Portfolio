import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Mail, Phone, MapPin, Linkedin, Github, GraduationCap, Briefcase, Trophy, Code } from 'lucide-react';
import { profile, about, skills, experience, achievements, projects } from '@/data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.7 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-10 text-slate-200 shadow-2xl my-auto print:max-h-none print:overflow-visible print:bg-white print:text-slate-900 print:p-0 print:border-none print:shadow-none"
          >
            {/* Header Actions (hidden during print) */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 print:hidden">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full uppercase tracking-wider">
                  Curriculum Vitae
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl border border-white/10 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Content */}
            <div className="space-y-8">
              {/* Header */}
              <div className="border-b border-white/10 pb-6 print:border-slate-300">
                <h1 className="text-3xl sm:text-4xl font-bold text-white font-heading print:text-slate-900">
                  {profile.name}
                </h1>
                <p className="text-lg text-blue-400 font-medium mt-1 print:text-blue-700">
                  {profile.role} · {profile.specialization}
                </p>
                
                <div className="flex flex-wrap gap-4 text-sm text-slate-400 mt-4 print:text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-blue-400" /> {profile.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-blue-400" /> {profile.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-400" /> {profile.location}
                  </span>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-white transition-colors print:no-underline print:text-slate-600"
                  >
                    <Github className="w-4 h-4 text-blue-400" /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-blue-400 transition-colors print:no-underline print:text-slate-600"
                  >
                    <Linkedin className="w-4 h-4 text-blue-400" /> LinkedIn
                  </a>
                </div>
              </div>

              {/* Bio & Education Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-3 print:text-slate-900">
                    <GraduationCap className="w-5 h-5 text-blue-400" /> Education
                  </h2>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl print:bg-slate-50 print:border-slate-200">
                    <h3 className="font-semibold text-white print:text-slate-900">{about.degree}</h3>
                    <p className="text-sm text-slate-300 print:text-slate-700">{about.institution}</p>
                    <p className="text-sm font-medium text-blue-400 mt-2 print:text-blue-700">{about.score}</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-3 print:text-slate-900">
                    <Code className="w-5 h-5 text-blue-400" /> Languages & Core Focus
                  </h2>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl print:bg-slate-50 print:border-slate-200 space-y-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1 print:text-slate-600">Focus Areas</p>
                      <div className="flex flex-wrap gap-1.5">
                        {about.coreFocus.map(f => (
                          <span key={f} className="px-2.5 py-1 text-xs text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-md print:bg-blue-50 print:text-blue-800 print:border-blue-200">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1 print:text-slate-600">Spoken Languages</p>
                      <p className="text-sm text-slate-300 print:text-slate-700">{about.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-4 print:text-slate-900">
                  <Code className="w-5 h-5 text-blue-400" /> Technical & Creative Skills
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {skills.map(s => (
                    <div key={s.name} className="p-3 bg-white/5 border border-white/10 rounded-xl print:bg-slate-50 print:border-slate-200">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-medium text-white print:text-slate-900">{s.name}</span>
                        <span className="text-xs text-blue-400 font-mono print:text-blue-700">{s.level}%</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 print:text-slate-500">{s.category}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-4 print:text-slate-900">
                  <Briefcase className="w-5 h-5 text-blue-400" /> Key Projects
                </h2>
                <div className="space-y-4">
                  {projects.map(p => (
                    <div key={p.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl print:bg-slate-50 print:border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-white print:text-slate-900">{p.title}</h3>
                        <span className="text-xs text-blue-300 font-mono px-2 py-0.5 bg-blue-500/10 rounded print:bg-blue-50 print:text-blue-800">{p.category}</span>
                      </div>
                      <p className="text-sm text-slate-300 mb-2 print:text-slate-700">{p.overview}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.techStack.map(tech => (
                          <span key={tech} className="px-2 py-0.5 text-[11px] text-slate-400 bg-white/5 border border-white/10 rounded font-mono print:border-slate-300 print:text-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-4 print:text-slate-900">
                  <Briefcase className="w-5 h-5 text-blue-400" /> Leadership & Experience
                </h2>
                <div className="space-y-3">
                  {experience.map((exp, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl print:bg-slate-50 print:border-slate-200">
                      <div className="flex flex-wrap justify-between items-start gap-1">
                        <div>
                          <h3 className="font-semibold text-white print:text-slate-900">{exp.role}</h3>
                          <p className="text-xs text-violet-300 print:text-violet-700">{exp.org}</p>
                        </div>
                        <span className="text-xs text-blue-400 font-mono print:text-blue-700">{exp.period}</span>
                      </div>
                      <p className="text-sm text-slate-300 mt-2 print:text-slate-700">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h2 className="text-lg font-bold text-white font-heading flex items-center gap-2 mb-4 print:text-slate-900">
                  <Trophy className="w-5 h-5 text-blue-400" /> Achievements & Certifications
                </h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  {achievements.map((a, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl print:bg-slate-50 print:border-slate-200">
                      <span className="text-xs font-bold text-amber-400 print:text-amber-700">{a.metric}</span>
                      <h3 className="text-sm font-semibold text-white mt-1 print:text-slate-900">{a.title}</h3>
                      <p className="text-xs text-slate-400 print:text-slate-600">{a.org}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
