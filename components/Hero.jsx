'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Pic } from './blocks';

const slides = [
  ['frame', 'Steel frames', 'Steel frame of a large building against a bright sky'],
  ['piperack', 'Pipe racks', 'Multi-level steel pipe rack in evening light'],
  ['shed', 'Open sheds', 'Tall open-sided steel building'],
  ['hall', 'Clear-span halls', 'Bright column-free steel hall'],
];

/* Moves on when the yellow bar fills (its CSS animation ends). Pausing stops the bar, and with it the slides.
   With reduced motion there is no bar animation, so the first photo stays until someone picks another. */
export default function Hero() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <section className={paused ? 'hero paused' : 'hero'}>
      {slides.map(([name, , alt], i) => (i === 0 || ready) && <div key={name} className={i === at ? 'slide-pic on' : 'slide-pic'} aria-hidden={i !== at}><Pic name={name} alt={alt} sizes="100vw" priority={i === 0} /></div>)}
      <div className="wrap hero-text">
        <h1>Steel buildings, designed, made and erected by one team</h1>
        <div><p>Factories, warehouses and heavy structures, along with the solar, dock, storage and air systems they need.</p>
          <div className="row"><Link className="btn" href="/contact">Get a quote</Link><Link className="btn line" href="/projects">See projects</Link></div></div>
        <div className="hero-nav" role="group" aria-label="Photos">
          {slides.map(([name, label], i) => <button key={name} aria-pressed={i === at} onClick={() => setAt(i)}><i onAnimationEnd={() => setAt((i + 1) % slides.length)} /><span>{label}</span></button>)}
          <button className="hold" onClick={() => setPaused(!paused)}><span>{paused ? 'Play' : 'Pause'}</span></button>
        </div>
      </div>
    </section>
  );
}
