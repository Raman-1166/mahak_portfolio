import { useScroll, useSpring } from 'framer-motion';

/**
 * Returns a spring-smoothed scroll progress value (0–1) tied to the page scroll.
 * Used for the top progress bar.
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  return { scrollYProgress, scaleX };
}
