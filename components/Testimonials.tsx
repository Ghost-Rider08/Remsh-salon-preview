'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="reviews" className="py-24 bg-beige-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold-600 uppercase tracking-widest text-xs font-semibold mb-4 block">
              {t.testimonials.tag}
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal mb-4">
              {t.testimonials.title}
            </h2>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i === 4 ? 'text-gold-400 fill-half' : 'text-gold-400 fill-gold-400'}`} />
              ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl soft-shadow relative flex flex-col justify-between"
            >
              <div className="text-gold-400 text-6xl font-serif absolute top-4 left-6 opacity-20">&quot;</div>
              <p className="text-charcoal-light leading-relaxed mb-6 pt-4 relative z-10 italic border-l-2 border-blush-200 pl-4">
                &quot;{review.text}&quot;
              </p>
              <div className="font-semibold text-charcoal uppercase tracking-wider text-xs ml-4">
                — {review.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
