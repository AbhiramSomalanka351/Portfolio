import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  BarChart3,
  Palette,
  Zap,
} from 'lucide-react';

export default function TechStackBanner() {
  const techStack = [
    { name: 'Python', icon: Code2, color: 'from-blue-400 to-blue-600' },
    { name: 'JavaScript', icon: Zap, color: 'from-yellow-400 to-yellow-600' },
    { name: 'React', icon: Code2, color: 'from-cyan-400 to-blue-600' },
    { name: 'Java', icon: Cpu, color: 'from-red-400 to-orange-600' },
    { name: 'SQL', icon: Database, color: 'from-green-400 to-green-600' },
    { name: 'Machine Learning', icon: BarChart3, color: 'from-purple-400 to-pink-600' },
    { name: 'UI/UX Design', icon: Palette, color: 'from-pink-400 to-purple-600' },
  ];

  // Duplicate for seamless loop
  const items = [...techStack, ...techStack];

  return (
    <section className="relative w-full py-16 px-6 overflow-hidden bg-gradient-to-r from-slate-900/0 via-slate-900/50 to-slate-900/0">
      {/* Fade left edge */}
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-slate-950 to-transparent pointer-events-none z-10" />
      
      {/* Fade right edge */}
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />

      {/* Scrolling container */}
      <div className="relative z-0 max-w-7xl mx-auto">
        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: [0, -1440] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {items.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={`${tech.name}-${idx}`}
                whileHover={{ y: -10, scale: 1.08 }}
                className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 cursor-pointer group"
              >
                <div
                  className={`bg-gradient-to-br ${tech.color} p-2 rounded-lg group-hover:shadow-lg transition-all duration-300`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-white text-sm whitespace-nowrap group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300">
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
