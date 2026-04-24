'use client'

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { lang, t, toggleLang, isRtl } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.reviews, href: '#reviews' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/50 backdrop-blur-md border-b border-border-light py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="font-serif text-2xl font-semibold tracking-wide text-charcoal">
              REMSH<span className="text-charcoal-muted">.</span>
            </a>
          </div>

          <nav className="hidden md:flex space-x-8 items-center" dir={isRtl ? 'rtl' : 'ltr'}>
            <ul className={`flex ${isRtl ? 'space-x-reverse' : ''} space-x-8 items-center`}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-xs font-semibold uppercase tracking-widest text-charcoal-light hover:text-charcoal-muted transition-colors opacity-70 hover:opacity-100">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden md:flex items-center space-x-4" dir={isRtl ? 'rtl' : 'ltr'}>
            <button 
              onClick={toggleLang} 
              className={`flex items-center space-x-1 text-xs font-semibold uppercase tracking-widest opacity-70 hover:opacity-100 transition-colors ${isRtl ? 'ml-4 space-x-reverse' : 'mr-4'}`}
            >
              <Globe className="w-4 h-4" />
              <span className="text-charcoal-muted">{lang === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <a 
              href="#contact" 
              className="px-6 py-2.5 gold-gradient text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full soft-shadow transform transition hover:scale-105 active:scale-95"
            >
              {t.nav.book}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             <button onClick={toggleLang} className="p-2 hover:text-gold-500">
               <Globe className="w-5 h-5" />
             </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-charcoal p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base uppercase tracking-widest text-charcoal hover:bg-beige-200 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <a 
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-charcoal text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-gold-500 transition-colors"
                >
                  {t.nav.book}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
