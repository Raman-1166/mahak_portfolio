import { memo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight, Terminal } from 'lucide-react';
import { Experience } from '@/data/experience';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

const EASING = [0.22, 1, 0.36, 1];

export const ExperienceCard = memo(function ExperienceCard({
  experience,
  index,
}: ExperienceCardProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: EASING }}
      className="relative pl-8 md:pl-10 group"
    >
      {/* --- TIMELINE GLOWING NODE --- */}
      <div className="absolute -left-[9px] top-4 flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.6)] group-hover:scale-125 transition-transform duration-300">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>

      {/* --- EXPERIENCE TERMINAL CARD --- */}
      <motion.div
        whileHover={
          prefersReduced
            ? {}
            : {
                y: -3,
                boxShadow: '0 12px 30px -10px rgba(6, 182, 212, 0.15)',
              }
        }
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-md p-6 sm:p-7 space-y-4 transition-colors duration-300 group-hover:border-primary/50 relative overflow-hidden"
      >
        {/* Subtle Ambient Background Gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10 group-hover:bg-primary/10 transition-colors duration-500" />

        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/40 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary" />
              <h3 className="text-lg font-bold font-mono text-foreground tracking-wide uppercase">
                {experience.role}
              </h3>
            </div>
            <p className="text-sm font-semibold text-primary/90 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              {experience.company}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary self-start sm:self-auto">
            <Calendar className="w-3.5 h-3.5" />
            <span>{experience.period}</span>
          </div>
        </div>

        {/* Responsibilities */}
        <div className="space-y-2.5 pt-1">
          {experience.responsibilities.map((resp, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
              <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{resp}</span>
            </div>
          ))}
        </div>

        {/* Technology Badges */}
        <div className="pt-3 border-t border-border/30">
          <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/70 mb-2">
            // Technologies &amp; Methodologies
          </p>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, i) => (
              <motion.span
                key={tech}
                initial={prefersReduced ? {} : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="px-2.5 py-1 rounded-md border border-border/50 bg-background/60 text-xs font-mono text-foreground/90 hover:border-primary/40 hover:text-primary transition-colors duration-200"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});
