import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springX = useSpring(cursorX, { stiffness: 300, damping: 30, mass: 0.2 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 30, mass: 0.2 });

  const trailX = useSpring(cursorX, { stiffness: 100, damping: 20, mass: 0.5 });
  const trailY = useSpring(cursorY, { stiffness: 100, damping: 20, mass: 0.5 });

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const move = (e: MouseEvent) => {
      setHidden(false);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, input, textarea, [role="button"], [data-cursor="hover"]'
      );
      setHovering(!!interactive);
    };

    const leave = () => setHidden(true);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', checkHover);
    document.documentElement.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', checkHover);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY]);

  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none"
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s ease-out' }}
    >
      {/* Outer glow trail */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            scale: hovering ? 1.5 : 1,
            opacity: hovering ? 0.6 : 0.3,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-12 h-12 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(139,92,246,0.1) 100%)',
            filter: 'blur(8px)',
          }}
        />
      </motion.div>

      {/* Main cursor circle with gradient */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        {/* Glowing outer ring */}
        <motion.div
          animate={{
            scale: hovering ? 1.3 : 1,
            opacity: hovering ? 0.8 : 0.5,
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="absolute inset-0 w-8 h-8 rounded-full -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
          style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.6) 0%, rgba(139,92,246,0.4) 100%)',
            boxShadow: hovering
              ? '0 0 20px rgba(59,130,246,0.8), 0 0 40px rgba(139,92,246,0.5)'
              : '0 0 15px rgba(59,130,246,0.5)',
          }}
        />

        {/* Center dot */}
        <motion.div
          animate={{
            scale: hovering ? 0.8 : 1,
            background: hovering
              ? 'radial-gradient(circle, rgba(139,92,246,1) 0%, rgba(59,130,246,0.9) 100%)'
              : 'radial-gradient(circle, rgba(59,130,246,1) 0%, rgba(99,102,241,0.9) 100%)',
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-3 h-3 rounded-full absolute -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2"
          style={{
            boxShadow: '0 0 8px rgba(59,130,246,0.8)',
          }}
        />
      </motion.div>

      {/* Accent lines (appears on hover) */}
      {hovering && (
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Top-right line */}
          <motion.div
            className="absolute w-4 h-0.5 origin-left"
            style={{
              top: '-8px',
              right: '-4px',
              background: 'linear-gradient(to right, rgba(139,92,246,0.6), transparent)',
              transform: 'rotate(-45deg)',
            }}
            animate={{
              scaleX: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Bottom-left line */}
          <motion.div
            className="absolute w-4 h-0.5 origin-right"
            style={{
              bottom: '-8px',
              left: '-4px',
              background: 'linear-gradient(to right, transparent, rgba(59,130,246,0.6))',
              transform: 'rotate(-45deg)',
            }}
            animate={{
              scaleX: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
