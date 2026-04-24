'use client'

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';

export default function Contact() {
  const { t, isRtl } = useLanguage();

  return (
    <footer id="contact" className="bg-charcoal text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 border-b border-white/10 pb-16">
          
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-semibold tracking-wide mb-6">
              REMSH<span className="text-gold-500">.</span>
            </h3>
            <p className="text-white/60 mb-6 leading-relaxed max-w-sm">
              {t.hero.description}
            </p>
            <a href="https://www.instagram.com/salonandspa_remsh/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 text-gold-400 hover:text-white transition-colors">
               <Instagram className={`w-5 h-5 ${isRtl ? 'ml-2' : 'mr-2'}`} />
               <span className="uppercase tracking-widest text-xs">{t.contact.follow}</span>
            </a>
          </div>

          <div>
             <h4 className="text-sm uppercase tracking-widest text-gold-500 mb-6 font-semibold">{t.contact.title}</h4>
             <ul className="space-y-6">
               <li className="flex items-start">
                 <div className={`w-8 h-8 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 ${isRtl ? 'ml-3' : 'mr-3'}`}>
                   <MapPin className="w-4 h-4 text-white/80" />
                 </div>
                 <span className="text-white/80 leading-relaxed max-w-[200px] mt-1">{t.contact.address}</span>
               </li>
               <li className="flex items-center">
                 <div className={`w-8 h-8 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 ${isRtl ? 'ml-3' : 'mr-3'}`}>
                   <Phone className="w-4 h-4 text-white/80" />
                 </div>
                 <span className="text-white/80" dir="ltr">{t.contact.phone}</span>
               </li>
               <li className="flex items-center">
                 <div className={`w-8 h-8 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 ${isRtl ? 'ml-3' : 'mr-3'}`}>
                   <Clock className="w-4 h-4 text-white/80" />
                 </div>
                 <span className="text-white/80">{t.contact.hours}</span>
               </li>
             </ul>
          </div>

          <div className="lg:col-span-2 rounded-3xl overflow-hidden h-[300px] relative">
            {/* Embedded Google Map iframe - An Nada Dammam */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114227.1472851893!2d50.04616239103632!3d26.37628885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e8a715f20653%3A0xe6707f1540f2f534!2sAn%20Nada%2C%20Dammam%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80"
            ></iframe>
          </div>

        </div>

        <div className="text-center text-white/40 text-sm">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
