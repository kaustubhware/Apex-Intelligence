'use client';
import { useEffect, useRef, useState } from 'react';

/** Fades content up once when it scrolls into view. Content stays visible without JavaScript. */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/** Counts up once on first view. The real number is in the HTML from the start. */
export function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300);
        setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current!);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/** Folding ribbons, drawn on a canvas. Stops when off screen. */
export function Ribbons({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const c = cv.getContext('2d');
    if (!c) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, seen = false, last = 0;
    const css = getComputedStyle(cv);
    const px = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    // Turns any CSS colour from colors.css into red, green and blue numbers.
    const rgb = (name: string) => {
      px.clearRect(0, 0, 1, 1);
      px.fillStyle = css.getPropertyValue(name).trim();
      px.fillRect(0, 0, 1, 1);
      return Array.from(px.getImageData(0, 0, 1, 1).data.slice(0, 3));
    };
    const main = rgb('--ribbon-main');
    const stops = [rgb('--ribbon-edge'), main, main, main, main];
    const tint = (p: number, a: number) => {
      const x = p * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), f = x - i;
      return `rgba(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f)).join(',')},${a})`;
    };
    const draw = (ms: number) => {
      const t = ms / 5200;
      c.clearRect(0, 0, w, h);
      const N = 64, step = Math.max(12, w / 60);
      for (let s = 0; s < 2; s++) {
        for (let i = 0; i < N; i++) {
          const p = i / (N - 1);
          c.beginPath();
          for (let x = -step; x <= w + step; x += step) {
            const u = x / w;
            const fold = Math.sin(u * 4.2 + t + s * 2.1 + p * 1.7);
            const y = h * (0.5 + s * 0.12) + Math.sin(u * 2.6 - t * 0.7 + s * 1.6) * h * 0.24 + (p - 0.5) * h * 0.62 * fold + Math.sin(u * 7 + t * 1.3 + p * 3) * h * 0.025;
            if (x < 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.strokeStyle = tint(s ? 1 - p : p, 0.3 + 0.35 * Math.sin(p * Math.PI));
          c.lineWidth = 1.4;
          c.stroke();
        }
      }
    };
    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (ms - last < 32) return;
      last = ms;
      draw(ms);
    };
    const size = () => {
      const r = Math.min(1.5, devicePixelRatio || 1);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * r; cv.height = h * r;
      c.setTransform(r, 0, 0, r, 0, 0);
      draw(last || 9000);
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      if (still || e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (seen) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={`ribbons ${className}`} aria-hidden />;
}
