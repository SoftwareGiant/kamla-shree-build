import Link from 'next/link';
import { CTA, PageHero, Pic } from '@/components/blocks';
import { solutions } from '@/lib/site';
export const metadata = { title: 'Solutions', description: 'Steel buildings, solar structures, canopies, dock systems, industrial fans and storage.' };
export default function Page() {
  return (
    <>
      <PageHero title="Six systems that are designed to fit together" image="peb" alt="Finished steel distribution building">Take one, or let us coordinate all of them on the same set of drawings.</PageHero>
      <div className="wrap band">{solutions.map((s) => (
        <section className="alt" key={s.slug}>
          <Link href={`/solutions/${s.slug}`} tabIndex={-1} aria-hidden="true"><Pic name={s.image} /></Link>
          <div><h2>{s.name}</h2><p>{s.line}</p><p className="uses">{s.uses.join(', ')}</p><Link className="more" href={`/solutions/${s.slug}`}>More on {s.name.toLowerCase()}</Link></div>
        </section>))}
      </div>
      <CTA title="Not sure which one you need?" text="Describe the problem instead of the product. We will tell you what fits, including when it is not something we make." />
    </>
  );
}
