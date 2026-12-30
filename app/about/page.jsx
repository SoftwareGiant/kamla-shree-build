import Link from 'next/link';
import { CTA, PageHero, Pic, Stats } from '@/components/blocks';
export const metadata = { title: 'About us', description: 'A steel building company that designs, makes and erects.' };
const why = [['Faster start', 'Fabrication and foundations run side by side.'], ['Less work on site', 'Bolted joints mean fewer people, less welding and less weather risk.'], ['Known materials', 'Steel is traceable from mill certificate to finished frame.'], ['One responsibility', 'Design, plant and erection answer to the same person.'], ['Lower waste', 'Plate is nested by software, and offcuts go back to be melted and used again.'], ['Built for the climate', 'Insulation, daylight panels and solar-ready roofs are considered from the start.']];
export default function Page() {
  return (
    <>
      <PageHero title="We build in steel, and we see it through" image="shed" alt="Tall open-sided steel building">Kamla Shree Build brings engineers, fabricators and erectors together in one company.</PageHero>
      <section className="wrap band split"><h2>Why one team matters</h2><div className="prose"><p>Industrial buildings usually go wrong at the joins: between the designer and the fabricator, or the fabricator and the site. A hole is off by ten millimetres, and three companies spend a week deciding whose fault it is.</p><p>We keep those joins inside one company. The engineer who sized the rafter can walk to the machine that cuts it, and can pick up the phone to the crew that lifts it.</p><p>Our name comes from the lotus, kamal, which stands straight whatever it grows in. Our mark draws it in steel, with a portal frame at its centre.</p></div></section>
      <Stats />
      <div className="gap" />
      <section className="navy count"><div className="count-pic"><Pic name="shop" sizes="(max-width: 800px) 100vw, 42vw" /></div><div className="count-text"><h2>What clients can count on</h2><div className="points">{why.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
      <section className="grid2 tiles"><Link className="tile" href="/team"><Pic name="hall" alt="" /><span><h3>Meet the team</h3><p>The people who run design, plant and site.</p></span></Link><Link className="tile" href="/careers"><Pic name="weld" alt="" /><span><h3>Work with us</h3><p>Openings for engineers, fabricators and site crews.</p></span></Link></section>
      <CTA />
    </>
  );
}
