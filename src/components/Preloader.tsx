import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Cpu } from 'lucide-react';
import { profile } from '@/data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

const statusMessages = [
  'Initializing Portfolio System...',
  'Loading AI & Machine Learning Core...',
  'Rendering Visual Components...',
  'Optimizing Interactive Experience...',
  'Welcome!',
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // 1.8 seconds total duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculatedProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(calculatedProgress);

      if (calculatedProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setExit(true);
          setTimeout(onComplete, 500);
        }, 200);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusMessages.length);
    }, 380);

    return () => clearInterval(messageInterval);
  }, []);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden"
        >
          {/* Glowing background flow lights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-blue-600/25 via-violet-600/25 to-cyan-500/25 rounded-full blur-[140px] animate-pulse" />

          {/* Animated concentric rings */}
          <div className="relative flex items-center justify-center mb-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="w-36 h-36 rounded-full border border-dashed border-blue-500/40"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute w-48 h-48 rounded-full border border-violet-500/30"
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-24 h-24 bg-gradient-to-r from-blue-500/30 to-violet-500/30 rounded-full blur-md"
            />

            {/* Central Icon */}
            <div className="absolute flex flex-col items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="p-4 bg-slate-900/90 border border-white/15 rounded-2xl shadow-2xl backdrop-blur-md"
              >
                <Cpu className="w-8 h-8 text-blue-400 animate-pulse" />
              </motion.div>
            </div>
          </div>

          {/* Title / Name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 px-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-3 text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> AI / ML Engineer Portfolio
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight bg-gradient-to-r from-blue-400 via-violet-300 to-blue-500 bg-clip-text text-transparent">
              {profile.name}
            </h1>
          </motion.div>

          {/* Progress Bar Container */}
          <div className="w-64 sm:w-80 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                {statusMessages[statusIndex]}
              </span>
              <span className="text-blue-400 font-bold">{progress}%</span>
            </div>

            {/* Track & Bar */}
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/10 p-0.5 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.7)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
