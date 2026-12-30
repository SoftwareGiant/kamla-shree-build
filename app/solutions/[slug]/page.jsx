import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA, PageHero, Pic } from '@/components/blocks';
import { solutions } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) { const { slug } = await params; const s = solutions.find((x) => x.slug === slug); return s ? { title: s.name, description: s.line } : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const i = solutions.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = solutions[i], others = [1, 2, 3].map((k) => solutions[(i + k) % solutions.length]);
  return (
    <>
      <PageHero title={s.name} image={s.image} alt={s.alt}>{s.line}</PageHero>
      <section className="wrap band split"><p className="big">{s.intro}</p><div><h2 className="h3">Where it is used</h2><ul className="tags">{s.uses.map((u) => <li key={u}>{u}</li>)}</ul><Link className="btn" href={`/contact?solution=${s.slug}`}>Ask for a quote</Link></div></section>
      <section className="navy band"><div className="wrap duo"><h2>What you get</h2><div className="points">{s.points.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
      <section className="wrap band split"><h2>Specification</h2><dl className="spec">{s.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
      <section className="wrap band-end"><h2>Often built together</h2><div className="grid3">{others.map((o) => <Link className="tile" key={o.slug} href={`/solutions/${o.slug}`}><Pic name={o.image} alt="" sizes="(max-width: 800px) 100vw, 33vw" /><span><h3>{o.name}</h3></span></Link>)}</div></section>
      <CTA />
    </>
  );
}
