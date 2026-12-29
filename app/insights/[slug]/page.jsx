import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTA, PageHero } from '@/components/blocks';
import { articles } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) { const { slug } = await params; const a = articles.find((x) => x.slug === slug); return a ? { title: a.title, description: a.summary } : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <article><PageHero title={a.title} image={a.image} alt={a.alt}>{a.summary}</PageHero>
        <div className="wrap band story">{a.body.map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>)}<Link className="more" href="/insights">All insights</Link></div></article>
      <CTA />
    </>
  );
}
