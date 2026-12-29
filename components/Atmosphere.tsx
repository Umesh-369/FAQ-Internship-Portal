'use client';

import { useEffect, useRef } from 'react';

export default function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sparks = Array.from({length: 105}, () => ({
      x: Math.random() * 1.6 - .8, y: Math.random() * 1.6,
      z: .45 + Math.random() * 1.6, speed: .01 + Math.random() * .035,
    }));
    let frame = 0, visible = false, last = 0, camera = 0, target = 0;
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    });
    resize.observe(canvas);
    function render(ms: number) {
      frame = requestAnimationFrame(render);
      if (ms - last < 32) return;
      last = ms;
      camera += (target - camera) * .06;
      const { width, height } = canvas;
      ctx!.clearRect(0, 0, width, height);
      const time = ms / 1000;
      for (const s of sparks) {
        const x = width * (.67 + (s.x + camera + Math.sin(time * .5 + s.y * 35) * .016) / s.z);
        const y = height * (.5 + (.8 - (s.y + time * s.speed) % 1.6 - window.scrollY / height * .24) / s.z);
        const radius = 1.65 / s.z;
        ctx!.fillStyle = 'rgba(255,181,73,' + (.38 + .25 * Math.sin(time + s.x * 35)) + ')';
        ctx!.beginPath();
        ctx!.ellipse(x, y, radius * .55, radius, .6, 0, 2 * Math.PI);
        ctx!.fill();
      }
    }
    function toggle() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(render);
      else ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; toggle(); });
    observer.observe(canvas);
    const move = (e: PointerEvent) => { target = (.5 - e.clientX / window.innerWidth) * .07; };
    window.addEventListener('pointermove', move);
    reduced.addEventListener('change', toggle);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener('pointermove', move);
      reduced.removeEventListener('change', toggle);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
