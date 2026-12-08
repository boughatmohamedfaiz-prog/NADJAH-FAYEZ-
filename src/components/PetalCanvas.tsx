import { useEffect, useRef } from 'react';

interface PetalCanvasProps {
  intensity?: 'subtle' | 'rich';
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swayOffset: number;
  color: string;
}

const PETAL_COLORS = [
  'rgba(158, 27, 50, 0.72)',
  'rgba(122, 18, 40, 0.65)',
  'rgba(205, 62, 86, 0.52)',
  'rgba(223, 192, 134, 0.35)',
];

export function PetalCanvas({
  intensity = 'subtle',
  className = '',
}: PetalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const isMobile = width < 768;
    const count = intensity === 'rich' ? (isMobile ? 22 : 40) : isMobile ? 10 : 18;

    const createPetal = (startAtTop = false): Petal => ({
      x: Math.random() * width,
      y: startAtTop ? -20 - Math.random() * 80 : Math.random() * height,
      size: 6 + Math.random() * 8,
      speedY: 0.45 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.45,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.35 + Math.random() * 0.45,
      swayOffset: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    });

    const petals: Petal[] = Array.from({ length: count }, () => createPetal(false));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick + p.swayOffset) * 0.35;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 24) {
          petals[i] = createPetal(true);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.85,
          -p.size * 0.4,
          p.size * 0.75,
          p.size * 0.7,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.75,
          p.size * 0.7,
          -p.size * 0.85,
          -p.size * 0.4,
          0,
          -p.size
        );
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
