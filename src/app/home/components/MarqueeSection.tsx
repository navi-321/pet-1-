import React from 'react';

const items = [
  { text: 'Auto Watering', italic: false },
  { text: 'Full Spectrum LEDs', italic: true },
  { text: 'Nutrient Tracking', italic: false },
  { text: 'Soil-Free Growing', italic: true },
  { text: 'Harvest Alerts', italic: false },
  { text: 'Organic Pods', italic: true },
  { text: 'Whisper Quiet', italic: false },
  { text: 'Modular Design', italic: true },
];

export default function MarqueeSection() {
  const doubled = [...items, ...items];

  return (
    <div className="py-10 border-y border-indigo/10 overflow-hidden bg-cream-dark">
      <div className="marquee-track flex items-center gap-16">
        {doubled?.map((item, i) => (
          <React.Fragment key={i}>
            <span
              className={`text-2xl md:text-3xl flex-shrink-0 tracking-tight ${
                item?.italic
                  ? 'font-serif italic font-light text-sage'
                  : 'font-serif font-medium text-charcoal/15 uppercase tracking-[0.05em] text-xl'
              }`}
            >
              {item?.text}
            </span>
            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo/20" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}