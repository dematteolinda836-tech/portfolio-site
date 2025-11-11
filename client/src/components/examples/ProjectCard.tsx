import ProjectCard from '../ProjectCard';

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        title="Brand Identity System"
        description="A comprehensive visual identity for a sustainable fashion startup, including logo design, color palette, and brand guidelines."
        tags={["Branding", "Design System", "Visual Identity"]}
        palette={["#2C3E50", "#E74C3C", "#ECF0F1", "#95A5A6"]}
      />
    </div>
  );
}
