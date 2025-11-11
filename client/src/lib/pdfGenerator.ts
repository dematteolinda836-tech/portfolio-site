import { jsPDF } from 'jspdf';

interface Project {
  title: string;
  description: string;
  tags: string[];
}

interface PDFData {
  name: string;
  title: string;
  bio: string;
  email: string;
  projects: Project[];
}

export function generatePortfolioPDF(data: PDFData) {
  const pdf = new jsPDF('portrait', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;

  pdf.setFont('helvetica', 'normal');
  
  const accentColor = '#2C3E50';
  const lightGray = '#95A5A6';
  
  let y = margin;

  pdf.setFillColor(accentColor);
  pdf.rect(0, 0, pageWidth, 60, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(32);
  pdf.setFont('helvetica', 'light');
  y = 35;
  pdf.text(data.name, margin, y);

  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  y += 10;
  pdf.text(data.title, margin, y);

  y = 80;
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.text('ABOUT', margin, y);

  y += 8;
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  const bioLines = pdf.splitTextToSize(data.bio, contentWidth);
  pdf.text(bioLines, margin, y);
  y += bioLines.length * 5 + 10;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text('SELECTED PROJECTS', margin, y);
  y += 8;

  data.projects.slice(0, 4).forEach((project, index) => {
    if (y > pageHeight - 40) {
      pdf.addPage();
      y = margin;
    }

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.text(project.title, margin, y);
    y += 6;

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.setTextColor(lightGray);
    pdf.text(project.tags.join(' · '), margin, y);
    y += 6;

    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(9);
    const descLines = pdf.splitTextToSize(project.description, contentWidth);
    pdf.text(descLines, margin, y);
    y += descLines.length * 4 + 8;
  });

  if (y > pageHeight - 30) {
    pdf.addPage();
    y = margin;
  }

  pdf.setDrawColor(accentColor);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 8;

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text('CONTACT', margin, y);
  y += 8;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(data.email, margin, y);

  pdf.save('portfolio.pdf');
}
