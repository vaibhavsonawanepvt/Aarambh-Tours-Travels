import { useEffect, useRef } from 'react';
import './MouseEffect.css';

const COLORS = ['#ff5e1a', '#6366f1', '#10b981', '#0ea5e9', '#f59e0b'];

function MouseEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId;
    let lastX = null;
    let lastY = null;
    const particles = [];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawn = (x, y, count = 2) => {
      for (let i = 0; i < count; i++) {
        if (particles.length > 75) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          size: 2.5 + Math.random() * 4,
          alpha: 0.85,
          decay: 0.018 + Math.random() * 0.015,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    };

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (lastX !== null) {
        const dist = Math.hypot(x - lastX, y - lastY);
        if (dist > 6) {
          spawn(x, y, dist > 28 ? 3 : 1);
          lastX = x;
          lastY = y;
        }
      } else {
        lastX = x;
        lastY = y;
        spawn(x, y, 2);
      }
    };

    const onClick = (e) => {
      spawn(e.clientX, e.clientY, 10);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.size *= 0.985;

        if (p.alpha <= 0.02 || p.size <= 0.4) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="mouse-canvas" aria-hidden="true" />;
}

export default MouseEffect;
