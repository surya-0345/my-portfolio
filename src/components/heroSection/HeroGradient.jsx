import React from "react";

const HeroGradient = () => {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none select-none">
      {/* Deep Charcoal / Near-Black Background Base */}
      <div className="absolute inset-0 bg-[#080B0A]" />

      {/* Faint Technical Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Radial Mask to Fade Grid Towards Edges */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#080B0A]/80 to-[#080B0A]" />

      {/* Subtle Right Side Emerald/Teal Radial Glow Behind Portrait */}
      <div 
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-60 blur-[130px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(45, 212, 160, 0.16) 0%, rgba(22, 169, 120, 0.05) 50%, transparent 70%)'
        }}
      />

      {/* Very Soft Ambient Lighting Top-Left */}
      <div 
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full opacity-30 blur-[140px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(45, 212, 160, 0.08) 0%, transparent 70%)'
        }}
      />
    </div>
  );
};

export default HeroGradient;

