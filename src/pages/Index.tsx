import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { EventsSection } from '@/components/EventsSection';
import { WorldMap } from '@/components/WorldMap';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <EventsSection />
        <WorldMap />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
