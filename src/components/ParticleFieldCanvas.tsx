import { useEffect, useRef } from 'react';
import { ParticleMode, ThemeMode } from '../types/blog';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseX: number;
  baseY: number;
  size: number;
  accent: boolean;
  phase: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface ParticleFieldCanvasProps {
  mode: ParticleMode;
  warpTrigger: number;
  theme: ThemeMode;
}

export function ParticleFieldCanvas({ mode, warpTrigger, theme }: ParticleFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<ParticleMode>(mode);
  const themeRef = useRef<ThemeMode>(theme);
  const warpBoostRef = useRef<number>(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (warpTrigger > 0) {
      warpBoostRef.current = 1;
    }
  }, [warpTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cachedBgGradDark: CanvasGradient | null = null;
    let cachedBgGradLight: CanvasGradient | null = null;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const darkGrad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.18,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85,
      );
      darkGrad.addColorStop(0, 'rgba(37, 99, 235, 0.11)');
      darkGrad.addColorStop(0.45, 'rgba(15, 23, 42, 0.05)');
      darkGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
      cachedBgGradDark = darkGrad;

      const lightGrad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.18,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85,
      );
      lightGrad.addColorStop(0, 'rgba(37, 99, 235, 0.08)');
      lightGrad.addColorStop(0.45, 'rgba(14, 165, 233, 0.04)');
      lightGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
      cachedBgGradLight = lightGrad;
    };

    resize();

    const count = width < 768 ? 48 : 88;
    const depth = 900;
    const focalLength = 420;

    const createParticles = (): Particle[] => {
      const list: Particle[] = [];
      const cols = Math.ceil(Math.sqrt(count * (width / Math.max(height, 1))));
      const rows = Math.ceil(count / cols);

      for (let i = 0; i < count; i += 1) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const gridX = ((col + 0.5) / cols - 0.5) * width * 1.15;
        const gridY = ((row + 0.5) / rows - 0.5) * height * 1.15;

        const rx = (Math.random() - 0.5) * width * 1.25;
        const ry = (Math.random() - 0.5) * height * 1.25;

        list.push({
          x: rx,
          y: ry,
          z: Math.random() * depth,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          vz: 0.45 + Math.random() * 0.75,
          baseX: gridX,
          baseY: gridY,
          size: 1.25 + Math.random() * 2.0,
          accent: i % 3 === 0,
          phase: Math.random() * Math.PI * 2,
        });
      }
      return list;
    };

    const particles = createParticles();
    const shockwaves: Shockwave[] = [];
    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      active: false,
    };

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 260,
        alpha: 0.52,
      });
    };

    const onScroll = () => {
      const nextY = window.scrollY;
      scrollVelocity = Math.max(-24, Math.min(24, (nextY - lastScrollY) * 0.25));
      lastScrollY = nextY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let lastTime = 0;
    let tick = 0;

    const renderFrame = (animate: boolean, dtScale = 1) => {
      tick += 0.016 * dtScale;
      scrollVelocity *= 0.88;
      warpBoostRef.current *= 0.88;
      if (warpBoostRef.current < 0.01) warpBoostRef.current = 0;

      ctx.clearRect(0, 0, width, height);

      const isLight = themeRef.current === 'light';
      const activeBgGrad = isLight ? cachedBgGradLight : cachedBgGradDark;
      if (activeBgGrad) {
        ctx.fillStyle = activeBgGrad;
        ctx.fillRect(0, 0, width, height);
      }

      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const activeMode = modeRef.current;
      const warpFactor = warpBoostRef.current;

      const projected: Array<{
        sx: number;
        sy: number;
        prevSx: number;
        prevSy: number;
        alpha: number;
        accent: boolean;
        radius: number;
      }> = [];

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const prevZ = p.z;

        if (animate) {
          if (activeMode === 'orbital') {
            const angle = (0.001 + warpFactor * 0.009) * dtScale;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const nx = p.x * cos - p.y * sin;
            const ny = p.x * sin + p.y * cos;
            p.x = nx + p.vx * dtScale;
            p.y = ny + (p.vy - scrollVelocity * 0.35) * dtScale;
            p.z -= (0.55 + warpFactor * 28) * dtScale;
          } else if (activeMode === 'matrix') {
            const waveX = p.baseX + Math.sin(tick + p.phase) * 28;
            const waveY = p.baseY + Math.cos(tick * 1.15 + p.phase) * 22 - scrollVelocity * 0.3;
            p.x += (waveX - p.x) * 0.055 * dtScale;
            p.y += (waveY - p.y) * 0.055 * dtScale;
            p.z -= (0.42 + warpFactor * 26) * dtScale;
          } else {
            p.x += p.vx * 0.65 * dtScale;
            p.y += (p.vy * 0.65 - scrollVelocity * 0.45) * dtScale;
            p.z -= (p.vz * 3.4 + warpFactor * 34) * dtScale;
          }

          if (p.z <= 24) {
            p.z = depth;
            if (activeMode !== 'matrix') {
              p.x = (Math.random() - 0.5) * width * 1.25;
              p.y = (Math.random() - 0.5) * height * 1.25;
            }
          } else if (p.z > depth) {
            p.z = 30;
          }

          const boundX = width * 0.85;
          const boundY = height * 0.85;
          if (p.x > boundX) p.x = -boundX;
          if (p.x < -boundX) p.x = boundX;
          if (p.y > boundY) p.y = -boundY;
          if (p.y < -boundY) p.y = boundY;
        }

        const scale = focalLength / (focalLength + p.z);
        const prevScale = focalLength / (focalLength + prevZ);
        let sx = centerX + p.x * scale;
        let sy = centerY + p.y * scale;
        const prevSx = centerX + p.x * prevScale;
        const prevSy = centerY + p.y * prevScale;

        if (animate && pointer.active) {
          const dx = pointer.x - sx;
          const dy = pointer.y - sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 32000 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 180) * 1.75;
            p.x += (dx / dist) * force * 0.85;
            p.y += (dy / dist) * force * 0.85;
            sx += (dx / dist) * force * 0.4;
            sy += (dy / dist) * force * 0.4;
          }
        }

        for (let s = 0; s < shockwaves.length; s += 1) {
          const sw = shockwaves[s];
          const dx = sx - sw.x;
          const dy = sy - sw.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - sw.radius) < 30 && dist > 1) {
            p.x += (dx / dist) * 5.8;
            p.y += (dy / dist) * 5.8;
          }
        }

        const depthAlpha = Math.max(0.18, Math.min(0.95, (1 - p.z / depth) * 0.96));
        projected.push({
          sx,
          sy,
          prevSx,
          prevSy,
          alpha: depthAlpha,
          accent: p.accent,
          radius: Math.max(0.85, p.size * scale * 1.55),
        });
      }

      // Batched constellation line rendering (2 stroke passes instead of N^2 strokes)
      const maxLinkDist = activeMode === 'matrix' ? 156 : 134;
      const maxLinkDistSq = maxLinkDist * maxLinkDist;
      ctx.lineWidth = 0.85;

      ctx.beginPath();
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (a.accent || b.accent) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          if (dx * dx + dy * dy < maxLinkDistSq) {
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
          }
        }
      }
      ctx.strokeStyle = isLight ? 'rgba(71, 85, 105, 0.14)' : 'rgba(148, 163, 184, 0.16)';
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          if (!a.accent && !b.accent) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          if (dx * dx + dy * dy < maxLinkDistSq) {
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
          }
        }
      }
      ctx.strokeStyle = isLight ? 'rgba(37, 99, 235, 0.18)' : 'rgba(56, 189, 248, 0.24)';
      ctx.stroke();

      // Batched cursor magnetic links
      if (pointer.active) {
        const cursorRadiusSq = 195 * 195;
        ctx.beginPath();
        for (let i = 0; i < projected.length; i += 1) {
          const p = projected[i];
          const dx = pointer.x - p.sx;
          const dy = pointer.y - p.sy;
          if (dx * dx + dy * dy < cursorRadiusSq) {
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.sx, p.sy);
          }
        }
        ctx.lineWidth = 0.95;
        ctx.strokeStyle = isLight ? 'rgba(37, 99, 235, 0.30)' : 'rgba(59, 130, 246, 0.36)';
        ctx.stroke();
      }

      // Draw warp streaks when switching pages or in pulse mode
      if (warpFactor > 0.08 || activeMode === 'pulse') {
        const trailStretch = activeMode === 'pulse' ? 2.6 : 1 + warpFactor * 6.5;
        ctx.beginPath();
        for (let i = 0; i < projected.length; i += 1) {
          const p = projected[i];
          const tx = p.sx + (p.sx - p.prevSx) * trailStretch;
          const ty = p.sy + (p.sy - p.prevSy) * trailStretch;
          ctx.moveTo(p.sx, p.sy);
          ctx.lineTo(tx, ty);
        }
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = isLight ? 'rgba(37, 99, 235, 0.32)' : 'rgba(56, 189, 248, 0.42)';
        ctx.stroke();
      }

      // Batched particle dots (2 fill passes)
      ctx.beginPath();
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        if (p.accent) continue;
        ctx.moveTo(p.sx + p.radius, p.sy);
        ctx.arc(p.sx, p.sy, p.radius, 0, Math.PI * 2);
      }
      ctx.fillStyle = isLight ? 'rgba(51, 65, 85, 0.48)' : 'rgba(226, 232, 240, 0.68)';
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        if (!p.accent) continue;
        ctx.moveTo(p.sx + p.radius, p.sy);
        ctx.arc(p.sx, p.sy, p.radius, 0, Math.PI * 2);
      }
      ctx.fillStyle = isLight ? 'rgba(37, 99, 235, 0.72)' : 'rgba(56, 189, 248, 0.85)';
      ctx.fill();

      // Shockwave rings
      for (let i = shockwaves.length - 1; i >= 0; i -= 1) {
        const sw = shockwaves[i];
        sw.radius += 8 * dtScale;
        sw.alpha *= 0.92;
        if (sw.radius >= sw.maxRadius || sw.alpha <= 0.015) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = isLight
          ? `rgba(37, 99, 235, ${(sw.alpha * 0.8).toFixed(3)})`
          : `rgba(56, 189, 248, ${sw.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    if (prefersReduced) {
      renderFrame(false, 1);
    } else {
      const targetInterval = 1000 / 32;
      const loop = (now: number) => {
        if (!document.hidden && now - lastTime >= targetInterval) {
          const dtScale = lastTime ? Math.min(2.2, (now - lastTime) / 16.67) : 1;
          lastTime = now;
          renderFrame(true, dtScale);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      renderFrame(true, 1);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="particle-canvas"
      data-mode={mode}
      data-theme={theme}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
