'use client';

import { useEffect, useRef } from 'react';

export default function AmbientMotion() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const context = canvas.getContext('2d');
    if (!context) {
      console.error('Unable to initialize the home animation.');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = ['#d00060', '#f4a91d', '#4b8fe5', '#40bbd5'];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let pointer = null;
    let particles = [];

    function resize() {
      const bounds = hero.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: 28 }, (_, index) => ({
        x: ((index * 0.61803398875) % 1) * width,
        y: ((index * 0.41421356237 + 0.12) % 1) * height,
        radius: 2 + (index % 3),
        phase: index * 1.7,
        color: colors[index % colors.length],
      }));
    }

    function draw(time) {
      context.clearRect(0, 0, width, height);
      const t = time * 0.001;

      colors.forEach((color, index) => {
        const baseY = height * (0.67 + index * 0.035);
        const wave = Math.sin(t * 0.45 + index) * 28;
        context.beginPath();
        context.moveTo(-60, baseY);
        context.bezierCurveTo(width * 0.22, baseY - 125 + wave, width * 0.62, baseY + 110 - wave, width + 60, baseY - 65);
        context.strokeStyle = color;
        context.globalAlpha = 0.18;
        context.lineWidth = 2.5;
        context.stroke();
      });

      particles.forEach((particle) => {
        const driftX = Math.sin(t * 0.7 + particle.phase) * 15;
        const driftY = Math.cos(t * 0.8 + particle.phase) * 18;
        let x = particle.x + driftX;
        let y = particle.y + driftY;
        if (pointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && distance < 180) {
            const push = (1 - distance / 180) * 55;
            x += dx / distance * push;
            y += dy / distance * push;
          }
        }
        context.beginPath();
        context.fillStyle = particle.color;
        context.globalAlpha = 0.5;
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      if (pointer) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        glow.addColorStop(0, 'rgba(242, 119, 163, 0.22)');
        glow.addColorStop(0.55, 'rgba(255, 190, 65, 0.09)');
        glow.addColorStop(1, 'rgba(255, 190, 65, 0)');
        context.globalAlpha = 1;
        context.fillStyle = glow;
        context.fillRect(pointer.x - 150, pointer.y - 150, 300, 300);
      }

      context.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }

    function updateAnimation() {
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
      if (visible && !document.hidden && !reducedMotion.matches) {
        frame = requestAnimationFrame(draw);
      }
    }

    function movePointer(event) {
      if (event.pointerType !== 'mouse') return;
      const bounds = hero.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    function clearPointer() {
      pointer = null;
    }

    function handleResize() {
      resize();
      updateAnimation();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });

    resize();
    observer.observe(hero);
    window.addEventListener('resize', handleResize);
    hero.addEventListener('pointermove', movePointer, { passive: true });
    hero.addEventListener('pointerleave', clearPointer);
    document.addEventListener('visibilitychange', updateAnimation);
    reducedMotion.addEventListener('change', updateAnimation);
    updateAnimation();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      hero.removeEventListener('pointermove', movePointer);
      hero.removeEventListener('pointerleave', clearPointer);
      document.removeEventListener('visibilitychange', updateAnimation);
      reducedMotion.removeEventListener('change', updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-motion" aria-hidden="true" />;
}
