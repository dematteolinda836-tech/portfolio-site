import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { generatePortfolioPDF } from "@/lib/pdfGenerator";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  palette: string[];
}

export default function PDFDownload() {
  const { toast } = useToast();
  const { data: projectsData } = useQuery<{ projects: Project[] }>({
    queryKey: ['/data/projects.json'],
  });

  const handleDownload = () => {
    const projects = projectsData?.projects || [];
    
    generatePortfolioPDF({
      name: 'Alex Morgan',
      title: 'Replit Full-Stack Developer',
      bio: 'Specialized in building production-ready web applications on Replit with AI-powered development, PostgreSQL databases, and scalable cloud deployments. Expert in leveraging Replit\'s ecosystem for rapid development and seamless deployment of full-stack solutions.',
      email: 'dematteolinda836@gmail.com',
      projects: projects.map(p => ({
        title: p.title,
        description: p.description,
        tags: p.tags,
      })),
    });

    toast({
      title: "PDF Downloaded",
      description: "Your portfolio one-pager has been generated.",
    });
  };

  return (
    <Button
      variant="outline"
      onClick={handleDownload}
      className="gap-2"
      data-testid="button-download-pdf"
    >
      <Download className="w-4 h-4" />
      <span>Download Portfolio PDF</span>
    </Button>
  );
}
