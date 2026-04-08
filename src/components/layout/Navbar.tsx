'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '/writing', label: 'Writing' },
    { href: '/about', label: 'About' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-surface/70 backdrop-blur-[12px]">
      <div className="mx-auto max-w-[800px] px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl text-on-background tracking-tight transition-opacity duration-300 hover:opacity-60"
        >
          Yann Pompon
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-60 ${
                pathname.startsWith(link.href)
                  ? 'text-on-background'
                  : 'text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/search"
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            Search
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="sm:hidden px-6 pb-6 flex flex-col gap-4 bg-surface/70 backdrop-blur-[12px]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-60 ${
                pathname.startsWith(link.href)
                  ? 'text-on-background'
                  : 'text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/search"
            onClick={() => setMenuOpen(false)}
            className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-primary transition-opacity duration-300 hover:opacity-60"
          >
            Search
          </Link>
        </div>
      )}
    </nav>
  );
}
