import { motion } from 'framer-motion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Fixed 2px progress bar at top of viewport, driven by page scroll.
 * Hidden when reduced-motion is preferred.
 */
export function ScrollProgress() {
  const { scaleX } = useScrollProgress();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, hsl(199 89% 52%) 0%, hsl(240 80% 65%) 100%)',
      }}
    />
  );
}
