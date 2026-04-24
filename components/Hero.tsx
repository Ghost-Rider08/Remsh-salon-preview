'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-beige-100">
      {/* Abstract background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-blush-200 rounded-full blur-[100px] opacity-70" />
        <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-gold-400 rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`flex flex-col ${isRtl ? 'lg:pr-8' : 'lg:pl-8'}`}
          >
            <span className="text-gold-600 font-semibold tracking-[0.2em] uppercase text-xs mb-4 block">
              {t.hero.subtitle}
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.1] mb-6 text-charcoal">
              {t.hero.title}
            </h1>
            <p className="text-charcoal-light text-lg mb-8 max-w-lg leading-relaxed">
              {t.hero.description}
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 ${isRtl ? 'sm:space-x-reverse' : ''}`}>
              <a href="#contact" className="inline-flex justify-center items-center px-8 py-4 gold-gradient text-white rounded-full soft-shadow transform transition duration-300 hover:scale-105 active:scale-95 text-xs font-bold uppercase tracking-[0.2em]">
                {t.hero.cta1}
              </a>
              <a href="#services" className="inline-flex justify-center items-center px-8 py-4 glass-card text-charcoal rounded-full soft-shadow transform transition duration-300 hover:scale-105 active:scale-95 text-xs font-bold uppercase tracking-[0.2em]">
                {t.hero.cta2}
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative h-[600px] w-full rounded-[40px] overflow-hidden soft-shadow"
          >
            <Image 
              src="/3.png"
              alt="Remsh Salon Interior" 
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
              priority
            />
            {/* Soft overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent mix-blend-overlay" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
