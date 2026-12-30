import Link from 'next/link';
import Logo from './Logo';
import { site, solutions } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div><Logo /><p>Steel buildings and the systems that go inside them, designed, made and erected by one team.</p></div>
        <div><h2>Solutions</h2>{solutions.map((s) => <Link key={s.slug} href={`/solutions/${s.slug}`}>{s.name}</Link>)}</div>
        <div><h2>Company</h2>{[['about', 'About us'], ['team', 'Team'], ['careers', 'Careers'], ['manufacturing', 'Manufacturing'], ['process', 'Process'], ['projects', 'Projects'], ['insights', 'Insights']].map(([h, l]) => <Link key={h} href={`/${h}`}>{l}</Link>)}</div>
        <div><h2>Contact</h2><a href={`mailto:${site.email}`}>{site.email}</a><span>{site.phone}</span><address>{site.address.map((a) => <span key={a}>{a}</span>)}</address></div>
      </div>
      <div className="wrap foot-end">© {new Date().getFullYear()} {site.name}</div>
      <div className="foot-name" aria-hidden="true">{site.name}</div>
    </footer>
  );
}
