import { useRef, useState } from 'react';
import { Gift, Sparkles, Rotate3d } from 'lucide-react';

/**
 * Lightweight, GPU-accelerated 3D Gift-Shop & Beauty Showcase centerpiece.
 * Renders a 360-degree rotating 3D luxury gift box, orbiting gold ring,
 * and floating interactive cards with pointer-reactive parallax.
 */
export function HeroGiftStage3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [parallax, setParallax] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches ||
      !stageRef.current
    ) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setParallax({ rx: -ny * 14, ry: nx * 18 });
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setParallax({ rx: 0, ry: 0 });
  };

  const cubeSize = 156;
  const half = cubeSize / 2;

  const faceBase =
    'absolute inset-0 border border-[#C5A45B]/65 bg-gradient-to-br from-[#1C1C1C]/95 via-[#151515]/95 to-[#24161B]/95 flex flex-col items-center justify-center backface-visible shadow-[inset_0_0_24px_rgba(197,164,91,0.16)]';

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className="scene-3d relative hidden lg:flex items-center justify-center h-[440px] w-full select-none"
    >
      {/* Interactive parallax group */}
      <div
        style={{
          transform: `rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg)`,
          transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="preserve-3d relative flex items-center justify-center w-full h-full"
      >
        {/* Ambient 360 orbiting gold ring */}
        <div className="animate-orbit-ring pointer-events-none absolute h-80 w-80 rounded-full border border-dashed border-[#C5A45B]/40" />
        <div className="animate-orbit-ring pointer-events-none absolute h-64 w-64 rounded-full border border-[#E9B8C5]/25" />

        {/* Levitating 3D Luxury Gift Box rotating 360 degrees */}
        <div className="animate-float-3d preserve-3d relative flex items-center justify-center">
          {/* 3D Ribbon Bow Topper */}
          <div
            style={{ transform: `translate3d(0, -${half + 14}px, 0)` }}
            className="preserve-3d absolute flex items-center justify-center pointer-events-none"
          >
            <span className="h-5 w-10 rounded-full border-2 border-[#C5A45B] bg-[#791D38]/80 -rotate-12 -mr-1.5" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#C5A45B] z-10 shadow-sm" />
            <span className="h-5 w-10 rounded-full border-2 border-[#C5A45B] bg-[#791D38]/80 rotate-12 -ml-1.5" />
          </div>

          <div
            style={{ width: cubeSize, height: cubeSize }}
            className="animate-spin-360-gift relative"
          >
            {/* Front Face */}
            <div
              style={{ transform: `rotateY(0deg) translateZ(${half}px)` }}
              className={faceBase}
            >
              <span className="pointer-events-none absolute inset-y-0 w-4 bg-[#791D38]/75 border-x border-[#C5A45B]/50" />
              <span className="pointer-events-none absolute inset-x-0 h-4 bg-[#791D38]/75 border-y border-[#C5A45B]/50" />
              <div className="relative z-10 bg-[#151515]/95 border border-[#C5A45B]/70 px-3 py-1.5 text-center">
                <p className="font-brand text-xs font-extrabold tracking-[0.22em] text-white">
                  INSYRAA
                </p>
                <p className="text-[8px] tracking-[0.2em] uppercase text-[#C5A45B] mt-0.5">
                  Gift Edition
                </p>
              </div>
            </div>

            {/* Back Face */}
            <div
              style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
              className={faceBase}
            >
              <span className="pointer-events-none absolute inset-y-0 w-4 bg-[#791D38]/75 border-x border-[#C5A45B]/50" />
              <span className="pointer-events-none absolute inset-x-0 h-4 bg-[#791D38]/75 border-y border-[#C5A45B]/50" />
              <div className="relative z-10 bg-[#151515]/95 border border-[#C5A45B]/70 p-2.5">
                <Gift className="h-6 w-6 text-[#C5A45B]" />
              </div>
            </div>

            {/* Right Face */}
            <div
              style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
              className={faceBase}
            >
              <span className="pointer-events-none absolute inset-y-0 w-4 bg-[#791D38]/75 border-x border-[#C5A45B]/50" />
              <span className="pointer-events-none absolute inset-x-0 h-4 bg-[#791D38]/75 border-y border-[#C5A45B]/50" />
              <div className="relative z-10 bg-[#151515]/95 border border-[#C5A45B]/70 px-2.5 py-1">
                <span className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#E9B8C5]">
                  Curated
                </span>
              </div>
            </div>

            {/* Left Face */}
            <div
              style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
              className={faceBase}
            >
              <span className="pointer-events-none absolute inset-y-0 w-4 bg-[#791D38]/75 border-x border-[#C5A45B]/50" />
              <span className="pointer-events-none absolute inset-x-0 h-4 bg-[#791D38]/75 border-y border-[#C5A45B]/50" />
              <div className="relative z-10 bg-[#151515]/95 border border-[#C5A45B]/70 px-2.5 py-1">
                <span className="text-[9px] font-semibold tracking-[0.22em] uppercase text-[#C5A45B]">
                  360° Box
                </span>
              </div>
            </div>

            {/* Top Face */}
            <div
              style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
              className="absolute inset-0 border border-[#C5A45B]/80 bg-[#1B1B1B] flex items-center justify-center"
            >
              <span className="pointer-events-none absolute inset-y-0 w-4 bg-[#C5A45B]/75" />
              <span className="pointer-events-none absolute inset-x-0 h-4 bg-[#C5A45B]/75" />
            </div>

            {/* Bottom Face */}
            <div
              style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
              className="absolute inset-0 border border-[#C5A45B]/45 bg-[#111111]"
            />
          </div>
        </div>

        {/* Floating Satellite Card 1: Gift Hampers */}
        <div
          style={{ transform: 'translate3d(-155px, -110px, 50px)' }}
          className="animate-float-3d-alt preserve-3d absolute border border-[#C5A45B]/55 bg-[#151515]/88 backdrop-blur-sm px-4 py-3 shadow-xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 bg-[#791D38] text-[#C5A45B] flex items-center justify-center border border-[#C5A45B]/40">
              <Gift className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C5A45B]">
                Gift Atelier
              </p>
              <p className="text-xs font-medium text-white">Luxury Hampers</p>
            </div>
          </div>
        </div>

        {/* Floating Satellite Card 2: Beauty & Cosmetics */}
        <div
          style={{ transform: 'translate3d(150px, 95px, 60px)' }}
          className="animate-float-3d-alt preserve-3d absolute border border-[#C5A45B]/55 bg-[#151515]/88 backdrop-blur-sm px-4 py-3 shadow-xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 bg-[#C5A45B] text-[#151515] flex items-center justify-center">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E9B8C5]">
                Wholesale &amp; Retail
              </p>
              <p className="text-xs font-medium text-white">Cosmetics &amp; Care</p>
            </div>
          </div>
        </div>

        {/* Floating Interactive Hint Pill */}
        <div
          style={{ transform: 'translate3d(0px, 165px, 40px)' }}
          className="preserve-3d absolute inline-flex items-center gap-2 border border-white/20 bg-[#151515]/80 px-3.5 py-1.5 text-[10px] tracking-[0.18em] uppercase text-[#F7F1E8]/80"
        >
          <Rotate3d className="h-3.5 w-3.5 text-[#C5A45B]" />
          <span>Interactive 360° Gift Showcase</span>
        </div>
      </div>
    </div>
  );
}
