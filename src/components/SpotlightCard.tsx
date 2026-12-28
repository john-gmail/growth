import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });

    if (enableTilt) {
      const normX = (px / 100 - 0.5) * 2;
      const normY = (py / 100 - 0.5) * 2;
      setTilt({
        rx: Number((-normY * 3.5).toFixed(2)),
        ry: Number((normX * 3.5).toFixed(2)),
      });
    }
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (enableTilt) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
      }}
      className={`relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/92 shadow-sm transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:border-[#3B82F6]/45 hover:shadow-md dark:border-white/[0.08] dark:bg-[#0B0D13]/92 dark:shadow-none dark:hover:border-[#3B82F6]/40 ${className}`}
    >
      {/* Pointer-tracked radial specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}% ${coords.y}%, var(--spotlight-glow), transparent 60%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
