import Image from 'next/image';
import Link from 'next/link';
import { site, stats } from '@/lib/site';

export function Pic({ name, alt = '', sizes = '(max-width: 800px) 100vw, 50vw', priority }) {
  return <Image src={`/images/${name}.webp`} alt={alt} width={1600} height={1000} sizes={sizes} preload={priority} />;
}
export function PageHero({ title, children, image, alt, tone = 'sky' }) {
  return (
    <section className={`phero ${tone}`}>
      <div className="phero-text"><h1>{title}</h1><p>{children}</p></div>
      <div className="phero-pic"><Pic name={image} alt={alt} priority /></div>
    </section>
  );
}
export function SampleNote({ children }) { return site.showSampleNotes ? <p className="note">{children}</p> : null; }
export function Stats() {
  return (
    <section className="wrap band-s">
      <dl className="stats">{stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}{s.unit && <small> {s.unit}</small>}</dd></div>)}</dl>
      <SampleNote>Sample figures, to be replaced with company data.</SampleNote>
    </section>
  );
}
export function ProjectCard({ p }) {
  return (
    <article className="project">
      <Pic name={p.image} alt={p.alt} />
      <div className="project-top"><h3>{p.name}</h3><span>{p.type}, {p.place}, {p.year}</span></div>
      <p>{p.text}</p>
      <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </article>
  );
}
export function CTA({ title = 'Tell us what you need to build', text = 'Share the size, the location and what the building is for. An engineer will read it and come back with questions or a first estimate.', href = '/contact', label = 'Start an enquiry' }) {
  return (
    <section className="cta">
      <div className="wrap cta-row"><div><h2>{title}</h2><p>{text}</p></div><Link className="btn white" href={href}>{label}</Link></div>
    </section>
  );
}
