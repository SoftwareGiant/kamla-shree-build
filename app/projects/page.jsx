import ProjectGrid from '@/components/ProjectGrid';
import { CTA, PageHero, SampleNote } from '@/components/blocks';
export const metadata = { title: 'Projects', description: 'Steel buildings, bridges, pipe racks, solar plants and canopies.' };
export default function Page() {
  return (
    <>
      <PageHero title="Work that carries weight" image="bridge" alt="Red steel truss bridge over water">Warehouses, pipe racks, towers, bridges, solar plants and forecourts.</PageHero>
      <section className="wrap band"><ProjectGrid /><SampleNote>Sample projects with illustrated images, to be replaced with real ones.</SampleNote></section>
      <CTA title="Have something similar in mind?" />
    </>
  );
}
