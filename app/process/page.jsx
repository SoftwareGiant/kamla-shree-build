import { CTA, PageHero, Pic } from '@/components/blocks';
import { process } from '@/lib/site';
export const metadata = { title: 'Process', description: 'Seven steps from enquiry to handover.' };
// One photo per step, in the order of `process` in lib/site.js
const pics = ['shed', 'tower', 'hall', 'weld', 'dock', 'frame', 'peb'];
const keep = [['One schedule', 'Design, plant and site work from the same programme, reviewed every week.'], ['A named project manager', 'One person answers your calls from order to handover.'], ['Work that overlaps', 'Foundations are cast while steel is being fabricated.'], ['Safety first', 'Training, protective equipment and lifting plans are in place before the first lift.']];
export default function Page() {
  return (
    <>
      <PageHero title="From enquiry to handover" image="shop" alt="Fabricated steel sections laid out in the workshop">Seven steps. Each one ends with something in your hands, so there is never a gap where nobody knows what is happening.</PageHero>
      <ol className="stack">{process.map((s, i) => (
        <li key={s.name} style={{ '--i': i }}>
          <div className="stack-pic"><Pic name={pics[i]} sizes="(max-width: 800px) 100vw, 58vw" /></div>
          <div className="stack-text"><span>Step {i + 1} of {process.length}</span><h2>{s.name}</h2><p>{s.text}</p><p className="get"><span>You receive</span>{s.get}</p></div>
        </li>))}
      </ol>
      <section className="navy band"><div className="wrap duo"><h2>What keeps it on time</h2><div className="points">{keep.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
      <CTA />
    </>
  );
}
