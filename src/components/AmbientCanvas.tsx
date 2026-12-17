import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  celebrationBurstKey: number;
  continuousFireworks?: boolean;
  intenseHearts?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  kind: 'star' | 'heart' | 'spark' | 'confetti';
  life: number;
  maxLife: number;
  rotation: number;
  vRot: number;
}

const PALETTE = ['#f472b6', '#c084fc', '#fbcfe8', '#e9d5ff', '#f9a8d4', '#a855f7'];

export function AmbientCanvas({
  celebrationBurstKey,
  continuousFireworks = false,
  intenseHearts = false,
}: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstParticlesRef = useRef<Particle[]>([]);
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Trigger fireworks + confetti burst whenever key increments
  useEffect(() => {
    if (celebrationBurstKey === 0 || prefersReducedMotion) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const spawnFirework = (cx: number, cy: number) => {
      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 4.4;
        burstParticlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.8 + Math.random() * 2.6,
          alpha: 1,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          kind: i % 7 === 0 ? 'heart' : 'spark',
          life: 0,
          maxLife: 65 + Math.random() * 35,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
        });
      }
    };

    spawnFirework(width * 0.28, height * 0.28);
    window.setTimeout(() => spawnFirework(width * 0.72, height * 0.24), 260);
    window.setTimeout(() => spawnFirework(width * 0.5, height * 0.2), 520);

    // Pink & purple confetti cascade
    for (let i = 0; i < 70; i++) {
      burstParticlesRef.current.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.8 + Math.random() * 2.6,
        size: 5 + Math.random() * 5,
        alpha: 0.95,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        kind: 'confetti',
        life: 0,
        maxLife: 180 + Math.random() * 90,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
      });
    }
  }, [celebrationBurstKey, prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const ambientCount = Math.min(54, Math.max(26, Math.floor(width / 28)));
    const ambient: Particle[] = Array.from({ length: ambientCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.18 - Math.random() * 0.34,
      size: idx % 5 === 0 ? 5.5 : 1.3 + Math.random() * 2.1,
      alpha: 0.2 + Math.random() * 0.45,
      color: PALETTE[idx % PALETTE.length],
      kind: idx % 5 === 0 ? 'heart' : 'star',
      life: Math.random() * 100,
      maxLife: 999999,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.01,
    }));

    const drawHeart = (x: number, y: number, size: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.7, -s * 1.6, 0, -s * 0.6);
      ctx.bezierCurveTo(s * 0.7, -s * 1.6, s * 1.4, -s * 0.4, 0, s);
      ctx.fill();
      ctx.restore();
    };

    let frame = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      frame += 1;

      if (continuousFireworks && !prefersReducedMotion && frame % 95 === 0) {
        const fx = width * (0.18 + Math.random() * 0.64);
        const fy = height * (0.14 + Math.random() * 0.26);
        for (let i = 0; i < 28; i++) {
          const angle = (Math.PI * 2 * i) / 28;
          const speed = 1.1 + Math.random() * 2.7;
          burstParticlesRef.current.push({
            x: fx,
            y: fy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 1.6 + Math.random() * 1.9,
            alpha: 0.9,
            color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            kind: i % 9 === 0 ? 'heart' : 'spark',
            life: 0,
            maxLife: 60 + Math.random() * 25,
            rotation: 0,
            vRot: 0,
          });
        }
      }

      if (intenseHearts && !prefersReducedMotion && frame % 26 === 0) {
        burstParticlesRef.current.push({
          x: width * (0.15 + Math.random() * 0.7),
          y: height - 30,
          vx: (Math.random() - 0.5) * 0.7,
          vy: -0.9 - Math.random() * 0.9,
          size: 6 + Math.random() * 4,
          alpha: 0.75,
          color: Math.random() > 0.4 ? '#f472b6' : '#c084fc',
          kind: 'heart',
          life: 0,
          maxLife: 160,
          rotation: 0,
          vRot: 0,
        });
      }

      // Draw ambient particles
      for (const p of ambient) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.life += 0.03;
          if (p.y < -20) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        const twinkle = p.alpha * (0.7 + 0.3 * Math.sin(p.life));
        if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size, p.color, twinkle * 0.7);
        } else {
          ctx.save();
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Draw burst particles (fireworks + confetti)
      const nextBursts: Particle[] = [];
      for (const b of burstParticlesRef.current) {
        b.life += 1;
        if (b.life >= b.maxLife) continue;
        b.x += b.vx;
        b.y += b.vy;
        if (b.kind === 'spark') {
          b.vy += 0.035;
          b.vx *= 0.985;
        } else if (b.kind === 'confetti') {
          b.vx += Math.sin(b.life * 0.08) * 0.04;
          b.rotation += b.vRot;
        }

        const progress = b.life / b.maxLife;
        const fade = b.alpha * (1 - progress);

        if (b.kind === 'heart') {
          drawHeart(b.x, b.y, b.size, b.color, fade);
        } else if (b.kind === 'confetti') {
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rotation);
          ctx.fillStyle = b.color;
          ctx.fillRect(-b.size * 0.5, -b.size * 0.25, b.size, b.size * 0.5);
          ctx.restore();
        } else {
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        nextBursts.push(b);
      }
      burstParticlesRef.current = nextBursts;

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [continuousFireworks, intenseHearts, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
