import { motion } from "framer-motion";
import { Code, Coffee, Sparkles, Target } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Clean Code",
    description: "Writing maintainable, readable code following best practices",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description: "Tackling complex challenges with efficient algorithms",
  },
  {
    icon: Coffee,
    title: "Java Enthusiast",
    description: "Deep expertise in Core Java and JVM internals",
  },
  {
    icon: Sparkles,
    title: "Quick Learner",
    description: "Constantly exploring new technologies and frameworks",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 sm:px-6">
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
            // About Me
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Passionate Java Developer
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a dedicated Java Developer with a strong foundation in Core Java, 
              Object-Oriented Programming, and software development principles. My journey 
              in programming began with a fascination for building logical solutions to 
              real-world problems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With hands-on experience in Java AWT, Swing, JDBC, and MySQL, I specialize 
              in creating desktop applications and database-driven systems. I believe in 
              writing clean, efficient code that not only works but is also maintainable 
              and scalable.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently seeking opportunities to contribute to innovative projects and 
              grow as a professional developer. I'm always eager to learn new technologies 
              and take on challenging problems.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="card-gradient border border-border/50 rounded-xl p-6 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
