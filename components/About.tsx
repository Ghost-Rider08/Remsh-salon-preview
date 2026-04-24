'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const { t, isRtl } = useLanguage();

  return (
    <section id="about" className="py-24 bg-beige-100 object-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[700px] w-full"
          >
            {/* Split pills decorative style from Recipe 6 */}
            <div className="absolute top-0 left-0 w-2/3 h-full rounded-[100px] overflow-hidden">
               <Image 
                  src="/9.png"
                  alt="Spa Details" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
               />
            </div>
            <div className={`absolute top-20 ${isRtl ? 'left-0' : 'right-0'} w-1/2 h-[75%] rounded-[100px] overflow-hidden border-8 border-beige-100 soft-shadow z-10`}>
               <Image 
                  src="/8.png"
                  alt="Spa Interior" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
               />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${isRtl ? 'lg:pl-10' : 'lg:pr-10'}`}
          >
            <div className="inline-flex items-center space-x-2 mb-6">
              <span className="h-px w-8 bg-gold-500 block"></span>
              <span className={`text-gold-600 uppercase tracking-widest text-xs font-semibold ${isRtl ? 'mr-3' : 'ml-3'}`}>
                {t.about.tag}
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-tight mb-6 text-charcoal">
              {t.about.title}
            </h2>
            <p className="text-charcoal-light text-lg mb-8 leading-relaxed">
              {t.about.description}
            </p>
            
            <ul className="space-y-4">
              {t.about.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span className="text-charcoal-light">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
