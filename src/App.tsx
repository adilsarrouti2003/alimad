import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowUp, MessageSquare, ShieldCheck, HelpCircle } from 'lucide-react';
import { Language } from './types';
import { translationDictionary } from './translations';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Metrics from './components/Metrics';
import Products from './components/Products';
import Timeline from './components/Timeline';
import AboutAndTeam from './components/AboutAndTeam';
import PartnersAndClients from './components/PartnersAndClients';
import InteractiveMap from './components/InteractiveMap';
import ContactUs from './components/ContactUs';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show back-to-top button
  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  // Dynamically set document parameters based on chosen language
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    
    // Set appropriate font pairing classes
    if (lang === 'ar') {
      document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      document.body.style.fontFamily = "'Inter', sans-serif";
    }
  }, [lang]);

  const trans = translationDictionary[lang];
  const isRTL = lang === 'ar';

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 ${isRTL ? 'font-arabic text-right' : 'font-sans text-left'}`}>
      
      {/* 1. Global Navigation Bar */}
      <Navigation 
        currentLang={lang} 
        onLanguageChange={(newLang) => setLang(newLang)} 
        translations={trans} 
      />

      {/* 2. Hero Section */}
      <Hero 
        currentLang={lang} 
        translations={trans} 
      />

      {/* 4. Statistics & Growth Graph */}
      <Metrics 
        currentLang={lang} 
        translations={trans} 
      />

      {/* 5. Interactive Products Catalog & Specs dialogue */}
      <Products 
        currentLang={lang} 
        translations={trans} 
      />

      {/* 6. Growth Milestones Timeline */}
      <Timeline 
        currentLang={lang} 
        translations={trans} 
      />

      {/* 7. Corporate Values, Commitments (RSE) & Executives Board */}
      <AboutAndTeam 
        currentLang={lang} 
        translations={trans} 
      />

      {/* 7.3 Moroccan Industry Clients & Partner Fleets */}
      <PartnersAndClients 
        currentLang={lang} 
      />

      {/* 7.5 Interactive Factory Co-ordinates Map */}
      <InteractiveMap 
        currentLang={lang} 
      />

      {/* 8. Contact Form, Technical Hotlines & Formal Identifiers (Footer) */}
      <ContactUs 
        currentLang={lang} 
        translations={trans} 
      />

      {/* FLOATING ACTION UTILITIES (TACTICAL SALES TOOLS) */}
      <div className={`fixed bottom-6 z-40 flex flex-col gap-3 ${
        isRTL ? 'left-6' : 'right-6'
      }`}>
        {/* Floating Quick Helpline Dial - Direct link to commercial service */}
        <a
          href="tel:+212661922988"
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-xl hover:scale-105 hover:-translate-y-0.5 transition-all cursor-pointer group relative"
          title={isRTL ? "اتصل بمستشار مالي تجاري" : "Contacter un conseiller"}
        >
          <span className="absolute right-full mr-2 px-3 py-1 bg-slate-900 border border-slate-800 text-white text-[10px] uppercase font-bold rounded-md whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
            {isRTL ? "هاتف المبيعات" : "+212 661-922988"}
          </span>
          <Phone className="w-6 h-6 animate-pulse" />
        </a>

        {/* Scroll back to top trigger */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollTop}
              className="w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 flex items-center justify-center shadow-xl hover:scale-105 hover:-translate-y-0.5 transition-all cursor-pointer"
              title={isRTL ? "الرجوع للأعلى" : "Retour en haut"}
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

