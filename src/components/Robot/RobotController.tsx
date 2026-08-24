import { useState, useEffect, useRef, memo, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useVelocity, useSpring } from 'framer-motion';
import { DeveloperRobot } from './DeveloperRobot';
import { RobotAction } from './types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const RobotController = memo(function RobotController() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSectionKey, setActiveSectionKey] = useState('hero');
  const [activity, setActivity] = useState<RobotAction>('CODING');
  const [isVisible, setIsVisible] = useState(true);
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up' | 'none'>('none');
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(0);

  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  const { scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollYProgress);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 24, stiffness: 70 });

  // Dismiss and Restore handlers
  const handleDismiss = useCallback(() => {
    setIsVisible(false);
  }, []);

  const handleRestore = useCallback(() => {
    setIsVisible(true);
  }, []);

  // Global double-click listener to restore robot anywhere on the screen
  useEffect(() => {
    const handleWindowDoubleClick = () => {
      setIsVisible(true);
    };

    window.addEventListener('dblclick', handleWindowDoubleClick);
    return () => window.removeEventListener('dblclick', handleWindowDoubleClick);
  }, []);

  // Track scroll speed, direction, and section
  useEffect(() => {
    const unsubVelocity = smoothVelocity.on('change', (latest) => {
      const absSpeed = Math.abs(latest);
      setScrollSpeed(absSpeed);

      if (absSpeed > 0.001) {
        setIsScrolling(true);
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          setIsScrolling(false);
          setScrollDirection('none');
        }, 220);
      }
    });

    const handleScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollY.current) > 3) {
        setScrollDirection(currentY > lastScrollY.current ? 'down' : 'up');
        lastScrollY.current = currentY;
      }

      // Check section in view
      const sections = ['hero', 'about', 'skills', 'backend', 'database', 'projects', 'contact'];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
            setActiveSectionKey(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      unsubVelocity();
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, [smoothVelocity]);

  // Map scroll section to robot activity
  useEffect(() => {
    switch (activeSectionKey) {
      case 'hero':
        setActivity('CODING');
        break;
      case 'about':
        setActivity('SCANNING');
        break;
      case 'skills':
        setActivity('SKILLS_ORBS');
        break;
      case 'backend':
      case 'database':
        setActivity('DATABASE_LINK');
        break;
      case 'projects':
        setActivity('GLIDE_DOWN');
        break;
      case 'contact':
        setActivity('VICTORY');
        break;
      default:
        setActivity('HOVER_IDLE');
    }
  }, [activeSectionKey]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <>
      {/* --- FLOATING HOVER COMPANION (Anchored safely on the right margin) --- */}
      <div
        className="fixed top-1/2 -translate-y-1/2 right-4 lg:right-10 xl:right-16 z-30 pointer-events-none select-none hidden md:block"
        aria-label="Developer hover companion"
      >
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="pointer-events-auto cursor-pointer"
            >
              <DeveloperRobot
                action={activity}
                sectionKey={activeSectionKey}
                isScrolling={isScrolling}
                scrollDirection={scrollDirection}
                velocity={scrollSpeed}
                onDismiss={handleDismiss}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- MINIMAL FLOATING RESTORE BEACON (When dismissed) --- */}
      <AnimatePresence>
        {!isVisible && (
          <motion.button
            onClick={handleRestore}
            initial={{ opacity: 0, y: 15, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-30 pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/85 border border-border/60 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/50 shadow-xl backdrop-blur-md transition-all focus:outline-none"
            title="Double-click anywhere or click here to restore companion"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Summon Bot (Double-Click)</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
});
