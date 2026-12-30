import { PageHero, Pic } from '@/components/blocks';
import { site } from '@/lib/site';
export const metadata = { title: 'Careers', description: 'Work in design, fabrication and site teams.' };
const values = [['Safety comes first', 'Anyone can stop a lift. Nobody has to explain themselves for doing it.'], ['Own your work', 'You see your drawing cut, welded and standing.'], ['Keep learning', 'New machines and codes come with time set aside to learn them.'], ['Fair and clear', 'Expectations, pay and progress are discussed openly.']];
const teams = [['Design', 'Structural engineers, detailers, estimators'], ['Plant', 'Fitters, welders, machine operators, painters'], ['Site', 'Erection supervisors, riggers, safety officers'], ['Office', 'Projects, purchasing, sales, accounts']];
export default function Page() {
  return (
    <>
      <PageHero title="Build things you can point at" image="weld" alt="Welding on a steel structure">Some jobs disappear when you close the laptop. This one is still standing when you drive past it years later.</PageHero>
      <section className="wrap band"><h2>How we work</h2><div className="points dark">{values.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></section>
      <div className="strip"><Pic name="shop" alt="Workshop floor with steel sections and overhead cranes" sizes="100vw" /></div>
      <section className="skyband band"><div className="wrap split"><div><h2>Where you could fit</h2><p>Send your CV with the team you are interested in and where you are based.</p><a className="btn" href={`mailto:${site.careersEmail}?subject=Job%20application`}>Email your CV</a></div><dl className="spec">{teams.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></section>
    </>
  );
}
