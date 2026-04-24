'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function Services() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="services" className="py-24 bg-beige-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="text-center max-w-2xl mx-auto mb-16">
           <div className="inline-flex items-center justify-center space-x-2 mb-4">
              <Sparkles className={`w-4 h-4 text-gold-500 ${isRtl ? 'ml-2' : 'mr-2'}`} />
              <span className="text-gold-600 uppercase tracking-widest text-xs font-semibold">
                {t.services.tag}
              </span>
              <Sparkles className={`w-4 h-4 text-gold-500 ${isRtl ? 'mr-2' : 'ml-2'}`} />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal">
              {t.services.title}
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-10 rounded-[32px] soft-shadow border border-border-light hover:bg-blush-200/20 transition-all duration-300 group"
            >
              <h3 className="font-serif text-2xl mb-3 text-charcoal group-hover:text-gold-600 transition-colors">
                {item.name}
              </h3>
              <p className="text-charcoal-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
