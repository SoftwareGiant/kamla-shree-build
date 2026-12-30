import Link from 'next/link';
import { CTA, PageHero, Pic } from '@/components/blocks';
import { solutions } from '@/lib/site';
export const metadata = { title: 'Solutions', description: 'Steel buildings, solar structures, canopies, dock systems, industrial fans and storage.' };
export default function Page() {
  return (
    <>
      <PageHero title="Six systems that are designed to fit together" image="hall" alt="Bright column-free steel hall">Take one, or let us coordinate all of them on the same set of drawings.</PageHero>
      <div className="mosaic">{solutions.map((s) => (
        <Link key={s.slug} href={`/solutions/${s.slug}`}><Pic name={s.image} sizes="(max-width: 800px) 100vw, 60vw" /><div><h2>{s.name}</h2><p>{s.line}</p></div></Link>))}
      </div>
      <CTA title="Not sure which one you need?" text="Describe the problem instead of the product. We will tell you what fits, including when it is not something we make." />
    </>
  );
}
