import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { projects, categories, type Category } from '@/data/projects';
import { ProjectModal } from '@/components/ProjectModal';
import { type Project } from '@/data/projects';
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
      initial={prefersReduced ? {} : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: EASING }}
      className="group relative rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden hover:border-primary/25 hover:shadow-xl hover:shadow-primary/8 transition-all duration-300"
    >
      {/* Top gradient stripe */}
      <div className={`h-1 w-full bg-gradient-to-r ${project.color}`} />

      <div className="p-6 flex flex-col h-full space-y-5">
        {/* Title + subtitle */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3
              className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-200 cursor-pointer"
              onClick={() => onOpen(project)}
            >
              {project.title}
            </h3>
            {project.featured && (
              <span className="shrink-0 px-2 py-0.5 rounded-full border border-primary/25 bg-primary/8 text-[10px] font-mono text-primary">
                Featured
              </span>
            )}
          </div>
          <p className="text-xs font-mono text-muted-foreground">{project.subtitle}</p>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md border border-border/40 bg-muted/20 text-[11px] font-mono text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <motion.button
            whileHover={prefersReduced ? {} : { scale: 1.03, y: -1 }}
            whileTap={prefersReduced ? {} : { scale: 0.97 }}
            onClick={() => onOpen(project)}
            className="flex-1 px-3 py-2 rounded-lg border border-primary/30 bg-primary/8 text-xs font-medium text-primary hover:bg-primary/15 transition-colors duration-200"
          >
            View Details
          </motion.button>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReduced ? {} : { scale: 1.08, y: -1 }}
            whileTap={prefersReduced ? {} : { scale: 0.95 }}
            className="w-9 h-9 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all duration-200"
            aria-label={`${project.title} GitHub repository`}
          >
            <Github className="w-4 h-4" />
          </motion.a>
          {project.demo && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? {} : { scale: 1.08, y: -1 }}
              whileTap={prefersReduced ? {} : { scale: 0.95 }}
              className="w-9 h-9 rounded-lg border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const prefersReduced = useReducedMotion();

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll className="mb-4">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // Projects
          </p>
        </RevealOnScroll>

        <TextReveal
          text="Things I've built"
          as="h2"
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-10"
          delay={0.1}
        />

        {/* Category filter */}
        <RevealOnScroll delay={0.15} className="mb-10">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileTap={prefersReduced ? {} : { scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'border-primary/60 bg-primary/12 text-primary'
                    : 'border-border/50 text-muted-foreground hover:text-foreground hover:border-border/70'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-50">
                  {cat === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category.includes(cat)).length}
                </span>
              </motion.button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={setSelectedProject}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects in this category yet.
          </div>
        )}
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
