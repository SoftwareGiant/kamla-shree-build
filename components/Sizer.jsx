'use client';
import Link from 'next/link';
import { useState } from 'react';
import SteelScene from './SteelScene';

const dims = [['width', 'Width', 15, 60, 1], ['length', 'Length', 30, 120, 5], ['height', 'Eave height', 6, 16, 0.5]];
const n = (v) => Math.round(v).toLocaleString('en-IN');

export default function Sizer() {
  const [d, setD] = useState({ width: 30, length: 60, height: 8 });
  const [clad, setClad] = useState(true);
  const area = d.width * d.length;
  const volume = area * (d.height + d.width * 0.03);
  // Rule of thumb only: kg of steel per m² rises with span and height.
  const rate = 17 + d.width * 0.35 + (d.height - 6) * 0.9;
  const t = (area * rate) / 1000;
  return (
    <section className="sizer">
      <div className="wrap sizer-grid">
        <div className="sizer-form">
          <h2>Try your building size</h2>
          <p>Move the sliders and the frame redraws to scale. Send us the result and we will take it from there.</p>
          {dims.map(([k, l, min, max, step]) => (
            <div className="slide" key={k}>
              <label htmlFor={`s-${k}`}>{l}</label><output htmlFor={`s-${k}`}>{d[k]} m</output>
              <input id={`s-${k}`} type="range" min={min} max={max} step={step} value={d[k]} style={{ '--p': `${((d[k] - min) / (max - min)) * 100}%` }} onChange={(e) => setD({ ...d, [k]: +e.target.value })} />
            </div>
          ))}
          <div className="seg" role="group" aria-label="View"><button aria-pressed={!clad} onClick={() => setClad(false)}>Frame only</button><button aria-pressed={clad} onClick={() => setClad(true)}>With roof and walls</button></div>
        </div>
        <div className="sizer-view">
          <SteelScene {...d} progress={clad ? 1 : 0.666} azimuth={0.72} margin={0.9} fallback="peb" label={`3D model of a building ${d.width} by ${d.length} metres, ${d.height} metres to the eaves`} />
        </div>
        <dl className="sizer-out">
          <div><dt>Floor area</dt><dd>{n(area)} m²</dd></div>
          <div><dt>Volume</dt><dd>{n(volume)} m³</dd></div>
          <div><dt>Steel, rough guide</dt><dd>{n(t * 0.85)} to {n(t * 1.15)} MT</dd></div>
          <Link className="btn" href={`/contact?width=${d.width}&length=${d.length}&height=${d.height}`}>Enquire with this size</Link>
        </dl>
        <p className="note">The steel range is a rule of thumb for a simple single-storey building without cranes. It is not a quotation.</p>
      </div>
    </section>
  );
}
