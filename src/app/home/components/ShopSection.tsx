'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const gardens = [
  {
    id: 'lumina-mini',
    name: 'Lumina Mini',
    tagline: 'The countertop herb garden',
    pods: 6,
    dimensions: '16 × 8 × 12 in',
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80",
    imageAlt: 'Compact Lumina Mini with fresh basil, cilantro, and parsley on kitchen counter',
    badge: 'Best for Beginners',
    badgeColor: 'bg-sage/20 text-sage-dark',
    features: ['6 seed pods', 'Auto-water', 'App connected', 'Harvest alerts'],
    forWho: 'Kitchen counters · Fresh herbs · Small spaces',
    price: '$249',
    inStock: true
  },
  {
    id: 'lumina-home',
    name: 'Lumina Home',
    tagline: 'The family salad garden',
    pods: 12,
    dimensions: '28 × 14 × 18 in',
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80",
    imageAlt: 'Mid-size Lumina Home with lettuce, spinach, and leafy greens in modern kitchen',
    badge: 'Most Popular',
    badgeColor: 'bg-coral/15 text-coral-dark',
    features: ['12 seed pods', 'Full spectrum LEDs', 'Nutrient dosing', 'Voice control'],
    forWho: 'Family kitchens · Salad lovers · Daily harvests',
    price: '$449',
    inStock: true
  },
  {
    id: 'lumina-pro',
    name: 'Lumina Pro',
    tagline: 'The indoor farm',
    pods: 24,
    dimensions: '42 × 20 × 24 in',
    image: "https://images.unsplash.com/photo-1516253593875-bd7ba0522546?w=800&q=80",
    imageAlt: 'Large Lumina Pro with variety of vegetables and herbs as indoor farm centerpiece',
    badge: 'Maximum Yield',
    badgeColor: 'bg-indigo/15 text-indigo',
    features: ['24 seed pods', 'Trellis system', 'Climate control', 'Grow log'],
    forWho: 'Dedicated spaces · Meal planning · Year-round growing',
    price: '$799',
    inStock: false
  }
];

export default function ShopSection() {
  const [gardenList, setGardenList] = useState<string[]>([]);

  const toggleGarden = (id: string) => {
    setGardenList((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  return (
    <section id="shop" className="py-28 lg:py-40 px-6 lg:px-12 bg-cream-dark overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-2xl aos-item opacity-0" data-anim="slide-up">
          <p className="text-[10px] uppercase tracking-[0.5em] text-indigo font-semibold mb-4">Choose Your Garden</p>
          <h2 className="font-serif text-display-lg text-charcoal leading-[0.92] mb-5">
            Three sizes. One growing standard.
          </h2>
          <p className="text-base text-charcoal-light leading-relaxed">
            Every Lumina garden ships with a starter seed kit, nutrient solution for three months, and the companion app. The only variable is how much you want to grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gardens.map((garden, i) =>
            <div
              key={garden.id}
              className={`product-card bg-cream rounded-xl overflow-hidden shadow-soft-sm border border-indigo/8 flex flex-col aos-item opacity-0`}
              data-anim="scale"
              style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <AppImage
                  src={garden.image}
                  alt={garden.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className={`text-[9px] uppercase tracking-[0.35em] font-semibold px-3 py-1.5 rounded-full glass-card ${garden.badgeColor}`}>
                    {garden.badge}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass-card`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${garden.inStock ? 'bg-coral sensor-dot' : 'bg-charcoal-light/50'}`} />
                    <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-charcoal">
                      {garden.inStock ? 'In Stock' : 'Pre-order'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col flex-1 p-7">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-serif text-2xl text-charcoal">{garden.name}</h3>
                    <p className="text-xs text-charcoal-light italic font-serif mt-0.5">{garden.tagline}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-xl text-charcoal">{garden.price}</p>
                    <p className="text-[10px] text-charcoal-light">{garden.pods} pods</p>
                  </div>
                </div>

                <p className="text-[10px] uppercase tracking-[0.3em] text-sage font-medium mb-5">{garden.dimensions}</p>

                <p className="text-xs text-charcoal-light mb-5 pb-5 border-b border-indigo/10 leading-relaxed">
                  {garden.forWho}
                </p>

                <div className="flex-1 mb-6">
                  <p className="text-[9px] uppercase tracking-[0.4em] text-charcoal-light font-semibold mb-3">Features</p>
                  <div className="flex flex-wrap gap-2">
                    {garden.features.map((f) =>
                      <span
                        key={f}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-indigo/8 text-indigo font-medium">
                        {f}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => toggleGarden(garden.id)}
                  className={`w-full py-3.5 rounded-full text-sm font-semibold tracking-[0.12em] uppercase transition-all duration-300 ${
                    gardenList.includes(garden.id) ?
                      'bg-charcoal text-cream' : 'btn-primary'}`
                  }>
                  {gardenList.includes(garden.id) ? 'Added to List' : 'Add to Garden List'}
                </button>
              </div>
            </div>
          )}
        </div>

        {gardenList.length > 0 &&
          <div className="mt-10 glass-card rounded-xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-soft-md aos-item opacity-0 is-visible" data-anim="slide-up">
            <div>
              <p className="text-sm font-semibold text-charcoal">
                {gardenList.length} garden{gardenList.length > 1 ? 's' : ''} on your list
              </p>
              <p className="text-xs text-charcoal-light mt-0.5">Ready to checkout or keep exploring</p>
            </div>
            <button className="btn-accent px-7 py-3 rounded-full text-sm font-semibold tracking-[0.12em] uppercase flex-shrink-0">
              View Garden List →
            </button>
          </div>
        }

        <div className="mt-8 text-center aos-item opacity-0 aos-delay-400" data-anim="slide-up">
          <p className="text-sm text-charcoal-light">
            Not sure which size?{' '}
            <button className="text-indigo font-semibold underline underline-offset-4 hover:text-indigo-dark transition-colors">
              Take the Garden Quiz — 3 questions
            </button>
          </p>
        </div>
      </div>
    </section>);
}