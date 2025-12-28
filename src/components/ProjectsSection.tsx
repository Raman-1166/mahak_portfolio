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
    github: "https://github.com/Raman-1166/Car-Dodge-Game-Java-AWT",
  },
  {
    id: 2,
    title: "Student-Data-System",
    subtitle: "JDBC + MySQL",
    description:
      "Java application using JDBC and MySQL for CRUD operations. Complete student record management with data validation and search functionality.",
    icon: GraduationCap,
    tags: ["Java", "JDBC", "MySQL", "CRUD"],
    color: "from-accent to-purple-500",
    github: "https://github.com/Raman-1166/Student-Data-System"
  },
  {
    id: 3,
    title: "Campus Navigator Pro",
    subtitle: "Smart Campus Navigation & Management Systemon",
    description:
      "The platform provides an intuitive interface to explore buildings, departments, classrooms, and important facilities,especially for newcomers.",
    icon: Cpu,
    tags: ["Web Application", "Student Project", "Smart Campus"],
    color: "from-green-500 to-teal-500",
    github: "https://github.com/Raman-1166/campus-navigator-pro"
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
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -12 }}
      className="group relative"
    >
      {/* Card */}
      <div className="glass-effect rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/15">
        {/* Gradient Header */}
        <div className={`h-1.5 bg-gradient-to-r ${project.color}`} />

        <div className="p-8">
          {/* Icon and Title */}
          <div className="flex items-start gap-4 mb-6">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.15 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} p-0.5 flex-shrink-0`}
            >
              <div className="w-full h-full rounded-xl bg-background/90 flex items-center justify-center">
                <project.icon className="w-7 h-7 text-foreground" />
              </div>
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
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
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-3 py-1 bg-muted/30 text-muted-foreground text-xs font-mono rounded-full border border-border/30"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
  <motion.div
    whileHover={{ scale: 1.08, y: -2 }}
    whileTap={{ scale: 0.95 }}
  >
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
    >
      <Button
        variant="outline"
        size="sm"
        className="gap-2 hover:shadow-lg hover:shadow-primary/10"
      >
        <Github className="w-4 h-4" />
        View Code
      </Button>
    </a>
  </motion.div>
</div>


        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 section-gradient relative overflow-hidden">
      {/* Premium background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          viewport={{ once: true }}
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-border/10 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          viewport={{ once: true }}
          animate={{ rotate: -360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-border/5 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.2 }}
          viewport={{ once: true }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.15 }}
          viewport={{ once: true }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block font-mono text-primary text-sm mb-4"
          >
            // My Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            A collection of projects showcasing my Java development skills and
            problem-solving abilities.
          </motion.p>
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
