'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { solutions } from '@/lib/site';

const nav = [
  { href: '/solutions', label: 'Solutions', sub: solutions.map((s) => [`/solutions/${s.slug}`, s.name]) },
  { href: '/manufacturing', label: 'Manufacturing' },
  { href: '/process', label: 'Process' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'Company', sub: [['/about', 'About us'], ['/team', 'Team'], ['/careers', 'Careers']] },
  { href: '/insights', label: 'Insights' },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const scroll = () => setTop(scrollY < 40);
    scroll();
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); document.activeElement?.blur(); } };
    addEventListener('keydown', esc);
    addEventListener('scroll', scroll, { passive: true });
    return () => { removeEventListener('keydown', esc); removeEventListener('scroll', scroll); };
  }, []);
  const on = (n) => path.startsWith(n.href) || n.sub?.some(([h]) => h === path);
  return (
    <header className={top ? 'head top' : 'head'}>
      <div className="wrap head-row">
        <Link href="/" aria-label="Kamla Shree Build, home"><Logo /></Link>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {nav.map((n) => (
            <div key={n.href} className="nav-item">
              <Link href={n.href} className={on(n) ? 'on' : undefined} aria-current={path === n.href ? 'page' : undefined} onClick={(e) => e.currentTarget.blur()}>{n.label}</Link>
              {n.sub && <div className="sub">{n.sub.map(([h, l]) => <Link key={h} href={h} onClick={(e) => e.currentTarget.blur()}>{l}</Link>)}</div>}
            </div>
          ))}
          <Link href="/contact" className="btn small">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
