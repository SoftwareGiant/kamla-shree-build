'use client';
import { useState } from 'react';
import { projects } from '@/lib/site';
import { ProjectCard } from './blocks';

export default function ProjectGrid() {
  const types = ['All', ...new Set(projects.map((p) => p.type))];
  const [t, setT] = useState('All');
  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects by type">{types.map((x) => <button key={x} aria-pressed={x === t} onClick={() => setT(x)}>{x}</button>)}</div>
      <div className="grid2">{projects.filter((p) => t === 'All' || p.type === t).map((p) => <ProjectCard key={p.name} p={p} />)}</div>
    </>
  );
}
