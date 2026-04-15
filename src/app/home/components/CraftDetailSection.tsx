import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function CraftDetailSection() {
  return (
    <section id="craft" className="py-28 lg:py-40 px-6 lg:px-12 bg-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex justify-end aos-item opacity-0" data-anim="slide-up">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.5em] text-indigo font-semibold mb-3">The Technology</p>
            <div className="w-12 h-px bg-coral ml-auto" />
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
            <div className="aos-item opacity-0" data-anim="slide-right">
              <p className="text-[10px] uppercase tracking-[0.4em] text-sage font-semibold mb-5">Growing System v3</p>
              <h2 className="font-serif text-display-md text-charcoal leading-[0.95] mb-6">
                Fourteen months perfecting the nutrient delivery algorithm.
              </h2>
              <p className="text-base text-charcoal-light leading-relaxed max-w-md">
                Most indoor gardens use timers and guesswork. They flood roots or let them dry out, causing stress that stunts growth. We developed a capacitive sensor array that measures moisture, nutrient density, and root health in real-time. The system adapts every six minutes.
              </p>
            </div>

            <div className="aos-item opacity-0 aos-delay-200" data-anim="slide-right">
              <p className="text-base text-charcoal-light leading-relaxed max-w-md">
                Each pod is injection-molded from post-consumer recycled plastic and sealed with a ceramic coating that prevents algae growth. The light array uses Samsung horticultural LEDs tuned to 450nm and 660nm wavelengths — the exact spectrum plants use for photosynthesis.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-indigo/10 aos-item opacity-0 aos-delay-300" data-anim="slide-right">
              {[
                { label: 'LEDs', detail: 'Samsung LM301H — 2.8 μmol/J efficacy, 50,000 hr lifespan' },
                { label: 'Sensors', detail: 'Capacitive moisture + EC + pH in single probe' },
                { label: 'Pods', detail: 'Recycled ocean plastic, ceramic-coated interior' }
              ]?.map((m) =>
                <div key={m?.label} className="flex gap-4 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-charcoal">{m?.label}</span>
                    <p className="text-sm text-charcoal-light mt-0.5">{m?.detail}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="img-reveal aspect-[4/5] rounded-lg overflow-hidden shadow-soft-lg">
              <AppImage
                src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80"
                alt="Close-up of hydroponic growing system with LED lights and plant pods"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>

            <div className="absolute -top-6 -left-4 md:left-6 glass-card rounded-xl px-5 py-4 shadow-soft-md aos-item opacity-0" data-anim="scale">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-coral/15 flex items-center justify-center">
                  <span className="sensor-dot w-2 h-2 rounded-full bg-coral" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.35em] text-charcoal-light font-medium">Smart Module</p>
                  <p className="text-sm font-semibold text-charcoal">Adjusts light & water automatically</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}