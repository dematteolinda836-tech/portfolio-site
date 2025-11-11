interface ProjectHeroSVGProps {
  palette: string[];
  className?: string;
}

export default function ProjectHeroSVG({ palette, className = "" }: ProjectHeroSVGProps) {
  const patterns = [
    () => (
      <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill={palette[2] || '#ECF0F1'} />
        <circle cx="100" cy="150" r="80" fill={palette[0] || '#2C3E50'} opacity="0.8" />
        <rect x="200" y="80" width="160" height="140" fill={palette[1] || '#E74C3C'} opacity="0.6" />
        <circle cx="320" cy="100" r="40" fill={palette[3] || '#95A5A6'} opacity="0.7" />
      </svg>
    ),
    () => (
      <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill={palette[2] || '#ECF0F1'} />
        <rect x="0" y="0" width="200" height="300" fill={palette[0] || '#2C3E50'} opacity="0.9" />
        <rect x="200" y="100" width="200" height="100" fill={palette[1] || '#E74C3C'} opacity="0.7" />
        <rect x="80" y="120" width="240" height="60" fill={palette[3] || '#95A5A6'} opacity="0.5" />
      </svg>
    ),
    () => (
      <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="300" fill={palette[2] || '#ECF0F1'} />
        <polygon points="200,50 350,250 50,250" fill={palette[0] || '#2C3E50'} opacity="0.8" />
        <circle cx="200" cy="150" r="60" fill={palette[1] || '#E74C3C'} opacity="0.6" />
        <rect x="140" y="220" width="120" height="40" fill={palette[3] || '#95A5A6'} opacity="0.7" />
      </svg>
    ),
  ];

  const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
  return randomPattern();
}
