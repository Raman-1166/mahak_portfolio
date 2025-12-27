import { motion } from "framer-motion";
import { ExternalLink, Gamepad2, GraduationCap, Cpu, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Car Dodge Game",
    subtitle: "Java AWT",
    description:
      "A 2D Java desktop game using AWT and Swing Timer with animations, collision detection, and sound. Features smooth gameplay mechanics and responsive controls.",
    icon: Gamepad2,
    tags: ["Java AWT", "Swing", "Game Dev", "Animation"],
    color: "from-primary to-blue-500",
  },
  {
    id: 2,
    title: "Student Management System",
    subtitle: "JDBC + MySQL",
    description:
      "Java application using JDBC and MySQL for CRUD operations. Complete student record management with data validation and search functionality.",
    icon: GraduationCap,
    tags: ["Java", "JDBC", "MySQL", "CRUD"],
    color: "from-accent to-purple-500",
  },
  {
    id: 3,
    title: "Finite Automata Simulator",
    subtitle: "Theory of Computation",
    description:
      "Java-based simulator for DFA/NFA validation. Visualizes state transitions and validates input strings against defined automata.",
    icon: Cpu,
    tags: ["Java", "Algorithms", "TOC", "Simulator"],
    color: "from-green-500 to-teal-500",
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      {/* Card */}
      <div className="card-gradient border border-border/50 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30">
        {/* Gradient Header */}
        <div className={`h-2 bg-gradient-to-r ${project.color}`} />
        
        <div className="p-8">
          {/* Icon and Title */}
          <div className="flex items-start gap-4 mb-6">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} p-0.5 flex-shrink-0`}
            >
              <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                <project.icon className="w-7 h-7 text-foreground" />
              </div>
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground font-mono">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1 bg-muted/50 text-muted-foreground text-xs font-mono rounded-full border border-border/50"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="sm" className="gap-2">
                <Github className="w-4 h-4" />
                View Code
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                <ExternalLink className="w-4 h-4" />
                Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-border/10 rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block font-mono text-primary text-sm mb-4"
          >
            // My Work
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my Java development skills and 
            problem-solving abilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
