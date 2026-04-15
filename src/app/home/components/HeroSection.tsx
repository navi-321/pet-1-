'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [headlineRef?.current, subRef?.current, ctaRef?.current];
    els?.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(32px)';
      el.style.filter = 'blur(6px)';
      el.style.transition = `opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.25}s, transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${0.4 + i * 0.25}s, filter 1.1s ease ${0.4 + i * 0.25}s`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!el) return;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          el.style.filter = 'blur(0px)';
        });
      });
    });

    const onScroll = () => {
      if (!bgRef?.current) return;
      const progress = Math.min(window.scrollY / 700, 1);
      const blurVal = progress * 16;
      const brightnessVal = 1 - progress * 0.45;
      const scaleVal = 1 + progress * 0.06;
      bgRef.current.style.filter = `blur(${blurVal}px) brightness(${brightnessVal})`;
      bgRef.current.style.transform = `scale(${scaleVal})`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-end pb-24 overflow-hidden">
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
        style={{ transformOrigin: 'center center' }}>
        <AppImage
          src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=1920&q=80"
          alt="Lush indoor garden with herbs and leafy plants in warm sunlight"
          fill
          className="object-cover"
          priority />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-transparent" />
      </div>

      <div className="absolute top-32 right-8 md:right-16 z-10 aos-item opacity-0" data-anim="scale" style={{ animationDelay: '1.2s' }}>
        <div className="glass-card rounded-2xl px-5 py-3.5 flex items-center gap-3 shadow-soft-md">
          <span className="sensor-dot w-2 h-2 rounded-full bg-coral flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal-light font-medium">Water</p>
            <p className="text-lg font-serif text-charcoal leading-none">Optimal</p>
          </div>
          <div className="w-px h-8 bg-indigo/20 mx-1" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal-light font-medium">Light</p>
            <p className="text-lg font-serif text-charcoal leading-none">12 hrs</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div
          ref={subRef}
          className="mb-8 inline-flex items-center gap-3 px-5 py-2 rounded-full bg-cream/15 backdrop-blur-sm border border-cream/20"
          style={{ opacity: 0 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-coral sensor-dot" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-cream/90 font-semibold">
            Automated · Organic · Thriving
          </span>
        </div>

        <h1
          ref={headlineRef}
          className="font-serif text-display-xl text-cream mb-8 leading-[0.88]"
          style={{ opacity: 0 }}>
          Grow fresh greens.<br />
          <span className="italic font-light text-sage">No green thumb needed.</span>
        </h1>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ opacity: 0 }}>
          <a
            href="#shop"
            className="btn-accent px-8 py-4 rounded-full text-sm font-semibold tracking-[0.15em] uppercase shadow-coral-glow">
            Explore Gardens
          </a>
          <a
            href="#story"
            className="flex items-center gap-2.5 text-cream/80 hover:text-cream transition-colors text-sm font-medium">
            <span className="w-8 h-8 rounded-full border border-cream/30 flex items-center justify-center">
              <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3" stroke="currentColor" strokeWidth="1.5">
                <path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Discover the story
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-cream/40 to-transparent animate-pulse" />
      </div>
    </section>);
}