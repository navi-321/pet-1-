import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function OriginStorySection() {
  return (
    <section id="story" className="py-28 lg:py-40 px-6 lg:px-12 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 aos-item opacity-0" data-anim="slide-up">
          <p className="text-[10px] uppercase tracking-[0.5em] text-indigo font-semibold mb-3">Our Beginning</p>
          <div className="w-12 h-px bg-coral" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6 relative">
            <div className="img-reveal aspect-[4/5] rounded-lg overflow-hidden shadow-soft-lg">
              <AppImage
                src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80"
                alt="Designer sketching garden concepts in a sunlit studio with plants nearby"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
            </div>

            <div className="absolute -bottom-6 -right-4 md:right-6 glass-card rounded-xl px-6 py-5 max-w-[200px] shadow-soft-md aos-item opacity-0" data-anim="scale">
              <p className="text-[9px] uppercase tracking-[0.4em] text-indigo font-semibold mb-1">Established</p>
              <p className="font-serif text-2xl text-charcoal">2023</p>
              <p className="text-xs text-charcoal-light mt-1 leading-snug">Brooklyn, New York</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6 pt-12 lg:pt-0 space-y-8">
            <div className="aos-item opacity-0" data-anim="slide-left">
              <h2 className="font-serif text-display-md text-charcoal leading-[0.95] mb-6">
                A product designer who killed every plant she ever owned.
              </h2>
              <p className="text-base text-charcoal-light leading-relaxed max-w-md">
                Elena Vasquez spent a decade designing consumer electronics in Silicon Valley before moving to Brooklyn. She wanted fresh basil on her windowsill. What she found — complicated hydroponic kits, ugly plastic contraptions, endless maintenance — made growing herbs feel like a chemistry experiment.
              </p>
            </div>

            <div className="aos-item opacity-0 aos-delay-200" data-anim="slide-left">
              <p className="text-base text-charcoal-light leading-relaxed max-w-md">
                She started prototyping in her loft in 2023. The vision was simple: a system that waters itself, adjusts its own light, and tells you exactly when to harvest. Twenty months of iteration later, Lumina became the garden that even she couldn't kill.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-indigo/10 aos-item opacity-0 aos-delay-300" data-anim="slide-left">
              {[
                { value: '20', unit: 'months', label: 'Development' },
                { value: '34', unit: 'iterations', label: 'Tested' },
                { value: '3', unit: 'models', label: 'Launched' }
              ]?.map((s) =>
                <div key={s?.label}>
                  <p className="font-serif text-3xl text-charcoal leading-none">
                    {s?.value}
                    <span className="text-sm text-coral font-sans ml-1">{s?.unit}</span>
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal-light mt-1">{s?.label}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);
}