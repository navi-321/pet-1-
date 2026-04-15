import React from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
  {
    quote: "Week twelve and my basil is the most fragrant I've ever grown. The auto-harvest alert is a game changer.",
    name: 'Marcus Chen',
    role: 'Urban apartment, San Francisco',
    garden: 'Lumina Mini · Herb setup'
  },
  {
    quote: "My lettuce has never grown faster. I haven't added water in three weeks and it's still perfectly hydrated.",
    name: 'Priya Sharma',
    role: 'Home cook, Austin',
    garden: 'Lumina Home · Salad greens'
  }
];

export default function BetaTestersSection() {
  return (
    <section className="py-28 lg:py-40 px-6 lg:px-12 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 aos-item opacity-0" data-anim="slide-up">
          <p className="text-[10px] uppercase tracking-[0.5em] text-indigo font-semibold mb-3">Beta Program · Month Four</p>
          <div className="w-12 h-px bg-coral" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-20">
          <div className="lg:col-span-7 relative">
            <div className="img-reveal aspect-[16/11] rounded-lg overflow-hidden shadow-soft-lg">
              <AppImage
                src="https://images.unsplash.com/photo-1516253593875-bd7ba0522546?w=1200&q=80"
                alt="Thriving indoor garden at month four showing lush basil, lettuce, and herbs under grow lights"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>

            <div className="absolute bottom-6 left-6 glass-card rounded-xl px-5 py-4 shadow-soft-md aos-item opacity-0" data-anim="scale">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="font-serif text-2xl text-charcoal">4</p>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-charcoal-light">Months</p>
                </div>
                <div className="w-px h-8 bg-indigo/20" />
                <div className="text-center">
                  <p className="font-serif text-2xl text-charcoal">97%</p>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-charcoal-light">Harvest Success</p>
                </div>
                <div className="w-px h-8 bg-indigo/20" />
                <div className="text-center">
                  <p className="font-serif text-2xl text-charcoal">18</p>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-charcoal-light">Beta Gardens</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="aos-item opacity-0" data-anim="slide-left">
              <h2 className="font-serif text-display-md text-charcoal leading-[0.95] mb-6">
                Eighteen homes. Eighteen kitchens.
                <span className="italic font-light text-sage"> All harvesting fresh.</span>
              </h2>
              <p className="text-base text-charcoal-light leading-relaxed">
                Our beta program placed gardens with home cooks, apartment dwellers, and one particularly skeptical product designer. After four months, 97% of beta participants had successful harvests. Zero plants lost to neglect.
              </p>
            </div>

            <div className="space-y-5">
              {testimonials?.map((t, i) =>
                <div
                  key={t?.name}
                  className={`glass-card rounded-xl p-6 shadow-soft-sm aos-item opacity-0 ${i === 1 ? 'aos-delay-200' : ''}`}
                  data-anim="slide-left">
                  <svg className="w-5 h-5 text-coral/40 mb-3" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <p className="text-sm text-charcoal leading-relaxed mb-4 italic font-serif">"{t?.quote}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-charcoal uppercase tracking-[0.2em]">{t?.name}</p>
                      <p className="text-[10px] text-charcoal-light mt-0.5">{t?.role}</p>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-indigo font-semibold bg-indigo/10 px-3 py-1.5 rounded-full">{t?.garden}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);
}