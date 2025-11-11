export default function BackgroundGraphics() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Top right gradient circle */}
      <div 
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-5"
        style={{
          background: 'radial-gradient(circle, hsl(210, 20%, 70%) 0%, transparent 70%)'
        }}
      />
      
      {/* Middle left geometric shape */}
      <div 
        className="absolute top-1/3 -left-20 w-80 h-80 opacity-3"
        style={{
          background: 'linear-gradient(135deg, hsl(210, 20%, 85%) 0%, transparent 70%)',
          clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)'
        }}
      />
      
      {/* Bottom right subtle circle */}
      <div 
        className="absolute bottom-20 right-1/4 w-64 h-64 rounded-full opacity-4"
        style={{
          background: 'radial-gradient(circle, hsl(0, 0%, 70%) 0%, transparent 70%)'
        }}
      />
      
      {/* Small accent circle top left */}
      <div 
        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-5"
        style={{
          background: 'radial-gradient(circle, hsl(210, 20%, 60%) 0%, transparent 70%)'
        }}
      />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(0, 0%, 50%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(0, 0%, 50%) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Subtle diagonal lines */}
      <div 
        className="absolute top-0 right-0 w-full h-full opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 50px,
            hsl(0, 0%, 30%) 50px,
            hsl(0, 0%, 30%) 51px
          )`
        }}
      />
      
      {/* Bottom geometric accent */}
      <div 
        className="absolute -bottom-32 left-1/3 w-72 h-72 opacity-3"
        style={{
          background: 'linear-gradient(45deg, hsl(210, 20%, 80%) 0%, transparent 70%)',
          clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
        }}
      />
    </div>
  );
}
