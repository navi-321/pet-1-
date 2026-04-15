import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import OriginStorySection from './components/OriginStorySection';
import CraftDetailSection from './components/CraftDetailSection';
import BetaTestersSection from './components/BetaTestersSection';
import ShopSection from './components/ShopSection';
import StickyQuizBar from './components/StickyQuizBar';
import ScrollAnimationInit from './components/ScrollAnimationInit';

export default function HomePage() {
  return (
    <main className="bg-cream overflow-x-hidden">
      <Header />
      <HeroSection />
      <MarqueeSection />
      <OriginStorySection />
      <CraftDetailSection />
      <BetaTestersSection />
      <ShopSection />
      <Footer />
      <StickyQuizBar />
      <ScrollAnimationInit />
    </main>
  );
}