import React, { useRef, useState } from 'react';

interface ElasticDividerProps {
  strokeColor?: string;
  className?: string;
}

export const ElasticDivider: React.FC<ElasticDividerProps> = ({
  strokeColor = 'rgba(255,255,255,0.18)',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [curve, setCurve] = useState({ x: 500, y: 24 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width) * 1000;
    const relY = ((e.clientY - rect.top) / rect.height) * 48;
    const clampedY = Math.max(4, Math.min(44, relY));
    setCurve({ x: relX, y: clampedY });
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setCurve({ x: 500, y: 24 });
  };

  const pathD = `M 0 24 Q ${curve.x} ${curve.y} 1000 24`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-12 -my-5 flex items-center select-none pointer-events-auto ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        <path
          d={pathD}
          fill="none"
          stroke={hovered ? '#F16B0D' : strokeColor}
          strokeWidth={hovered ? 1.5 : 1}
          style={{
            transition: hovered
              ? 'stroke 0.2s ease'
              : 'd 0.7s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.4s ease',
          }}
        />
      </svg>
    </div>
  );
};
