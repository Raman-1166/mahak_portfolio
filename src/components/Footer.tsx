import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Code2, ArrowUp } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SOCIAL_LINKS = [
  {
    icon: Github,
    href: 'https://github.com/mahakurjane246',
    label: 'GitHub profile',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/mahak-urjane-404125361/',
    label: 'LinkedIn profile',
  },
  {
    icon: Mail,
    href: 'mailto:mahakurjane246@gmail.com',
    label: 'Send email',
  },
];

export function Footer() {
  const prefersReduced = useReducedMotion();

  return (
    <footer className="border-t border-border/40 py-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo / brand */}
          <div className="flex items-center gap-2 font-mono font-bold">
            <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-xs font-mono font-bold text-primary">
              MU
            </div>
            <span>
              <span className="text-primary font-bold">mahak</span>
              <span className="text-muted-foreground font-light">.java</span>
            </span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Mahak Urjane. Built with React + Framer Motion.
          </p>

          {/* Social + back-to-top */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                whileHover={prefersReduced ? {} : { scale: 1.12, y: -2 }}
                whileTap={prefersReduced ? {} : { scale: 0.95 }}
                className="w-8 h-8 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
                aria-label={label}
              >
                <Icon className="w-3.5 h-3.5" />
              </motion.a>
            ))}

            <motion.a
              href="#hero"
              whileHover={prefersReduced ? {} : { scale: 1.12, y: -2 }}
              whileTap={prefersReduced ? {} : { scale: 0.95 }}
              className="w-8 h-8 rounded-lg border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
