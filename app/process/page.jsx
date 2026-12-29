import { CTA, PageHero } from '@/components/blocks';
import { process } from '@/lib/site';
export const metadata = { title: 'Process', description: 'Seven steps from enquiry to handover.' };
const keep = [['One schedule', 'Design, plant and site work from the same programme, reviewed every week.'], ['A named project manager', 'One person answers your calls from order to handover.'], ['Work that overlaps', 'Foundations are cast while steel is being fabricated.'], ['Safety first', 'Training, protective equipment and lifting plans are in place before the first lift.']];
export default function Page() {
  return (
    <>
      <PageHero title="From enquiry to handover" image="tower" alt="Steel tower frame rising beside a crane" tone="red">Seven steps. Each one ends with something in your hands, so there is never a gap where nobody knows what is happening.</PageHero>
      <section className="wrap band"><ol className="ladder">{process.map((s) => <li key={s.name}><h2>{s.name}</h2><p>{s.text}</p><p className="get"><span>You receive</span>{s.get}</p></li>)}</ol></section>
      <section className="navy band"><div className="wrap"><h2>What keeps it on time</h2><div className="points">{keep.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
      <CTA />
    </>
  );
}
