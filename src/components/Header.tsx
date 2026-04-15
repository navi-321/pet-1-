'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Story', href: '#story' },
    { label: 'Technology', href: '#craft' },
    { label: 'Shop', href: '#shop' },
  ];

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-5 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'nav-scrolled py-4' : 'bg-transparent'
        }`}
      >
        <a href="#" className="flex items-center gap-2.5 group">
          <AppLogo
            size={32}
            text="Lumina"
            iconName="SunIcon"
            className="text-charcoal"
          />
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links?.map((l) => (
            <a
              key={l?.href}
              href={l?.href}
              className={`text-[11px] uppercase tracking-[0.3em] font-medium transition-colors duration-300 ${
                scrolled ? 'text-charcoal hover:text-indigo' : 'text-cream/90 hover:text-cream'
              }`}
            >
              {l?.label}
            </a>
          ))}
          <a
            href="#shop"
            className="btn-accent text-[11px] uppercase tracking-[0.25em] font-semibold px-6 py-2.5 rounded-full"
          >
            Shop Gardens
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden flex flex-col gap-1.5 w-8 items-end group ${
            scrolled ? '' : ''
          }`}
          aria-label="Toggle menu"
        >
          <span
            className={`h-[1.5px] transition-all duration-300 ${
              mobileOpen ? 'w-6 rotate-45 translate-y-[6px]' : 'w-6'
            } ${scrolled ? 'bg-charcoal' : 'bg-cream'}`}
          />
          <span
            className={`h-[1.5px] transition-all duration-300 ${
              mobileOpen ? 'opacity-0 w-0' : 'w-4'
            } ${scrolled ? 'bg-charcoal' : 'bg-cream'}`}
          />
          <span
            className={`h-[1.5px] transition-all duration-300 ${
              mobileOpen ? 'w-6 -rotate-45 -translate-y-[6px]' : 'w-6'
            } ${scrolled ? 'bg-charcoal' : 'bg-cream'}`}
          />
        </button>
      </nav>
      <div
        className={`fixed inset-0 z-40 bg-cream/97 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-10">
          {links?.map((l, i) => (
            <a
              key={l?.href}
              href={l?.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-5xl text-charcoal hover:text-indigo transition-colors duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {l?.label}
            </a>
          ))}
          <a
            href="#shop"
            onClick={() => setMobileOpen(false)}
            className="btn-accent mt-4 text-sm uppercase tracking-[0.25em] font-semibold px-8 py-3.5 rounded-full"
          >
            Shop Gardens
          </a>
        </div>
      </div>
    </>
  );
}