import ProjectGrid from '@/components/ProjectGrid';
import { CTA, PageHero, SampleNote } from '@/components/blocks';
export const metadata = { title: 'Projects', description: 'Steel buildings, pipe racks, towers, solar plants and canopies.' };
export default function Page() {
  return (
    <>
      <PageHero title="Work that carries weight" image="piperack" alt="Multi-level steel pipe rack">Warehouses, pipe racks, towers, solar plants and forecourts.</PageHero>
      <section className="wrap band"><ProjectGrid /><SampleNote>Sample projects and images, to be replaced with our own.</SampleNote></section>
      <CTA title="Have something similar in mind?" image="frame" />
    </>
  );
}
