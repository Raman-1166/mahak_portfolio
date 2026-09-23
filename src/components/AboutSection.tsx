import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Briefcase, Zap } from 'lucide-react';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const EASING = [0.22, 1, 0.36, 1];

const SNAPSHOT = [
  { icon: Briefcase, label: 'Role', value: 'Java & Full-Stack Developer' },
  { icon: GraduationCap, label: 'Education', value: 'Bachelor of Science (Computer Science)' },
  { icon: MapPin, label: 'Location', value: 'India' },
  { icon: Zap, label: 'Focus', value: 'Spring Boot · React · MySQL' },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle section separator glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Section label */}
        <RevealOnScroll className="mb-4">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // About
          </p>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-20 items-start">
          {/* Left — Bio */}
          <div className="space-y-8">
            <TextReveal
              text="Passionate about building things that matter"
              as="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight"
              delay={0.1}
              staggerDelay={0.04}
            />

            <div className="space-y-5">
              {[
                `I'm a Java Backend Developer who enjoys building reliable and useful software. I have a strong foundation in Core Java, Object-Oriented Programming, and problem-solving, along with hands-on experience in Spring Boot, REST APIs, JDBC, and MySQL. I focus on turning real requirements into simple and well-structured backend solutions.`,

                `I have built projects in areas like banking, e-learning management, and vehicle rental microservices. Through these projects, I have worked with databases, authentication, transactions, APIs, and different backend layers. I also have experience with React, Vite, and Tailwind CSS, which helps me understand both the frontend and backend sides of an application.`,

                `I'm looking for an opportunity where I can work on real-world projects, learn from experienced developers, contribute to a strong team, and continue growing as a Java Backend Developer.`
              ].map((para, i) => (
                <RevealOnScroll key={i} delay={i * 0.1}>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                    {para}
                  </p>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Right — Snapshot card */}
          <RevealOnScroll delay={0.2}>
            <div className="rounded-2xl border border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-mono text-xs text-muted-foreground">
                  snapshot.json
                </span>
              </div>
              <div className="p-6 space-y-5">
                {SNAPSHOT.map(({ icon: Icon, label, value }, i) => (
                  <motion.div
                    key={label}
                    initial={prefersReduced ? {} : { opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASING }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm text-foreground font-medium">{value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
