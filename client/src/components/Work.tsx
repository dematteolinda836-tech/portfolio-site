import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { useQuery } from "@tanstack/react-query";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  palette: string[];
}

export default function Work() {
  const { data: projectsData, isLoading } = useQuery<{ projects: Project[] }>({
    queryKey: ['/data/projects.json'],
  });

  const projects = projectsData?.projects || [];

  return (
    <section className="py-32 px-8 border-t border-border" id="work">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-light">
            Selected Work
          </p>
          <h2 className="text-5xl md:text-6xl font-light leading-tight mb-16 max-w-3xl">
            Projects that blend form and function
          </h2>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border border-border rounded-md overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-muted" />
                <div className="p-8 space-y-4">
                  <div className="h-6 bg-muted rounded w-3/4" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                palette={project.palette}
                delay={index * 0.1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
