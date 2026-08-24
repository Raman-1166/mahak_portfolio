import { motion } from 'framer-motion';
import { educationList } from '@/data/education';
import { EducationCard } from './EducationCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function EducationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      {/* Vertical Animated Timeline Line */}
      <motion.div
        initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute left-[1px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent origin-top shadow-[0_0_8px_rgba(99,102,241,0.4)]"
      />

      <div className="space-y-6">
        {educationList.map((edu, index) => (
          <EducationCard key={edu.id} education={edu} index={index} />
        ))}
      </div>
    </div>
  );
}
