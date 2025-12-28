import { motion } from "framer-motion";
import {
  Code2,
  Database,
  GitBranch,
  Layers,
  Layout,
  Shield,
  Terminal,
  Workflow
} from "lucide-react";

const programmingSkills = [
  { name: "Core Java / Java Advanced", icon: Code2, level: 80 },
  { name: "C / C++", icon: Code2, level: 75 },
  { name: "Python", icon: Code2, level: 20 },
  { name: "JavaScript", icon: Code2, level: 30 },
  { name: "Html / CSS", icon: Code2, level: 50 },
  { name: "OOPs", icon: Layers, level: 95 },
  { name: "Exception Handling", icon: Shield, level: 85 },
  { name: "Collections Framework", icon: Workflow, level: 88 },
];

const toolsAndTech = [
  { name: "Java AWT / Swing", icon: Layout, level: 85 },
  { name: "JDBC", icon: Database, level: 70 },
  { name: "MySQL", icon: Database, level: 60 },
  { name: "Git & GitHub", icon: GitBranch, level: 40 },
];

const SkillCard = ({
  skill,
  index,
  category
}: {
  skill: { name: string; icon: React.ElementType; level: number };
  index: number;
  category: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group glass-effect rounded-xl p-6 transition-all duration-400 hover:shadow-xl hover:shadow-primary/15"
    >
      <div className="flex items-start gap-4">
        <motion.div
          whileHover={{ rotate: 15, scale: 1.15 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-400"
        >
          <skill.icon className="w-6 h-6 text-primary" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground mb-3 truncate">{skill.name}</h3>
          <div className="relative">
            <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4 + index * 0.12, ease: [0.4, 0, 0.2, 1] }}
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              />
            </div>
            <motion.span
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 + index * 0.12 }}
              className="absolute right-0 -top-6 text-xs text-muted-foreground font-mono"
            >
              {skill.level}%
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Premium background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/4 -right-40 w-80 h-80 bg-primary/8 rounded-full blur-[100px]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-1/4 -left-40 w-80 h-80 bg-accent/8 rounded-full blur-[100px]"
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
            // My Skills
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
          >
            Technical Expertise
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Programming Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Terminal className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">
                Programming Skills
              </h3>
            </div>
            <div className="space-y-4">
              {programmingSkills.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={index}
                  category="programming"
                />
              ))}
            </div>
          </motion.div>

          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Layers className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-semibold text-foreground">
                Tools & Technologies
              </h3>
            </div>
            <div className="space-y-4">
              {toolsAndTech.map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={index}
                  category="tools"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
