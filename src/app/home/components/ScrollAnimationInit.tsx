'use client';

import { useEffect } from 'react';

export default function ScrollAnimationInit() {
  useEffect(() => {
    // Image reveals
    const revealImages = () => {
      document.querySelectorAll('.img-reveal').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.88) {
          el.classList.add('revealed');
        }
      });
    };

    // AOS items
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add('is-visible');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    document.querySelectorAll('.aos-item').forEach((el) => observer.observe(el));

    // Initial check
    revealImages();
    window.addEventListener('scroll', revealImages, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealImages);
    };
  }, []);

  return null;
}