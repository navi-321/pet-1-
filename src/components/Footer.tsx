import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-indigo/10 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3">
          <AppLogo size={28} text="Lumina" iconName="SunIcon" className="text-charcoal" />
          <span className="text-[11px] text-charcoal-light uppercase tracking-[0.3em]">
            © 2026 Lumina Gardens
          </span>
        </div>

        <div className="flex items-center gap-8">
          {['Story', 'Technology', 'Shop', 'Growing Guide']?.map((l) => (
            <a
              key={l}
              href="#"
              className="text-[13px] font-medium text-charcoal-light hover:text-charcoal transition-colors duration-200"
            >
              {l}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5 text-[12px] text-charcoal-light">
          <a href="#" className="hover:text-charcoal transition-colors duration-200 font-medium">Privacy</a>
          <span className="text-coral/50">·</span>
          <a href="#" className="hover:text-charcoal transition-colors duration-200 font-medium">Terms</a>
          <span className="text-coral/50">·</span>
          <a href="#" className="hover:text-charcoal transition-colors duration-200 font-medium">Returns</a>
        </div>
      </div>
    </footer>
  );
}