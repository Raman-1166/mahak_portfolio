import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Layers, Cpu, Database } from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1];

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Layers,
  Cpu,
  Database,
};

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const highlightedProjects = hoveredSkill
    ? (skillCategories
        .flatMap((c) => c.skills)
        .find((s) => s.name === hoveredSkill)?.projectIds ?? [])
    : [];

  return (
    <section id="skills" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll className="mb-4">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // Skills
          </p>
        </RevealOnScroll>

        <TextReveal
          text="Technical toolkit"
          as="h2"
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4"
          delay={0.1}
        />

        <RevealOnScroll delay={0.2} className="mb-16">
          <p className="text-muted-foreground max-w-xl">
            Hover a skill to see which projects it was applied in.
          </p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, catIdx) => {
            const Icon = ICON_MAP[cat.icon] ?? Code2;
            return (
              <motion.div
                key={cat.category}
                initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: catIdx * 0.1, ease: EASING }}
                className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm p-6 space-y-5"
              >
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{cat.category}</h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isHighlighted =
                      hoveredSkill === skill.name ||
                      (hoveredSkill !== null && highlightedProjects.length === 0);
                    const isDimmed =
                      hoveredSkill !== null && hoveredSkill !== skill.name;

                    return (
                      <motion.span
                        key={skill.name}
                        initial={prefersReduced ? {} : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: catIdx * 0.1 + sIdx * 0.04,
                          duration: 0.35,
                          ease: EASING,
                        }}
                        className="inline-block"
                      >
                        <motion.button
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() => setHoveredSkill(skill.name)}
                          onBlur={() => setHoveredSkill(null)}
                          animate={
                            prefersReduced
                              ? {}
                              : {
                                  opacity: isDimmed ? 0.35 : 1,
                                  scale: hoveredSkill === skill.name ? 1.06 : 1,
                                }
                          }
                          transition={{ duration: 0.15 }}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 cursor-default focus:outline-none focus:ring-2 focus:ring-primary/40 ${
                            hoveredSkill === skill.name
                              ? 'border-primary/60 bg-primary/12 text-primary'
                              : 'border-border/50 bg-muted/20 text-muted-foreground hover:border-primary/30 hover:text-foreground'
                          }`}
                          aria-label={
                            skill.projectIds.length > 0
                              ? `${skill.name} — used in ${skill.projectIds.length} project${skill.projectIds.length > 1 ? 's' : ''}`
                              : skill.name
                          }
                        >
                          {skill.name}
                          {skill.projectIds.length > 0 && (
                            <span className="ml-1.5 opacity-50">·{skill.projectIds.length}</span>
                          )}
                        </motion.button>
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Project highlight tooltip */}
        <AnimatePresence>
          {hoveredSkill && highlightedProjects.length > 0 && (
            <motion.div
              initial={prefersReduced ? {} : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? {} : { opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 p-4 rounded-xl border border-primary/20 bg-primary/5 backdrop-blur-sm"
            >
              <p className="text-xs font-mono text-muted-foreground mb-3">
                <span className="text-primary">{hoveredSkill}</span> used in:
              </p>
              <div className="flex flex-wrap gap-2">
                {highlightedProjects.map((pid) => {
                  const proj = projects.find((p) => p.id === pid);
                  return proj ? (
                    <a
                      key={pid}
                      href="#projects"
                      className="px-3 py-1.5 rounded-lg border border-border/50 bg-card/60 text-xs font-medium text-foreground hover:border-primary/40 transition-colors duration-200"
                    >
                      {proj.title}
                    </a>
                  ) : null;
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
