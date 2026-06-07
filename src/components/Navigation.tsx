import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { Language, TranslationSet } from '../types';
import companyLogo from '../../432214178_404765072294096_414948806606507805_n.jpg';

interface NavigationProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  translations: TranslationSet;
}

export default function Navigation({ currentLang, onLanguageChange, translations }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRTL = currentLang === 'ar';

  const menuItems = [
    { id: 'hero', label: translations.home },
    { id: 'about', label: translations.about },
    { id: 'products', label: translations.products },
    { id: 'partners-reference', label: isRTL ? "شركاء النجاح" : "Références" },
    { id: 'history', label: translations.history },
    { id: 'contact', label: translations.contact }
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top utility contact info bar with Facebook and TikTok links */}
      <div className="bg-slate-950/95 text-slate-300 text-[11px] py-2 px-4 md:px-8 border-b border-slate-900 hidden sm:block backdrop-blur-sm">
        <div className={`max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <a href="tel:+212661922988" className="flex items-center gap-1.5 hover:text-white transition-colors group">
              <Phone className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
              <span className="font-mono" dir="ltr">+212 661 922 988</span>
            </a>
            <span className="text-slate-800">|</span>
            <a href="mailto:ALIMADEQUIPEMENT@GMAIL.COM" className="flex items-center gap-1.5 hover:text-white transition-colors group">
              <Mail className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
              <span className="font-mono">ALIMADEQUIPEMENT@GMAIL.COM</span>
            </a>
          </div>
          
          {/* Social Links on Right side of the top bar */}
          <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center gap-3 border-r border-slate-800 pr-4 mr-1 ${isRTL ? 'border-l border-r-0 pl-4 pr-0 ml-1 mr-0 flex-row-reverse' : ''}`}>
              <span className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">
                {isRTL ? "تابعنا على:" : "Suivez-nous :"}
              </span>
              
              {/* Facebook Link */}
              <a 
                href="https://www.facebook.com/alimadequipement" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-blue-600 hover:bg-blue-600/10 transition-all duration-300 group"
                aria-label="Facebook Page Alimad Équipement"
                id="social-fb-top"
              >
                <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-blue-500 transition-colors" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>

              {/* TikTok Link */}
              <a 
                href="https://www.tiktok.com/@imad022fr?_r=1&_t=ZS-96vuuUawe6z" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-1 rounded bg-slate-900 border border-slate-800 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 group"
                aria-label="TikTok Account Alimad Équipement"
                id="social-tiktok-top"
              >
                <svg className="w-3.5 h-3.5 fill-current text-slate-400 group-hover:text-cyan-400 transition-colors" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-1.48V8.92a6.34 6.34 0 1 0 6.34 6.34V8.66a8.28 8.28 0 0 0 3.77 1.48V6.69z"/>
                </svg>
              </a>
            </div>

            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>{isRTL ? "بنسليمان، المغرب" : "Benslimane, Maroc"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <nav className={`transition-all duration-300 py-3.5 px-4 md:px-8 ${
        isScrolled 
          ? 'bg-slate-950/95 text-white border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-md' 
          : 'bg-slate-950/85 text-white border-b border-white/5 backdrop-blur-sm'
      }`}>
        <div className={`max-w-7xl mx-auto flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Logo Brand area */}
          <div className={`flex flex-col items-start ${isRTL ? 'items-end' : ''}`}>
            <a href="#hero" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }} className="group">
              <div className={`flex items-center gap-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={companyLogo}
                    alt="Alimad Equipement Logo"
                    className="w-full h-full object-contain p-0.5"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h1 className="text-lg font-extrabold tracking-tight uppercase leading-none bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                    ALIMAD
                  </h1>
                  <span className={`text-[9px] uppercase tracking-widest font-extrabold block mt-0.5 ${isScrolled ? 'text-blue-400' : 'text-blue-400'}`}>
                    {isRTL ? "معدات الهياكل" : "Équipement Sarl"}
                  </span>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <div className={`hidden lg:flex items-center gap-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <ul className={`flex gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="text-xs uppercase tracking-wider font-extrabold text-slate-300 hover:text-blue-400 transition-all cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-500 after:transition-all hover:after:w-full"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <span className="w-px h-6 bg-slate-800"></span>

            {/* Language Selection Button */}
            <button
              onClick={() => onLanguageChange(currentLang === 'fr' ? 'ar' : 'fr')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border transition-all cursor-pointer text-[10px] uppercase tracking-wider font-extrabold border-white/10 text-slate-100 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] ${isRTL ? 'flex-row-reverse font-sans' : 'font-arabic'}`}
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{translations.langSwitch}</span>
            </button>
          </div>

          {/* Mobile responsive triggers */}
          <div className={`flex lg:hidden items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={() => onLanguageChange(currentLang === 'fr' ? 'ar' : 'fr')}
              className={`flex items-center gap-1 p-2 rounded-lg border text-xs font-semibold ${
                isScrolled 
                  ? 'border-slate-100 text-slate-700 bg-slate-50' 
                  : 'border-white/5 text-slate-100 bg-white/5'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>{translations.langSwitch}</span>
            </button>

            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled ? 'hover:bg-slate-50 text-slate-800' : 'hover:bg-white/5 text-white'
              }`}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] sm:top-[90px] z-40 bg-slate-950/60 backdrop-blur-md lg:hidden">
          <div className={`absolute top-0 w-full max-w-sm bg-slate-950 text-white shadow-2xl p-6 h-screen border-t border-slate-900 ${
            isRTL ? 'left-0' : 'right-0'
          }`}>
            <ul className={`flex flex-col gap-4 text-base font-bold ${isRTL ? 'text-right' : 'text-left'}`}>
              {menuItems.map((item) => (
                <li key={item.id} className="border-b border-white/5 pb-2">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className="w-full text-left py-2 text-slate-300 hover:text-blue-400 transition-colors block hover:pl-2"
                    style={{ textAlign: isRTL ? 'right' : 'left' }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/5 pt-6 space-y-5">
              <h4 className={`text-xs uppercase tracking-widest text-slate-500 font-extrabold ${isRTL ? 'text-right' : 'text-left'}`}>
                {isRTL ? "مصلحة الزبناء" : "Service Client"}
              </h4>
              <div className={`space-y-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                <a href="tel:+212661922988" className="flex items-center gap-3 text-slate-300 hover:text-blue-400 text-xs font-mono justify-start" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                  <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>+212 661 922 988</span>
                </a>
                <a href="mailto:ALIMADEQUIPEMENT@GMAIL.COM" className="flex items-center gap-3 text-slate-300 hover:text-blue-400 text-xs font-mono justify-start overflow-hidden text-ellipsis" style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                  <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                  <span className="truncate">ALIMADEQUIPEMENT@GMAIL.COM</span>
                </a>
              </div>

              {/* Social links inside mobile drawer */}
              <div className="border-t border-white/5 pt-5 space-y-3">
                <h4 className={`text-xs uppercase tracking-widest text-slate-500 font-extrabold ${isRTL ? 'text-right' : 'text-left'}`}>
                  {isRTL ? "تابع صفحاتنا" : "Suivez nos pages d'actualités"}
                </h4>
                <div className={`flex items-center gap-3 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                  {/* Facebook logo */}
                  <a 
                    href="https://www.facebook.com/alimadequipement" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600/10 border border-blue-600/30 rounded-xl hover:bg-blue-600/20 text-xs text-blue-400 transition-all font-semibold"
                    id="mobile-fb-link"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                    <span>Facebook</span>
                  </a>

                  {/* TikTok logo */}
                  <a 
                    href="https://www.tiktok.com/@imad022fr?_r=1&_t=ZS-96vuuUawe6z" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-xl hover:bg-cyan-400/20 text-xs text-cyan-400 transition-all font-semibold"
                    id="mobile-tiktok-link"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-1.48V8.92a6.34 6.34 0 1 0 6.34 6.34V8.66a8.28 8.28 0 0 0 3.77 1.48V6.69z"/>
                    </svg>
                    <span>TikTok</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
