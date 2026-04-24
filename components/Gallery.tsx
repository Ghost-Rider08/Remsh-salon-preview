'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function Gallery() {
  const { t, isRtl } = useLanguage();

  const images = [
    "/salon2.png",
    "/4.png",
    "/5.png",
    "/6.png",
    "/7.png",
  ];

  return (
    <section id="gallery" className="py-24 bg-beige-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-gold-600 uppercase tracking-widest text-xs font-semibold mb-4 block">
              {t.gallery.tag}
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              {t.gallery.title}
            </h2>
          </div>
          <a href="#contact" className="hidden md:inline-block border-b border-charcoal text-charcoal uppercase tracking-widest text-xs font-semibold pb-1 hover:text-gold-600 hover:border-gold-600 transition-colors">
            {t.nav.book}
          </a>
        </div>

        {/* Masonry-like grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-2 md:col-span-1 row-span-2 relative h-[400px] md:h-[624px] rounded-[32px] overflow-hidden soft-shadow"
          >
            <Image src={images[1]} alt="Gallery" fill className="object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[250px] md:h-[300px] rounded-[32px] overflow-hidden soft-shadow"
          >
            <Image src={images[0]} alt="Gallery" fill className="object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[250px] md:h-[300px] rounded-[32px] overflow-hidden soft-shadow"
          >
            <Image src={images[2]} alt="Gallery" fill className="object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-2 relative h-[300px] rounded-[32px] overflow-hidden soft-shadow"
          >
            <Image src={images[3]} alt="Gallery" fill className="object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
