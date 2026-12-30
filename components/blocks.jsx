import Image from 'next/image';
import Link from 'next/link';
import { site, stats } from '@/lib/site';

// Local development only: with NEXT_PUBLIC_TEMP_PHOTOS=1 in .env.local, reference photos from
// public/images/temp are shown. Both are git-ignored, so deployed builds never use them.
const temp = process.env.NEXT_PUBLIC_TEMP_PHOTOS === '1';
// Slots that have no stand-in illustration of their own borrow one.
const standIn = { hall: 'fan', weld: 'factory', shop: 'factory', bay: 'factory', shed: 'peb' };

export function Pic({ name, alt = '', sizes = '(max-width: 800px) 100vw, 50vw', priority }) {
  const real = temp || site.realPhotos.includes(name);
  const src = temp ? `/images/temp/${name}.webp` : `/images/${real ? name : standIn[name] ?? name}.webp`;
  return <Image src={src} alt={alt} width={1600} height={1000} className={real ? undefined : 'mono'} sizes={sizes} preload={priority} />;
}
export function PageHero({ title, children, image, alt }) {
  return (
    <section className="phero">
      <Pic name={image} alt={alt} sizes="100vw" priority />
      <div className="wrap"><h1>{title}</h1><p>{children}</p></div>
    </section>
  );
}
export function SampleNote({ children }) { return site.showSampleNotes ? <p className="note">{children}</p> : null; }
export function Stats() {
  return (
    <section className="wrap figures">
      <dl className="stats">{stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}{s.unit && <small> {s.unit}</small>}</dd></div>)}</dl>
      <SampleNote>Sample figures, to be replaced with company data.</SampleNote>
    </section>
  );
}
export function ProjectCard({ p }) {
  return (
    <article className="project">
      <span className="pic"><Pic name={p.image} alt={p.alt} sizes="(max-width: 800px) 100vw, 66vw" /></span>
      <div className="project-top"><h3>{p.name}</h3><span>{p.type}, {p.place}, {p.year}</span></div>
      <div className="project-text"><p>{p.text}</p>
      <dl>{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
    </article>
  );
}
export function CTA({ title = 'Tell us what you need to build', text = 'Share the size, the location and what the building is for. An engineer will read it and come back with questions or a first estimate.', href = '/contact', label = 'Start an enquiry', image = 'piperack' }) {
  return (
    <section className="cta">
      <div className="cta-text"><h2>{title}</h2><p>{text}</p><Link className="btn dark" href={href}>{label}</Link></div>
      <div className="cta-pic"><Pic name={image} sizes="(max-width: 800px) 100vw, 42vw" /></div>
    </section>
  );
}
