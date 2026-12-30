'use client';
import Link from 'next/link';
import { useState } from 'react';
import { solutions } from '@/lib/site';
import { Pic } from './blocks';

/* Six bays side by side. The one hovered or focused opens up; on phones they stack as cards. */
export default function SolutionList() {
  const [at, setAt] = useState(0);
  return (
    <ul className="bays">{solutions.map((s, i) => (
      <li key={s.slug} className={i === at ? 'on' : undefined}>
        <Link href={`/solutions/${s.slug}`} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}>
          <Pic name={s.image} sizes="(max-width: 800px) 100vw, 50vw" />
          <h3>{s.name}</h3><p>{s.line}</p>
        </Link>
      </li>))}
    </ul>
  );
}
