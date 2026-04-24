import React from 'react';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-beige-100 selection:bg-gold-500/30 selection:text-charcoal flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Services />
          <Testimonials />
          <Gallery />
        </main>
        <Contact />
      </div>
    </LanguageProvider>
  );
}
