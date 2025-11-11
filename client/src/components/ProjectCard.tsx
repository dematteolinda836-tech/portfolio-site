import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  delay?: number;
}

export default function ProjectCard({ id, title, description, tags, imageUrl, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group"
    >
      <div className="border border-border rounded-md overflow-hidden hover-elevate active-elevate-2 transition-all">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          {imageUrl && (
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        
        <div className="p-8 space-y-4">
          <h3 className="text-2xl font-semibold" data-testid={`text-project-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {title}
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs uppercase tracking-wider font-light">
                {tag}
              </Badge>
            ))}
          </div>
          
          <p className="text-muted-foreground leading-relaxed" data-testid={`text-project-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
