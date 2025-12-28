import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ramanchourasiya2005@gmail.com",
    href: "mailto:ramanchourasiya2005@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/ramanchourasiya",
    href: "https://github.com/dashboard",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ramanchourasiya",
    href: "https://www.linkedin.com/in/raman-chourasiya-b5577a327/",
  },
];

const ContactCard = ({
  item,
  index,
}: {
  item: (typeof contactInfo)[0];
  index: number;
}) => {
  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group glass-effect rounded-xl p-6 flex items-center gap-4 transition-all duration-400 hover:shadow-xl hover:shadow-primary/15"
    >
      <motion.div
        whileHover={{ rotate: 15, scale: 1.15 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-400"
      >
        <item.icon className="w-6 h-6 text-primary" />
      </motion.div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
        <p className="font-medium text-foreground truncate group-hover:text-primary transition-colors duration-300">
          {item.value}
        </p>
      </div>
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="text-primary"
      >
        <Send className="w-5 h-5" />
      </motion.div>
    </motion.a>
  );
};

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Premium background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 12, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]"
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
            // Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
          >
            Let's Connect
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
            I'm always open to discussing new opportunities, collaborations,
            or just having a chat about Java development.
          </motion.p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <div className="grid gap-4">
            {contactInfo.map((item, index) => (
              <ContactCard key={item.label} item={item} index={index} />
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.08, y: -3 }} whileTap={{ scale: 0.98 }}>
              <Button variant="hero" size="lg" asChild className="shadow-lg shadow-primary/20">
                <a href="mailto:ramanchourasiya2005@gmail.com">
                  <Mail className="w-5 h-5" />
                  Send Me an Email
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
