import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import avatar1 from "@assets/generated_images/Testimonial_avatar_businesswoman_a3af92bd.png";
import avatar2 from "@assets/generated_images/Testimonial_avatar_entrepreneur_a9f092cd.png";
import avatar3 from "@assets/generated_images/Testimonial_avatar_executive_1d55edc3.png";

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

const avatarMap: Record<string, string> = {
  testimonial_1: avatar1,
  testimonial_2: avatar2,
  testimonial_3: avatar3,
};

export default function Testimonials() {
  const { data: testimonialsData, isLoading } = useQuery<{ testimonials: Testimonial[] }>({
    queryKey: ['/data/projects.json'],
  });

  const testimonials = testimonialsData?.testimonials || [];

  return (
    <section className="py-32 px-8 border-t border-border" id="testimonials">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-16 font-light">
            Testimonials
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-6 animate-pulse">
                <div className="h-32 bg-muted rounded" />
                <div className="h-4 bg-muted rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="space-y-6"
              >
                <blockquote className="text-lg leading-relaxed italic text-foreground" data-testid={`text-testimonial-quote-${testimonial.id}`}>
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={avatarMap[testimonial.avatar]} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <p className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-title-${testimonial.id}`}>
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
