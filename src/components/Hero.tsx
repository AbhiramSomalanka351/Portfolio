import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Phone, Linkedin, Github, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import portraitImage from '@/assets/AI_GEN_3.png';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const [cursorDistance, setCursorDistance] = useState(500);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -50]), {
    stiffness: 80,
    damping: 20,
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (imageContainerRef.current) {
        const rect = imageContainerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          (e.clientX - centerX) ** 2 + (e.clientY - centerY) ** 2
        );
        setCursorDistance(Math.max(0, Math.min(distance, 300)));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b22_1px,transparent_1px),linear-gradient(to_bottom,#1e293b22_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: '1s' }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-12 lg:gap-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            {profile.role}
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-6xl md:text-7xl font-bold font-heading tracking-tight text-white leading-[1.1] mb-6 whitespace-nowrap"
          >
            Hi, I'm <motion.span 
              className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-500 bg-clip-text text-transparent cursor-pointer transition-all duration-300 hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]"
              whileHover={{ scale: 1.05 }}
            >
              {profile.name}
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-4 font-medium"
          >
            {profile.specialization}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="text-base text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4 mb-12"
          >
            <button
              onClick={() => scrollTo('#projects')}
              className="group inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-500 ease-out hover:scale-110 active:scale-95"
            >
              Explore Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white border border-white/20 rounded-xl hover:bg-white/5 hover:border-white/30 transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center lg:justify-start gap-6"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-400 ease-out hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-400 ease-out hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="p-3 text-slate-400 hover:text-violet-400 hover:bg-violet-500/10 rounded-xl transition-all duration-400 ease-out hover:scale-110"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="p-3 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all duration-400 ease-out hover:scale-110"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Pure Borderless Integrated Portrait Container */}
        <motion.div
          ref={imageContainerRef}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-first lg:order-last justify-self-center w-full max-w-[480px] flex items-center justify-center py-4"
        >
          {/* Cursor-responsive highlight glow */}
          <motion.div
            animate={{
              opacity: 1 - cursorDistance / 300,
              scale: 1 + (300 - cursorDistance) / 1500,
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-400/40 via-cyan-400/30 to-blue-500/20 blur-[80px] pointer-events-none"
          />

          {/* Soft ambient backlight glow */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/35 via-violet-500/30 to-cyan-400/25 blur-[90px]"
          />

          {/* Smooth Floating Transparent Subject */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
            className="relative z-10 w-full flex items-center justify-center pointer-events-none"
          >
            <img
              src={portraitImage}
              alt="Portrait of Abhiram Somalanka"
              className="w-full max-h-[580px] object-contain object-top filter drop-shadow-[0_25px_50px_rgba(59,130,246,0.35)]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-blue-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
