import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Server } from 'lucide-react';
import { projects, categories, type Category, type Project } from '@/data/projects';
import { ProjectModal } from '@/components/ProjectModal';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1];

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout
      initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08, ease: EASING }}
      className="group relative flex flex-col justify-between rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-6 sm:p-7 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Top subtle glow line on hover */}
      <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Title + Status Badges */}
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3
            className="font-display font-bold uppercase tracking-wide text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors duration-200 cursor-pointer"
            onClick={() => onOpen(project)}
          >
            {project.title}
          </h3>

          <div className="flex items-center gap-2 shrink-0">
            {project.demo && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE
              </span>
            )}
            {project.featured && (
              <span className="px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-[10px] font-mono text-primary font-medium">
                FEATURED
              </span>
            )}
          </div>
        </div>

        {/* Subtitle */}
        {project.subtitle && (
          <p className="text-xs font-mono text-muted-foreground/75 mb-3">
            {project.subtitle}
          </p>
        )}

        {/* Tech tags as small pill badges */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 my-3.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full border border-border/70 bg-muted/30 text-[11px] font-mono text-neutral-300 group-hover:border-primary/30 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description in muted gray */}
        <p className="text-sm text-muted-foreground leading-relaxed font-normal">
          {project.description}
        </p>
      </div>

      {/* Thin divider and Action Buttons */}
      <div className="mt-6 pt-5 border-t border-border/40 flex flex-wrap items-center gap-2.5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-border/80 bg-background/80 hover:bg-primary/10 hover:border-primary/50 hover:text-primary text-foreground text-xs font-mono font-medium transition-all duration-200"
          >
            <Github className="w-3.5 h-3.5" />
            View on GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-mono font-bold transition-all duration-200 shadow-sm shadow-primary/20"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        )}

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border/50 bg-transparent text-muted-foreground hover:text-foreground hover:border-border text-xs font-mono transition-colors ml-auto"
        >
          <Server className="w-3.5 h-3.5" />
          Details
        </button>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden bg-background">
      {/* Thin top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Section Label */}
        <RevealOnScroll className="mb-3">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // PROJECTS
          </p>
        </RevealOnScroll>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <TextReveal
              text="PROJECTS"
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold uppercase tracking-wider text-foreground"
              delay={0.1}
            />
            <p className="text-muted-foreground font-mono text-xs sm:text-sm mt-2 max-w-2xl">
              Production-ready microservices, enterprise Java backend architectures, and full-stack systems.
            </p>
          </div>
        </div>

        {/* Thin divider */}
        <div className="h-px w-full bg-border/40 mb-8" />

        {/* Category Filters */}
        <RevealOnScroll delay={0.15} className="mb-8">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const count =
                cat === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category.includes(cat)).length;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg border text-xs sm:text-sm font-mono transition-all duration-200 ${
                    activeCategory === cat
                      ? 'border-primary/70 bg-primary/15 text-primary font-bold shadow-sm shadow-primary/15'
                      : 'border-border/50 text-muted-foreground hover:text-foreground hover:border-border/80 bg-card/20'
                  }`}
                  aria-pressed={activeCategory === cat}
                >
                  {cat.toUpperCase()}
                  <span className="ml-1.5 text-xs opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* All Projects Grid (Includes new projects and previous projects) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-muted-foreground font-mono text-sm">
            No projects found in this category.
          </div>
        )}
      </div>

      {/* Deep Architecture Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
