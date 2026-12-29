import Link from 'next/link';
import Hero from '@/components/Hero';
import Sizer from '@/components/Sizer';
import { CTA, Pic, ProjectCard, SampleNote, Stats } from '@/components/blocks';
import { process, projects, solutions } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <section className="wrap band">
        <div className="lead"><h2>The building, and what goes inside it</h2><p>Six lines of work under one contract, so the people designing your racking talk to the people designing your frame.</p></div>
        <div className="mosaic">{solutions.map((s) => (
          <Link key={s.slug} href={`/solutions/${s.slug}`}><Pic name={s.image} alt={s.alt} /><h3>{s.name}</h3><p>{s.line}</p></Link>
        ))}</div>
      </section>
      <Sizer />
      <section className="wrap band">
        <div className="lead"><h2>Seven steps, one point of contact</h2><p>You always know which step the job is at, and what you should be holding when it ends.</p></div>
        <ol className="steps">{process.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.get}</p></li>)}</ol>
        <Link className="more" href="/process">How each step works</Link>
      </section>
      <section className="plant">
        <Pic name="factory" alt="Fabrication hall with overhead cranes lifting a red steel beam" sizes="100vw" />
        <div className="plant-text"><h2>The hard work happens before the truck leaves</h2><p>Cutting, welding, blasting and painting are done under a roof, with an inspector at every stage. What reaches your site is a numbered kit that bolts together.</p><Link className="btn white" href="/manufacturing">Inside manufacturing</Link></div>
      </section>
      <section className="wrap band">
        <div className="lead"><h2>Recent work</h2><p>Halls, racks, towers and bridges. Different loads, same discipline.</p></div>
        <div className="grid2">{projects.slice(0, 4).map((p) => <ProjectCard key={p.name} p={p} />)}</div>
        <SampleNote>Sample projects with illustrated images, to be replaced with real ones.</SampleNote>
        <Link className="more" href="/projects">All projects</Link>
      </section>
      <CTA />
    </>
  );
}
