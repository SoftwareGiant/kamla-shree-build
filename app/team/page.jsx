import { CTA, PageHero, SampleNote } from '@/components/blocks';
import { team } from '@/lib/site';
export const metadata = { title: 'Team', description: 'The people behind Kamla Shree Build.' };
export default function Page() {
  return (
    <>
      <PageHero title="The people behind the steel" image="piperack" alt="Two site engineers beside a tall steel pipe rack" tone="navy">Small enough that you will know who is responsible, organised enough that the work does not wait for them.</PageHero>
      <div className="wrap band">{team.map((g) => (
        <section className="people" key={g.group}><h2>{g.group}</h2><div>{g.people.map((p) => (
          <article key={p.name}><span className="face" aria-hidden="true">{p.name.split(' ').map((w) => w[0]).join('')}</span><h3>{p.name}</h3><b>{p.role}</b><p>{p.text}</p></article>))}</div></section>))}
        <SampleNote>Sample names and roles, to be replaced with the real team.</SampleNote>
      </div>
      <CTA title="Want to join them?" text="We are always glad to hear from engineers, fabricators and site people. Tell us what you do and where you are based." href="/careers" label="See careers" />
    </>
  );
}
