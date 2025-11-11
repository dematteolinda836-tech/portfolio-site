import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { projectImages } from "@/lib/projectImages";

interface Project {
  id: string;
  title: string;
  palette: string[];
}

export default function MosaicGallery() {
  const { data: projectsData, isLoading } = useQuery<{ projects: Project[] }>({
    queryKey: ['/data/projects.json'],
  });

  const projects = projectsData?.projects || [];

  const gridPattern = [
    'md:col-span-2',
    'md:col-span-1',
    'md:col-span-1',
    'md:col-span-1',
    'md:col-span-1',
    'md:col-span-2',
  ];

  return (
    <section className="py-32 px-8 border-t border-border" id="gallery">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-light">
            Visual Gallery
          </p>
          <h2 className="text-5xl md:text-6xl font-light leading-tight mb-16">
            A glimpse into the creative process
          </h2>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-4 auto-rows-[200px]">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`bg-muted rounded-md animate-pulse ${gridPattern[i - 1]}`}
              />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 auto-rows-[200px]">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`group relative overflow-hidden rounded-md hover-elevate ${gridPattern[index % gridPattern.length]}`}
              >
                {projectImages[project.id] && (
                  <img 
                    src={projectImages[project.id]} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-light px-4 text-center">
                    {project.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
