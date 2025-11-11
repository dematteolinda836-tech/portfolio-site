import ProjectCard from '../ProjectCard';
import { projectImages } from '@/lib/projectImages';

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        id="1"
        title="SaaS Platform with AI Integration"
        description="Full-stack SaaS built on Replit with AI-powered features, PostgreSQL database, user authentication, and Autoscale deployment."
        tags={["Replit", "Full-Stack", "AI Integration"]}
        imageUrl={projectImages["1"]}
      />
    </div>
  );
}
