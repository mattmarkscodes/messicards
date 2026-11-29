'use client';
import { useEffect, useRef } from 'react';
export function MatrixRain({ enabled }: {
  enabled: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element)
      return;
    const context = element.getContext('2d');
    if (!context)
      return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let drops: number[] = [];
    let width = 0;
    let height = 0;
    const glyphs = '01MESSI10メシアルゼンチンバルセロナ';
    const random = (n: number) => {
      const x = Math.sin(n * 91.17 + 12.8) * 43758.5453;
      return x - Math.floor(x);
    };
    function resize() {
      if (!element || !context)
        return;
      const bounds = element.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      element.width = width * dpr;
      element.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      drops = Array.from({ length: Math.ceil(width / 17) }, (_, i) => random(i) * (height / 17 + 12) - 12);
    }
    function draw(time: number) {
      if (!context)
        return;
      frame = requestAnimationFrame(draw);
      if (time - last < 75)
        return;
      last = time;
      context.fillStyle = 'rgba(3, 9, 6, 0.09)';
      context.fillRect(0, 0, width, height);
      context.font = '13px monospace';
      drops.forEach((drop, i) => {
        const row = Math.floor(drop);
        context.fillStyle = i % 6 === 0 ? '#a4ffbc' : '#287c43';
        context.fillText(glyphs[Math.abs(row * 7 + i * 3) % glyphs.length], i * 17, drop * 17);
        drops[i] = drop * 17 > height + 100 ? -random(i + row) * 30 : drop + 0.5;
      });
    }
    function start() {
      cancelAnimationFrame(frame);
      resize();
      if (enabled && context) {
        context.font = '13px monospace';
        drops.forEach((drop, column) => {
          for (let trail = 0;trail < 10;trail += 1) {
            context.globalAlpha = (1 - trail / 10) * 0.75;
            context.fillStyle = trail === 0 ? '#a4ffbc' : '#318b4b';
            context.fillText(glyphs[(column * 7 + trail * 3) % glyphs.length], column * 17, (drop - trail) * 17);
          }
        });
        context.globalAlpha = 1;
        if (!motion.matches)
          frame = requestAnimationFrame(draw);
      }
    }
    const observer = new ResizeObserver(start);
    observer.observe(element);
    motion.addEventListener('change', start);
    start();
    return () => { observer.disconnect(); motion.removeEventListener('change', start); cancelAnimationFrame(frame); };
  }, [enabled]);
  return <canvas ref={canvas} className="matrix-rain" aria-hidden="true" />;
}
