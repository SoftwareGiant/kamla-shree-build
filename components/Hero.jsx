'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import SteelScene from './SteelScene';

const stages = ['Foundation', 'Columns', 'Rafters', 'Purlins', 'Roof', 'Walls'];
const REST = 0.77;

export default function Hero() {
  const [p, setP] = useState(0);
  const raf = useRef(0);
  const now = useRef(0);
  const put = (v) => { now.current = v; setP(v); };
  const run = (to, ms) => {
    cancelAnimationFrame(raf.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return put(to);
    const from = now.current; let t0;
    const step = (t) => {
      t0 ??= t; const k = Math.min(1, (t - t0) / ms);
      put(from + (to - from) * k);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  useEffect(() => { run(REST, 5200); return () => cancelAnimationFrame(raf.current); }, []);
  const at = Math.min(5, Math.floor(p * 6 - 0.001));

  return (
    <section className="hero">
      <SteelScene width={34} length={60} height={10} progress={p} margin={0.96} label="3D model of a steel building going up, from foundation to walls" />
      <div className="wrap hero-text">
        <h1>Steel buildings, from first drawing to last bolt</h1>
        <p>Kamla Shree Build designs, fabricates and erects industrial buildings, along with the solar, dock, storage and air systems they need.</p>
        <div className="row"><Link className="btn" href="/contact">Get a quote</Link><Link className="btn line" href="/projects">See projects</Link></div>
      </div>
      <div className="wrap erect">
        <label htmlFor="erect">Drag to build it</label>
        <input id="erect" type="range" min="0" max="100" step="0.5" value={p * 100} style={{ '--p': `${p * 100}%` }}
          aria-valuetext={stages[Math.max(0, at)]}
          onChange={(e) => { cancelAnimationFrame(raf.current); put(e.target.value / 100); }} />
        <div className="stages">{stages.map((s, i) => <button key={s} className={i === at ? 'on' : undefined} onClick={() => run((i + 1) / 6, 900)}>{s}</button>)}</div>
      </div>
    </section>
  );
}
