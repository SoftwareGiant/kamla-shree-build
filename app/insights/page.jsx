import Link from 'next/link';
import { CTA, Pic } from '@/components/blocks';
import { articles } from '@/lib/site';
export const metadata = { title: 'Insights', description: 'Plain guides to buying and planning steel buildings.' };
export default function Page() {
  return (
    <>
      <section className="wrap band"><div className="lead"><h1>Read this before you order steel</h1><p>Short guides to the decisions that are cheap on paper and expensive on site.</p></div>
        <div className="articles">{articles.map((a) => <Link key={a.slug} href={`/insights/${a.slug}`}><span className="pic"><Pic name={a.image} alt={a.alt} /></span><span className="kind">{a.kind}</span><h2>{a.title}</h2><p>{a.summary}</p></Link>)}</div></section>
      <CTA />
    </>
  );
}
