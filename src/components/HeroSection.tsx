import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { TextReveal } from '@/components/motion/TextReveal';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { Terminal } from '@/components/Terminal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1];

const TERMINAL_LINES = [
  '$ whoami',
  'Mahak Urjane — Java Backend Developer',

  '$ cat status.txt',
  'Open to opportunities · Building real-world backend systems',

  '$ ls skills/',
  'Java  Spring-Boot  REST-APIs  JDBC  MySQL  OOP',

  '$ ./build.sh',
  'Designing · Developing · Debugging · Improving',
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASING },
});

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Ambient glow — barely visible */}
      {!prefersReduced && (
        <>
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.22, 0.12] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-32 left-[15%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.16, 0.08] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
            className="absolute bottom-0 right-[10%] w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-[140px] pointer-events-none"
          />
        </>
      )}

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Left — Text */}
          <div className="space-y-8">
            {/* Status badge */}
            <motion.div {...(prefersReduced ? {} : fadeUp(0.3))}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-green-500/25 bg-green-500/8 backdrop-blur-sm">
                <motion.span
                  animate={prefersReduced ? {} : { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-green-500 rounded-full shrink-0"
                />
                <span className="text-sm text-green-400 font-mono">
                  Open to opportunities
                </span>
              </div>
            </motion.div>

            {/* Greeting + name */}
            <div className="space-y-3">
              <motion.p
                {...(prefersReduced ? {} : fadeUp(0.4))}
                className="text-muted-foreground font-mono text-sm tracking-widest uppercase"
              >
                Hello, I'm
              </motion.p>

              <TextReveal
                text="Mahak Urjane"
                as="h1"
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-foreground leading-[1.05] tracking-tight"
                delay={0.5}
                staggerDelay={0.05}
              />

              <motion.div {...(prefersReduced ? {} : fadeUp(0.9))}>
                <p className="text-xl sm:text-2xl text-muted-foreground font-medium">
                  Java Developer{' '}
                  <span className="text-primary">·</span>{' '}
                  Full-Stack Enthusiast
                </p>
              </motion.div>
            </div>

            {/* Value prop */}
            <motion.p
              {...(prefersReduced ? {} : fadeUp(1.0))}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg"
            >
              Building robust, scalable applications with clean Java code and modern
              React frontends — focused on solving real problems, not just writing features.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...(prefersReduced ? {} : fadeUp(1.1))}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <motion.a
                  href="#projects"
                  whileHover={prefersReduced ? {} : { scale: 1.03, y: -2 }}
                  whileTap={prefersReduced ? {} : { scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-colors duration-200"
                >
                  <Sparkles className="w-4 h-4" />
                  View Projects
                </motion.a>
              </MagneticButton>

              <MagneticButton>
                <motion.a
                  href="/mahak.pdf"
                  download
                  whileHover={prefersReduced ? {} : { scale: 1.03, y: -2 }}
                  whileTap={prefersReduced ? {} : { scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-border/60 text-foreground font-semibold hover:bg-muted/30 hover:border-border transition-all duration-200"
                >
                  Resume ↗
                </motion.a>
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              {...(prefersReduced ? {} : fadeUp(1.2))}
              className="flex items-center gap-3"
            >
              {[
                { icon: Github, href: 'https://github.com/mahakurjane246', label: 'GitHub' },
                {
                  icon: Linkedin,
                  href: 'https://www.linkedin.com/in/mahak-urjane-404125361/',
                  label: 'LinkedIn',
                },
                { icon: Mail, href: 'mailto:mahakurjane246@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? {} : { scale: 1.12, y: -2 }}
                  whileTap={prefersReduced ? {} : { scale: 0.95 }}
                  className="w-10 h-10 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon className="w-4.5 h-4.5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Terminal */}
          <motion.div
            {...(prefersReduced ? {} : {
              initial: { opacity: 0, x: 30 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8, delay: 1.0, ease: EASING },
            })}
            className="hidden lg:block"
          >
            <Terminal
              lines={TERMINAL_LINES}
              typingSpeed={40}
              className="shadow-2xl shadow-black/40"
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={prefersReduced ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-300"
            aria-label="Scroll to About section"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
