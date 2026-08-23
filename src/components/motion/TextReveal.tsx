import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  staggerDelay?: number;
  splitBy?: 'words' | 'chars';
}

const EASING = [0.22, 1, 0.36, 1] as const;

/**
 * Splits text into words or characters and animates them in on scroll.
 * Use sparingly — hero headline and section titles only.
 */
export function TextReveal({
  text,
  as: Tag = 'h1',
  className,
  delay = 0,
  staggerDelay = 0.04,
  splitBy = 'words',
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const parts = splitBy === 'words' ? text.split(' ') : text.split('');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    // @ts-expect-error — polymorphic tag ref typing
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden className="flex flex-wrap gap-x-[0.25em]">
        {parts.map((part, i) => (
          <span
            key={i}
            className="overflow-hidden inline-block"
            style={{ paddingBottom: '0.05em' }}
          >
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={
                isInView
                  ? { y: 0, opacity: 1 }
                  : { y: '110%', opacity: 0 }
              }
              transition={{
                duration: 0.6,
                delay: delay + i * staggerDelay,
                ease: EASING,
              }}
            >
              {part}
              {splitBy === 'words' && i < parts.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
