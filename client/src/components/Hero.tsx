import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    workSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-8 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl w-full"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-light"
        >
          Portfolio 2025
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-7xl md:text-8xl font-light leading-[0.9] tracking-tight mb-8"
        >
          Replit<br />
          <span className="font-normal">Full-Stack Developer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light"
        >
          Building full-stack web applications on Replit with AI-powered development, 
          seamless deployments, and modern cloud infrastructure. Specializing in rapid 
          prototyping and production-ready solutions.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          onClick={scrollToWork}
          className="mt-16 flex items-center gap-2 text-sm uppercase tracking-wider hover-elevate active-elevate-2 transition-transform"
          data-testid="button-scroll-work"
        >
          <span>View Work</span>
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </section>
  );
}
