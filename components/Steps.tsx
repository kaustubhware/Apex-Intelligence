'use client';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { steps } from '@/lib/home';
import { Reveal } from './Motion';

/** Project timeline. The line fills as you scroll. */
export default function Steps({ detail = false }: { detail?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <ol className="steps" ref={ref}>
      <motion.span className="steps-fill" style={{ scaleY: fill }} aria-hidden />
      {steps.map(s => (
        <li key={s.name}>
          <Reveal>
            <span className="when">{s.when}</span>
            <h3>{detail ? `${s.name}: ${s.head.charAt(0).toLowerCase()}${s.head.slice(1)}` : s.head}</h3>
            <p>{s.text}</p>
            {detail && <ul className="outs">{s.out.map(o => <li key={o}>{o}</li>)}</ul>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
