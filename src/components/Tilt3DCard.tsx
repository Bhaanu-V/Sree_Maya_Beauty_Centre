import { useRef, useState, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Lightweight GPU-accelerated 3D perspective tilt wrapper.
 * Automatically disables tilt on touch devices and prefers-reduced-motion.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [transformStyle, setTransformStyle] = useState(
    'rotateX(0deg) rotateY(0deg) translateZ(0px)'
  );

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rotateY = (x * maxTilt * 2).toFixed(2);
      const rotateX = (-y * maxTilt * 2).toFixed(2);
      setTransformStyle(
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`
      );
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setTransformStyle('rotateX(0deg) rotateY(0deg) translateZ(0px)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`card-3d-wrap ${className}`}
    >
      <div
        style={{ transform: transformStyle }}
        className="card-3d-surface h-full w-full flex flex-col"
      >
        {children}
      </div>
    </div>
  );
}
