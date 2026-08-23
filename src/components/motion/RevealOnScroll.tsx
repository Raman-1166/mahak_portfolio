import { motion, type Variants } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1] as const;

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  /** When true, wraps each direct child in its own reveal animation (stagger) */
  stagger?: boolean;
  staggerDelay?: number;
  once?: boolean;
}

const itemVariants = (yOffset: number, duration: number, delay: number): Variants => ({
  hidden: { opacity: 0, y: yOffset },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, delay, ease: EASING },
  },
});

const containerVariants = (staggerDelay: number): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: staggerDelay },
  },
});

/** Single element reveal */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  duration = 0.55,
  yOffset = 20,
  once = true,
}: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-80px' }}
      variants={itemVariants(yOffset, duration, delay)}
    >
      {children}
    </motion.div>
  );
}

/** Staggered container — each child animates in sequence */
export function RevealStagger({
  children,
  className,
  staggerDelay = 0.08,
  yOffset = 16,
  duration = 0.5,
  once = true,
}: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion();

  const childVariants: Variants = {
    hidden: { opacity: 0, y: yOffset },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EASING },
    },
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      variants={containerVariants(staggerDelay)}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={childVariants}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
