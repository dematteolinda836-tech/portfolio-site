import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import headshot from "@assets/WhatsApp Image 2025-11-10 at 6.46.43 PM_1762829429161.jpeg";

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter", testId: "link-twitter" },
  { icon: Github, href: "#", label: "GitHub", testId: "link-github" },
  { icon: Linkedin, href: "#", label: "LinkedIn", testId: "link-linkedin" },
  { icon: Mail, href: "#contact", label: "Email", testId: "link-email" },
];

export default function About() {
  return (
    <section className="py-32 px-8" id="about">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-16 font-light">
            About
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center md:justify-start"
          >
            <div className="w-80 h-80 rounded-full overflow-hidden border border-border">
              <img
                src={headshot}
                alt="Professional headshot"
                className="w-full h-full object-cover"
                data-testid="img-headshot"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-normal leading-tight">
              Building meaningful experiences at the intersection of design and technology
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed max-w-2xl">
              <p>
                Specialized in building full-stack web applications on Replit, leveraging 
                AI-powered development tools, zero-setup environments, and seamless cloud deployments. 
                I create scalable solutions from concept to production with rapid iteration cycles.
              </p>
              <p>
                Expert in Replit's ecosystem including Autoscale Deployments for dynamic applications, 
                integrated PostgreSQL databases, real-time collaboration features, and custom domain 
                configurations. My workflow combines modern frameworks with Replit's powerful infrastructure.
              </p>
              <p>
                From static sites to complex SaaS platforms, I build production-ready applications 
                with clean code, responsive design, and optimal performance. Available for web 
                development projects and technical consultations.
              </p>
            </div>

            <div className="pt-8">
              <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4 font-light">
                Connect
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover-elevate active-elevate-2 transition-all"
                    data-testid={social.testId}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
