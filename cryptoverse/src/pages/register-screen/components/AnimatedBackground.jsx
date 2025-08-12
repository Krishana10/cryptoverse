import React, { useState, useEffect } from 'react';

const AnimatedBackground = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    generateParticles();
  }, []);

  const generateParticles = () => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles?.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
    setParticles(newParticles);
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 animate-gradient-x"></div>
      {/* Animated Particles */}
      {particles?.map((particle) => (
        <div
          key={particle?.id}
          className="absolute rounded-full bg-primary/20 particle animate-float"
          style={{
            left: `${particle?.x}%`,
            top: `${particle?.y}%`,
            width: `${particle?.size}px`,
            height: `${particle?.size}px`,
            animationDelay: `${particle?.delay}s`,
            animationDuration: `${particle?.duration}s`,
            opacity: particle?.opacity,
          }}
        />
      ))}
      {/* Floating Crypto Icons */}
      <div className="absolute top-20 left-10 w-8 h-8 rounded-full bg-primary/10 animate-float" style={{ animationDelay: '0s' }}>
        <div className="w-full h-full flex items-center justify-center text-primary">₿</div>
      </div>
      <div className="absolute top-40 right-20 w-6 h-6 rounded-full bg-secondary/10 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-full h-full flex items-center justify-center text-secondary text-sm">Ξ</div>
      </div>
      <div className="absolute bottom-32 left-20 w-10 h-10 rounded-full bg-accent/10 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-full h-full flex items-center justify-center text-accent">◊</div>
      </div>
      <div className="absolute bottom-20 right-10 w-7 h-7 rounded-full bg-warning/10 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="w-full h-full flex items-center justify-center text-warning text-sm">₳</div>
      </div>
      {/* Animated Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="var(--color-secondary)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,50 Q25,25 50,50 T100,50"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse-slow"
        />
        <path
          d="M0,80 Q25,60 50,80 T100,80"
          stroke="url(#lineGradient)"
          strokeWidth="1"
          fill="none"
          className="animate-pulse-slow"
          style={{ animationDelay: '1s' }}
        />
      </svg>
    </div>
  );
};

export default AnimatedBackground;