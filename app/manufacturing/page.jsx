import { CTA, PageHero, Pic, Stats } from '@/components/blocks';
import { certifications } from '@/lib/site';
export const metadata = { title: 'Manufacturing', description: 'How plate becomes a finished, numbered steel building kit.' };
const line = [['Plate in', 'Every plate is checked against its mill certificate and its heat number is recorded.'], ['Cut and drill', 'CNC machines cut plate and drill bolt holes straight from the design model.'], ['Fit and weld', 'Webs and flanges are joined by automatic welding. Connection plates are fitted by hand and checked.'], ['Blast and paint', 'Shot blasting cleans the steel to a measured profile before primer and finish coats go on.'], ['Mark and load', 'Each piece carries its drawing number and is loaded in the order the site will lift it.']];
const checks = [['Incoming steel', 'Mill certificate, dimensions, surface'], ['Welds', 'Visual on all, ultrasonic or magnetic particle where specified'], ['Dimensions', 'Length, camber, hole position against drawing'], ['Coating', 'Film thickness and adhesion'], ['Before dispatch', 'Piece count, marking, packing'], ['Third party', 'Your inspector is welcome at any stage']];
export default function Page() {
  return (
    <>
      <PageHero title="Where plate becomes a building" image="bay" alt="Fabrication bay with overhead cranes and finished steel sections">Design, cutting, welding and painting sit under one roof, so a change on the drawing reaches the shop floor the same day.</PageHero>
      <Stats />
      <div className="gap" />
      <div className="strip"><Pic name="weld" alt="Welders at work on a steel structure" sizes="100vw" /></div>
      <section className="navy band"><div className="wrap"><h2>Down the line</h2><ol className="flow">{line.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol></div></section>
      <section className="skyband band"><div className="wrap split"><div><h2>What gets checked</h2><p>Finding a wrong hole in the plant costs an hour. Finding it twelve metres up costs a day.</p></div><dl className="spec">{checks.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></section>
      <section className="wrap band split"><h2>Tools and standards</h2><dl className="spec"><div><dt>Design software</dt><dd>STAAD.Pro, Tekla Structures, AutoCAD</dd></div><div><dt>Design codes</dt><dd>IS 800, IS 875, IS 1893, with AISC and MBMA on request</dd></div><div><dt>Material</dt><dd>IS 2062 structural steel</dd></div><div><dt>Welding</dt><dd>AWS D1.1 or the relevant IS code</dd></div></dl></section>
      {certifications.length > 0 && <section className="wrap band-end"><h2>Certifications</h2><dl className="spec">{certifications.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.note}</dd></div>)}</dl></section>}
      <CTA title="Come and see the plant" text="The quickest way to judge a fabricator is to stand on the shop floor. Tell us when suits you." />
    </>
  );
}
