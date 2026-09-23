import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Server, Layers, ArrowRight } from 'lucide-react';
import { type Project } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useEffect } from 'react';

const EASING = [0.22, 1, 0.36, 1];

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReduced = useReducedMotion();

  // Lock body scroll while open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [project]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={prefersReduced ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? {} : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={prefersReduced ? {} : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? {} : { opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASING }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} project details`}
            className="fixed inset-x-4 top-[5vh] bottom-[5vh] z-[70] max-w-3xl mx-auto rounded-2xl border border-border/50 bg-background overflow-y-auto shadow-2xl shadow-black/60 focus:outline-none"
            tabIndex={-1}
          >
            {/* Header strip */}
            <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />

            <div className="p-6 sm:p-8 space-y-8">
              {/* Top row */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-muted-foreground mb-1">
                    {project.subtitle}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                    {project.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all duration-200 shrink-0"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md border border-border/40 bg-muted/20 text-xs font-mono text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Problem */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-red-500/15 border border-red-500/25 flex items-center justify-center">
                    <span className="text-red-400 text-xs font-mono">!</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Problem
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed pl-7">
                  {project.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-green-500/15 border border-green-500/25 flex items-center justify-center">
                    <span className="text-green-400 text-xs font-mono">✓</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Solution
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed pl-7">
                  {project.solution}
                </p>
              </div>

              {/* Architecture */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-primary/15 border border-primary/25 flex items-center justify-center">
                    <Layers className="w-3 h-3 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                    Architecture
                  </h3>
                </div>
                <div className="pl-7">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.architecture.map((layer, i) => (
                      <div key={layer} className="flex items-center gap-2">
                        <motion.span
                          initial={prefersReduced ? {} : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08, duration: 0.35, ease: EASING }}
                          className="px-3 py-1.5 rounded-lg border border-primary/25 bg-primary/8 text-xs font-mono text-primary"
                        >
                          {layer}
                        </motion.span>
                        {i < project.architecture.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 pt-2 border-t border-border/40">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/50 text-sm font-medium text-foreground hover:bg-muted/30 hover:border-border transition-all duration-200"
                  >
                    <Github className="w-4 h-4" />
                    View Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors duration-200 shadow-md shadow-primary/25"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
