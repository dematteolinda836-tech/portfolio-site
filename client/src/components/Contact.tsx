import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-32 px-8 border-t border-border" id="contact">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-light">
            Get In Touch
          </p>
          <h2 className="text-5xl md:text-6xl font-light leading-tight mb-16">
            Let's collaborate on your next project
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-normal mb-4">Direct Contact</h3>
              <a
                href="mailto:dematteolinda836@gmail.com"
                className="flex items-center gap-3 text-lg hover-elevate active-elevate-2 inline-flex"
                data-testid="link-email-direct"
              >
                <Mail className="w-5 h-5" />
                <span>dematteolinda836@gmail.com</span>
              </a>
            </div>

            <div className="pt-8 space-y-4 text-muted-foreground">
              <p>
                Whether you're looking to build a new product, refresh your brand identity, 
                or need technical expertise for your project, I'd love to hear from you.
              </p>
              <p>
                I typically respond within 24-48 hours. For urgent inquiries, 
                please mention it in your message.
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs uppercase tracking-wider font-light">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground transition-colors"
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs uppercase tracking-wider font-light">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground transition-colors"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-xs uppercase tracking-wider font-light">
                Message
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={6}
                className="border-b border-t-0 border-x-0 rounded-none px-0 focus-visible:ring-0 focus-visible:border-foreground transition-colors resize-none"
                data-testid="input-message"
              />
            </div>

            <Button
              type="submit"
              className="w-full md:w-auto px-12"
              data-testid="button-submit"
            >
              Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
