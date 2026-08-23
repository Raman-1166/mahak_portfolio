import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { experiences, education } from '@/data/experience';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1];

const TYPE_LABEL: Record<string, string> = {
  internship: 'Internship',
  freelance: 'Freelance',
  'full-time': 'Full-Time',
  'part-time': 'Part-Time',
  training: 'Training',
};

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();
  const hasExperience = experiences.length > 0;
  const hasEducation = education.length > 0;

  return (
    <section id="experience" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll className="mb-4">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // Journey
          </p>
        </RevealOnScroll>

        <TextReveal
          text="Experience & Education"
          as="h2"
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-16"
          delay={0.1}
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Experience column */}
          <div>
            <RevealOnScroll className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Experience</h3>
            </RevealOnScroll>

            {hasExperience ? (
              <div className="relative pl-6 space-y-8">
                {/* Vertical line */}
                <div className="absolute left-[9px] top-0 bottom-0 w-px bg-border/50" />

                {experiences.map((exp, i) => (
                  <motion.div
                    key={exp.id}
                    initial={prefersReduced ? {} : { opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: EASING }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-6 top-1.5 w-[10px] h-[10px] rounded-full bg-primary/70 border-2 border-background ring-2 ring-primary/20" />

                    <div className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-semibold text-foreground text-sm">{exp.role}</h4>
                          <p className="text-xs text-primary font-mono">{exp.company}</p>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-full border border-border/40 bg-muted/20 text-[10px] font-mono text-muted-foreground">
                          {TYPE_LABEL[exp.type] ?? exp.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                        <Calendar className="w-3 h-3" />
                        {exp.period} · {exp.location}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                      {exp.highlights.length > 0 && (
                        <ul className="space-y-1.5 mt-2">
                          {exp.highlights.map((h, hi) => (
                            <li key={hi} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="text-primary mt-1 shrink-0">›</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                      {exp.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md border border-border/40 bg-muted/20 text-[11px] font-mono text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <RevealOnScroll>
                <div className="rounded-xl border border-dashed border-border/50 p-8 text-center space-y-2">
                  <Briefcase className="w-8 h-8 text-muted-foreground/40 mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Experience entries coming soon.
                  </p>
                  <p className="text-xs font-mono text-muted-foreground/50">
                    // TODO: Add real experience to src/data/experience.ts
                  </p>
                </div>
              </RevealOnScroll>
            )}
          </div>

          {/* Education column */}
          <div>
            <RevealOnScroll className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">Education</h3>
            </RevealOnScroll>

            <div className="relative pl-6 space-y-8">
              <div className="absolute left-[9px] top-0 bottom-0 w-px bg-border/50" />

              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={prefersReduced ? {} : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: EASING }}
                  className="relative"
                >
                  <div className="absolute -left-6 top-1.5 w-[10px] h-[10px] rounded-full bg-primary/70 border-2 border-background ring-2 ring-primary/20" />

                  <div className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-3">
                    <div>
                      <h4 className="font-semibold text-foreground text-sm">{edu.degree}</h4>
                      <p className="text-xs text-primary font-mono">{edu.institution}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                      <Calendar className="w-3 h-3" />
                      {edu.period} · {edu.location}
                      {edu.grade && <span className="ml-1">· {edu.grade}</span>}
                    </div>
                    {edu.description && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                    {edu.highlights && edu.highlights.length > 0 && (
                      <ul className="space-y-1.5">
                        {edu.highlights.map((h, hi) => (
                          <li key={hi} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1 shrink-0">›</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
