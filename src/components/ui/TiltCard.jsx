import React, { useRef, useState } from 'react';

export default function TiltCard({ children, className = '', isHighlighted = false, maxTilt = 12 }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [sheenStyle, setSheenStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    // Mouse coordinates relative to the card element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize coordinates to ranges -1 to 1 (with respect to center)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const normX = (x - centerX) / centerX;
    const normY = (y - centerY) / centerY;

    // Calculate rotation angles
    const rotX = -normY * maxTilt;
    const rotY = normX * maxTilt;

    // Update state styles instantly on mouse move
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.04, 1.04, 1.04)`,
      transition: 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)', // Smooth real-time update
      borderColor: isHighlighted ? 'rgba(243, 198, 35, 0.7)' : 'rgba(255, 255, 255, 0.25)',
      boxShadow: isHighlighted 
        ? '0 30px 60px rgba(243, 198, 35, 0.25), 0 0 40px rgba(243, 198, 35, 0.15)'
        : '0 30px 60px rgba(0, 0, 0, 0.8), 0 0 25px rgba(255, 255, 255, 0.05)'
    });

    // Tracking glossy specular reflection sheen
    setSheenStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${x}px ${y}px, ${
        isHighlighted ? 'rgba(243, 198, 35, 0.18)' : 'rgba(255, 255, 255, 0.08)'
      } 0%, transparent 65%)`,
      transition: 'opacity 0.2s ease',
    });
  };

  const handleMouseLeave = () => {
    // Reset tilt and sheen back to default with a springy, smooth transition
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Spring snap back
      borderColor: isHighlighted ? 'var(--color-gold)' : 'var(--border-glass)',
      boxShadow: isHighlighted ? '0 15px 30px var(--color-gold-dim)' : 'var(--shadow-premium)'
    });

    setSheenStyle({
      opacity: 0,
      transition: 'opacity 0.6s ease',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-panel ${className}`}
      style={{
        position: 'relative',
        transformStyle: 'preserve-3d', // Critical for Z-axis child popping
        overflow: 'hidden',
        cursor: 'pointer',
        padding: '40px 30px',
        borderWidth: '1px',
        borderStyle: 'solid',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        ...tiltStyle,
      }}
    >
      {/* Specular highlight sheen overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 3,
          ...sheenStyle
        }} 
      />
      
      {/* Highlighting Yellow Crown Tag for Premium Card */}
      {isHighlighted && (
        <div 
          style={{
            position: 'absolute',
            top: 0,
            right: '20px',
            background: 'var(--color-gold)',
            color: '#000',
            fontFamily: 'var(--font-heading)',
            fontSize: '1rem',
            fontStyle: 'italic',
            fontWeight: 'bold',
            padding: '4px 12px',
            borderBottomLeftRadius: '4px',
            borderBottomRightRadius: '4px',
            textTransform: 'uppercase',
            zIndex: 4,
            transform: 'translateZ(25px)' // Extrude tag slightly in 3D
          }}
        >
          Most Popular
        </div>
      )}

      {/* Render children inside container */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}>
        {children}
      </div>
    </div>
  );
}
