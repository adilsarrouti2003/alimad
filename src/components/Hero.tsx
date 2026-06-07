import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, ArrowLeft, Shield, Wrench, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Language, TranslationSet } from '../types';
import heroBanner from '../../480802920_624653616971906_4417291257025787532_n.jpg';

interface HeroProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function Hero({ currentLang, translations }: HeroProps) {
  const isRTL = currentLang === 'ar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  const handleScrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 85,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 85,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative bg-slate-950 text-white min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Absolute background graphics */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.25),rgba(255,255,255,0))]" />
      
      {/* Decorative Blueprint Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        {/* Texts container */}
        <motion.div 
          className={`lg:col-span-7 space-y-8 ${isRTL ? 'text-right lg:order-last' : 'text-left'}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge indicator */}
          <motion.div 
            variants={itemVariants}
            className={`inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold ${
              isRTL ? 'flex-row-reverse' : ''
            }`}
          >
            <Sparkles className="w-4.5 h-4.5 text-blue-400" />
            <span>{translations.excellenceMotto}</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h2 
              variants={itemVariants}
              className={`text-sm md:text-base font-bold tracking-wider text-rose-500 uppercase ${
                isRTL ? 'font-sans' : 'tracking-widest'
              }`}
            >
              {translations.heroTitle1}
            </motion.h2>

            <motion.h1 
              variants={itemVariants}
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${
                isRTL ? 'font-sans text-right' : 'text-left'
              }`}
            >
              <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                {isRTL ? "الريادة والتميز في" : "Carrosserie de"}
              </span>{' '}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                {isRTL ? "صناعة هياكل الشاحنات" : "Qualité Supérieure"}
              </span>
            </motion.h1>
          </div>

          <motion.p 
            variants={itemVariants}
            className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl"
          >
            {translations.heroSubtitle}
          </motion.p>

          {/* Slogan Pill */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-1"
          >
            <div className={`p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex gap-3 ${
              isRTL ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <Shield className="w-10 h-10 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-slate-100">
                  {isRTL ? "خبرة تفوق 20 سنة" : "Expertise de 20+ ans"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isRTL ? "طاقم فني خبير ومعتمد" : "Techniciens formés de haut niveau"}
                </p>
              </div>
            </div>

            <div className={`p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex gap-3 ${
              isRTL ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <Wrench className="w-10 h-10 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-slate-100">
                  {isRTL ? "استجابة تحت الطلب" : "Solutions sur Mesure"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isRTL ? "تصميم لكل حمولة ومقاس" : "À chaque besoin, sa réponse"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div 
            variants={itemVariants}
            className={`flex flex-col sm:flex-row gap-4 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`}
          >
            <button
              onClick={handleScrollToContact}
              className={`flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all text-sm cursor-pointer group hover:-translate-y-0.5 duration-200 ${
                isRTL ? 'flex-row-reverse font-sans' : ''
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>{translations.ctaButton}</span>
              {isRTL ? (
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              )}
            </button>

            <button
              onClick={handleScrollToProducts}
              className={`flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 hover:bg-slate-850 text-slate-100 border border-slate-800 hover:border-slate-700 font-semibold rounded-xl text-sm transition-all cursor-pointer group hover:-translate-y-0.5 duration-200 ${
                isRTL ? 'font-sans' : ''
              }`}
            >
              <span>{translations.ctaProducts}</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Real Fleet & Activity Showcase - Active truck models */}
        <motion.div 
          className="lg:col-span-5 flex justify-center w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="relative w-full max-w-md aspect-square rounded-3xl bg-slate-900/60 border border-slate-800/80 shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden group flex flex-col justify-between">
            {/* The Image itself as the full content cover */}
            <div className="absolute inset-0 z-0">
              <img 
                src={heroBanner} 
                alt="Alimad Equipement fleet" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/20" />
            </div>

            {/* Industrial blueprint frame overlay */}
            <div className="flex justify-between items-center border-b border-white/5 pb-3 px-4 pt-4 relative z-10 bg-slate-950/40 backdrop-blur-sm">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
              </div>
              <span className="text-[10px] font-mono text-slate-300 tracking-wider">UNIT: BENSLIMANE</span>
            </div>

            {/* Middle decorative glow when hovering */}
            <div className="my-auto py-12 relative z-10 pointer-events-none" />

            {/* Specs footer inside the mockup */}
            <div className="border-t border-white/5 pt-3 pb-4 px-4 flex justify-between items-center text-[10px] font-mono text-slate-300 relative z-10 bg-slate-950/50 backdrop-blur-sm">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span>OFFICIAL PORTFOLIO</span>
              </div>
              <span className="text-blue-400 font-bold">ALIMAD CO.</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elegant curve mask at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-slate-950" style={{ clipPath: 'ellipse(60% 100% at 50% 100%)' }} />
    </section>
  );
}
