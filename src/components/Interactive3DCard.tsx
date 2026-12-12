import { useState, type ReactNode } from 'react';
import { computeTiltRotation } from '../utils/tiltMath';

interface Interactive3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  floatDelayClass?: string;
  enableFloat?: boolean;
  fullHeight?: boolean;
}

export function Interactive3DCard({
  children,
  className = '',
  maxTilt = 8,
  floatDelayClass = '',
  enableFloat = true,
  fullHeight = false,
}: Interactive3DCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isActive, setIsActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt(computeTiltRotation(normX, normY, maxTilt));
  };

  const handlePointerEnter = () => {
    setIsActive(true);
  };

  const handlePointerLeave = () => {
    setIsActive(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      className={`perspective-1000 ${fullHeight ? 'h-full' : ''} ${
        enableFloat && !isActive ? `animate-float-3d ${floatDelayClass}` : ''
      } ${className}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div
        className={`relative transition-transform duration-200 ease-out will-change-transform ${
          fullHeight ? 'h-full' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${isActive ? 1.015 : 1})`,
        }}
      >
        {children}

        {/* Subtle interactive specular sheen overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: isActive ? 0.35 : 0,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.28), transparent 60%)`,
          }}
        />
      </div>
    </div>
  );
}
