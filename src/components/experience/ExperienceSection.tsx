import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { experiences } from '@/data/experience';
import { educationList } from '@/data/education';
import { ExperienceCard } from './ExperienceCard';
import { EducationCard } from '@/components/education/EducationCard';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type TabType = 'experience' | 'education';

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TabType>('experience');
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <RevealOnScroll className="mb-3">
              <p className="font-mono text-primary text-sm tracking-widest uppercase">
                // Background &amp; Milestones
              </p>
            </RevealOnScroll>

            <TextReveal
              text="Experience & Education"
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground"
              delay={0.1}
            />
          </div>

          {/* Interactive Tab Switcher */}
          <RevealOnScroll delay={0.2}>
            <div className="inline-flex p-1.5 rounded-xl border border-border/60 bg-card/60 backdrop-blur-md shadow-lg">
              <button
                onClick={() => setActiveTab('experience')}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-mono font-bold transition-colors duration-200 focus:outline-none ${
                  activeTab === 'experience'
                    ? 'text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-selected={activeTab === 'experience'}
                role="tab"
              >
                {activeTab === 'experience' && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 rounded-lg bg-primary shadow-md shadow-primary/25"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Briefcase className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Experience</span>
              </button>

              <button
                onClick={() => setActiveTab('education')}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-mono font-bold transition-colors duration-200 focus:outline-none ${
                  activeTab === 'education'
                    ? 'text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-selected={activeTab === 'education'}
                role="tab"
              >
                {activeTab === 'education' && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 rounded-lg bg-indigo-600 shadow-md shadow-indigo-600/25"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <GraduationCap className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Education</span>
              </button>
            </div>
          </RevealOnScroll>
        </div>

        {/* Tab Content Timeline with AnimatePresence */}
        <AnimatePresence mode="wait">
          {activeTab === 'experience' ? (
            <motion.div
              key="experience-tab"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative"
            >
              {/* Vertical Animated Timeline Line */}
              <motion.div
                initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="absolute left-[1px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary via-cyan-400 to-transparent origin-top shadow-[0_0_8px_rgba(6,182,212,0.4)]"
              />

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <ExperienceCard key={exp.id} experience={exp} index={index} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="education-tab"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative"
            >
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
