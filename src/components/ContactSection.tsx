import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { TextReveal } from '@/components/motion/TextReveal';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { sendContactEmail } from '@/services/emailService';

const EASING = [0.22, 1, 0.36, 1];

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().email('Please enter a valid email address'),
  message: z.string().trim().min(1, 'Message is required'),
});

type FormData = z.infer<typeof schema>;

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'mahakurjane246@gmail.com',
    href: 'mailto:mahakurjane246@gmail.com',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/mahakurjane246',
    href: 'https://github.com/mahakurjane246',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/mahak-urjane-404125361/',
    href: 'https://www.linkedin.com/in/mahak-urjane-404125361/',
  },
];

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatusMessage(null);
    try {
      await sendContactEmail({
        name: data.name,
        email: data.email,
        message: data.message,
      });
      setStatusMessage({
        type: 'success',
        text: 'Message sent successfully!',
      });
      reset();
      setTimeout(() => {
        setStatusMessage((prev) => (prev?.type === 'success' ? null : prev));
      }, 5000);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setStatusMessage({
        type: 'error',
        text: 'Failed to send message. Please try again.',
      });
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll className="mb-4">
          <p className="font-mono text-primary text-sm tracking-widest uppercase">
            // Contact
          </p>
        </RevealOnScroll>

        <TextReveal
          text="Let's work together"
          as="h2"
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6"
          delay={0.1}
        />

        <RevealOnScroll delay={0.2} className="mb-14">
          <p className="text-muted-foreground max-w-xl text-base sm:text-lg">
            Open to full-time roles, internships, and collaborations. Reach out
            via the form or any channel below — I reply fast.
          </p>
        </RevealOnScroll>

        <div className="grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">
          {/* Form */}
          <RevealOnScroll delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
              aria-label="Contact form"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  {...register('name')}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 disabled:opacity-60 transition-all duration-200"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-xs text-red-400 font-mono" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register('email')}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 disabled:opacity-60 transition-all duration-200"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-red-400 font-mono" role="alert">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about the role, project, or just say hello..."
                  {...register('message')}
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 disabled:opacity-60 transition-all duration-200 resize-none"
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'msg-error' : undefined}
                />
                {errors.message && (
                  <p id="msg-error" className="text-xs text-red-400 font-mono" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Status Alert Message */}
              <AnimatePresence>
                {statusMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-mono ${
                      statusMessage.type === 'success'
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400'
                        : 'bg-red-950/40 border-red-500/40 text-red-400'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    )}
                    <span>{statusMessage.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <MagneticButton>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={prefersReduced ? {} : { scale: 1.02, y: -1 }}
                  whileTap={prefersReduced ? {} : { scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-md shadow-primary/25 hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isSubmitting ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="inline-block w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
                      />
                      Sending...
                    </>
                  ) : statusMessage?.type === 'success' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Message sent successfully!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </MagneticButton>
            </form>
          </RevealOnScroll>

          {/* Contact links */}
          <RevealOnScroll delay={0.25} className="space-y-4">
            {CONTACT_LINKS.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={prefersReduced ? {} : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASING }}
                whileHover={prefersReduced ? {} : { x: 4 }}
                className="flex items-center gap-4 p-5 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors duration-200">
                  <Icon className="w-4.5 h-4.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground font-mono mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors duration-200">
                    {value}
                  </p>
                </div>
              </motion.a>
            ))}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
