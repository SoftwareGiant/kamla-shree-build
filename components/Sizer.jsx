'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Pic } from './blocks';

const dims = [['width', 'Width', 15, 60, 1], ['length', 'Length', 30, 120, 5], ['height', 'Eave height', 6, 16, 0.5]];
const views = [
  ['Finished', 'shed', 'Finished steel building with a clad roof and tall columns'],
  ['Steel frame', 'frame', 'Steel frame of a building before the roof and walls go on'],
  ['Inside', 'hall', 'Bright column-free hall with a polished floor'],
];
const n = (v) => Math.round(v).toLocaleString('en-IN');

export default function Sizer() {
  const [d, setD] = useState({ width: 30, length: 60, height: 8 });
  const [view, setView] = useState(0);
  const area = d.width * d.length;
  const volume = area * (d.height + d.width * 0.03);
  // Rule of thumb only: kg of steel per m² rises with span and height.
  const rate = 17 + d.width * 0.35 + (d.height - 6) * 0.9;
  const t = (area * rate) / 1000;
  return (
    <section className="sizer">
        <div className="sizer-form">
          <h2>Try your building size</h2>
          <p>Set the width, length and height to get the floor area and a rough steel weight. Send us the result and we will take it from there.</p>
          {dims.map(([k, l, min, max, step]) => (
            <div className="slide" key={k}>
              <label htmlFor={`s-${k}`}>{l}</label><output htmlFor={`s-${k}`}>{d[k]} m</output>
              <input id={`s-${k}`} type="range" min={min} max={max} step={step} value={d[k]} style={{ '--p': `${((d[k] - min) / (max - min)) * 100}%` }} onChange={(e) => setD({ ...d, [k]: +e.target.value })} />
            </div>
          ))}
          <p className="note">The steel range is a rule of thumb for a simple single-storey building without cranes. It is not a quotation. Photos show typical buildings, not the size you set.</p>
        </div>
        <div className="sizer-view">
          {views.map(([, name, alt], i) => <div key={name} className={i === view ? 'shot on' : 'shot'} aria-hidden={i !== view}><Pic name={name} alt={alt} sizes="(max-width: 800px) 100vw, 62vw" /></div>)}
          <div className="seg" role="group" aria-label="Photo">{views.map(([label], i) => <button key={label} aria-pressed={i === view} onClick={() => setView(i)}>{label}</button>)}</div>
        </div>
        <dl className="sizer-out">
          <div><dt>Floor area</dt><dd>{n(area)} m²</dd></div>
          <div><dt>Volume</dt><dd>{n(volume)} m³</dd></div>
          <div><dt>Steel, rough guide</dt><dd>{n(t * 0.85)} to {n(t * 1.15)} MT</dd></div>
          <Link className="btn dark" href={`/contact?width=${d.width}&length=${d.length}&height=${d.height}`}>Enquire with this size</Link>
        </dl>
    </section>
  );
}
