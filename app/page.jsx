import Link from 'next/link';
import Hero from '@/components/Hero';
import SolutionList from '@/components/SolutionList';
import Sizer from '@/components/Sizer';
import { CTA, Pic, ProjectCard, SampleNote, Stats } from '@/components/blocks';
import { process, projects } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="intro">
        <div className="wrap"><p className="say">We design the frame, cut it in the plant and bolt it together on your site. One team, one contract, one number to call.</p></div>
        <Stats />
      </div>
      <section className="navy band home-bays">
        <div className="wrap lead"><h2>The building, and what goes inside it</h2><p>Six lines of work under one contract, so the people designing your racking talk to the people designing your frame.</p></div>
        <SolutionList />
      </section>
      <Sizer />
      <section className="wrap band">
        <div className="lead"><h2>Seven steps, one point of contact</h2><p>You always know which step the job is at, and what you should be holding when it ends.</p></div>
        <ol className="steps">{process.map((s, i) => <li key={s.name} style={{ '--i': i }}><h3>{s.name}</h3><p>{s.get}</p></li>)}</ol>
        <Link className="more" href="/process">How each step works</Link>
      </section>
      <section className="plant">
        <Pic name="weld" alt="Welding on a steel structure" sizes="100vw" />
        <div className="plant-text"><h2>The hard work happens before the truck leaves</h2><p>Cutting, welding, blasting and painting are done under a roof, with an inspector at every stage. What reaches your site is a numbered kit that bolts together.</p><Link className="btn" href="/manufacturing">Inside manufacturing</Link></div>
      </section>
      <section className="wrap band">
        <div className="lead"><h2>Recent work</h2><p>Pipe racks, towers and halls. Different loads, same discipline.</p></div>
        <div className="grid2 feature">{projects.slice(1, 4).map((p) => <ProjectCard key={p.name} p={p} />)}</div>
        <SampleNote>Sample projects and images, to be replaced with our own.</SampleNote>
        <Link className="more" href="/projects">All projects</Link>
      </section>
      <CTA image="solar" />
    </>
  );
}
