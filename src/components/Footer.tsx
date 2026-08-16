import { motion } from 'framer-motion';
import { Heart, ArrowUp, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Footer({ onBackToTop }: { onBackToTop: () => void }) {
  return (
    <footer className="relative border-t border-white/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200 hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-200 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="p-3 text-slate-400 hover:text-violet-400 hover:bg-violet-500/10 rounded-xl transition-all duration-200 hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="p-3 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-200 hover:scale-110"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-slate-500 flex items-center gap-1.5">
            © {new Date().getFullYear()} {profile.name}.
            Powered by curiosity & caffeine ☕ Built in India.
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={onBackToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-50 p-3 text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-shadow"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
