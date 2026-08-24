import { memo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, School, Award } from 'lucide-react';
import { Education } from '@/data/education';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface EducationCardProps {
  education: Education;
  index: number;
}

const EASING = [0.22, 1, 0.36, 1];

export const EducationCard = memo(function EducationCard({
  education,
  index,
}: EducationCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.12, duration: 0.55, ease: EASING }}
      className="relative pl-8 md:pl-10 group"
    >
      {/* --- TIMELINE GLOWING NODE --- */}
      <div className="absolute -left-[9px] top-4 flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-background border-2 border-indigo-400 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.5)] group-hover:scale-125 transition-transform duration-300">
          <div className="w-2 h-2 rounded-full bg-indigo-400" />
        </div>
      </div>

      {/* --- EDUCATION CARD --- */}
      <motion.div
        whileHover={
          prefersReduced
            ? {}
            : {
                y: -3,
                boxShadow: '0 12px 30px -10px rgba(99, 102, 241, 0.15)',
              }
        }
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6 space-y-3 transition-colors duration-300 group-hover:border-indigo-500/50 relative overflow-hidden"
      >
        {/* Subtle Ambient Background Gradient */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-indigo-500/10 transition-colors duration-500" />

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-base">{education.icon || '🎓'}</span>
              <h3 className="text-base sm:text-lg font-bold font-display text-foreground">
                {education.degree}
              </h3>
            </div>

            <p className="text-sm text-muted-foreground flex items-center gap-1.5 font-medium">
              <School className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{education.institution}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {education.percentage && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 text-xs font-mono text-emerald-400">
                <Award className="w-3 h-3" />
                Score: {education.percentage}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-400/30 bg-indigo-950/30 text-xs font-mono text-indigo-300">
              <Calendar className="w-3 h-3" />
              {education.period}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});
