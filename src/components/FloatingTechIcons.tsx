import { motion } from 'framer-motion';
import {
  Cpu,
  Code2,
  Database,
  Binary,
  Network,
  Layers,
  GitBranch,
  Braces,
  Bot,
  Workflow,
} from 'lucide-react';

interface FloatingIconItem {
  icon: typeof Cpu;
  top: string;
  left?: string;
  right?: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
  label: string;
}

const iconsList: FloatingIconItem[] = [
  {
    icon: Cpu,
    top: '12%',
    left: '5%',
    size: 28,
    color: 'text-blue-400',
    duration: 14,
    delay: 0,
    label: 'AI Processor',
  },
  {
    icon: Bot,
    top: '25%',
    right: '6%',
    size: 32,
    color: 'text-violet-400',
    duration: 18,
    delay: 1,
    label: 'Neural Bot',
  },
  {
    icon: Code2,
    top: '38%',
    left: '4%',
    size: 30,
    color: 'text-cyan-400',
    duration: 16,
    delay: 2,
    label: 'Algorithm',
  },
  {
    icon: Database,
    top: '50%',
    right: '5%',
    size: 26,
    color: 'text-blue-400',
    duration: 15,
    delay: 0.5,
    label: 'Data Warehouse',
  },
  {
    icon: Network,
    top: '63%',
    left: '6%',
    size: 30,
    color: 'text-purple-400',
    duration: 20,
    delay: 3,
    label: 'Neural Network',
  },
  {
    icon: Binary,
    top: '75%',
    right: '4%',
    size: 28,
    color: 'text-teal-400',
    duration: 17,
    delay: 1.5,
    label: 'Binary Logic',
  },
  {
    icon: Workflow,
    top: '86%',
    left: '5%',
    size: 28,
    color: 'text-blue-400',
    duration: 19,
    delay: 2.5,
    label: 'ML Pipeline',
  },
  {
    icon: Braces,
    top: '18%',
    right: '12%',
    size: 24,
    color: 'text-violet-400',
    duration: 13,
    delay: 3.5,
    label: 'Syntax',
  },
  {
    icon: Layers,
    top: '44%',
    left: '10%',
    size: 26,
    color: 'text-cyan-400',
    duration: 21,
    delay: 1.2,
    label: 'Deep Learning',
  },
  {
    icon: GitBranch,
    top: '92%',
    right: '8%',
    size: 26,
    color: 'text-purple-400',
    duration: 15,
    delay: 4,
    label: 'Git Control',
  },
];

export default function FloatingTechIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {iconsList.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
            }}
            animate={{
              y: [0, -30, 0, 20, 0],
              x: [0, 15, -15, 0],
              rotate: [0, 12, -12, 0],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: item.delay,
            }}
            className="absolute hidden md:flex items-center gap-2 p-3 bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-[2px] shadow-lg shadow-black/20"
          >
            <Icon className={`w-6 h-6 ${item.color}`} style={{ width: item.size, height: item.size }} />
            <span className="text-[10px] font-mono text-slate-400 opacity-60 tracking-wider hidden lg:inline">
              {item.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
