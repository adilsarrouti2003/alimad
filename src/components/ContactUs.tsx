import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, Mail, MapPin, Building2, Sparkles, Send, Clock, CheckCircle2, ShieldCheck, Briefcase 
} from 'lucide-react';
import { Language, TranslationSet } from '../types';

interface ContactUsProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function ContactUs({ currentLang, translations }: ContactUsProps) {
  const isRTL = currentLang === 'ar';
  
  // Contact Form Inputs State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    setIsLoading(true);
    
    // Simulate real communication response
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 8000);
    }, 1200);
  };

  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 relative overflow-hidden pt-24 pb-8 border-t border-slate-900">
      
      {/* Decorative Blueprint styles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(30,58,138,0.15),rgba(255,255,255,0))]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-20">
        
        {/* FUTURE PROJECTIONS BANNER SECTION */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch border-b border-slate-900 pb-16">
          <div className={`space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{translations.futureTitle}</span>
            </div>
            <h3 className={`text-2xl md:text-3xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
              {translations.futureSubtitle}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {isRTL 
                ? "نحن عازمون على المضي قدمًا والمحافظة على مكانتنا كشريك صناعي قوي بالمملكة المغربية، نجمع بين التطور التكنولوجي لمعداتنا والمحافظة على الطاقات المحلية والمسؤولة."
                : "Nous sommes déterminés à poursuivre notre investissement industriel au Maroc, alliant performance des processus métallurgiques et développement de solutions écoresponsables."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className={`p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h4 className="font-bold text-sm text-white">{translations.futureProj1}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{translations.futureProj1Desc}</p>
            </div>

            <div className={`p-5 rounded-2xl bg-white/5 border border-white/5 space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h4 className="font-bold text-sm text-white">{translations.futureProj2}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{translations.futureProj2Desc}</p>
            </div>
          </div>
        </div>

        {/* PRIMARY CONTACT PORTAL */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column A: Contact Details, Addresses, Actions (5 cols) */}
          <div className={`lg:col-span-5 space-y-8 ${isRTL ? 'text-right lg:order-last' : 'text-left'}`}>
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {isRTL ? "من أجل طلباتكم" : "Demande de cotation"}
              </span>
              <h3 className={`text-2xl md:text-3xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
                {translations.contactTitle}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                {translations.contactSubtitle}
              </p>
            </div>

            {/* Structured communications detail blocks */}
            <div className="space-y-5">
              
              {/* HQ Address segment */}
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-rose-400 shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">{translations.addressLabel}</h4>
                  <p className="font-bold text-slate-100 text-sm mt-1">
                    {isRTL ? "المنطقة الصناعية A6-5، بنسليمان، المغرب" : "Zone Industrielle A6-5, Benslimane, Maroc"}
                  </p>
                  <span className="text-[10px] text-slate-500 leading-none">
                    {isRTL ? "موقع استراتيجي قرب الدار البيضاء والرباط" : "Plateforme logistique à proximité de Casablanca & Rabat"}
                  </span>
                </div>
              </div>

              {/* Commercial Phone numbers */}
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-blue-400 shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">{translations.commercialService}</h4>
                  <div className="flex flex-col gap-1 text-slate-100 font-bold text-sm" dir="ltr">
                    <a href="tel:+212661922988" className="hover:text-blue-400 transition-colors block">+212 661 922 988</a>
                    <a href="tel:+212661049021" className="hover:text-blue-400 transition-colors block">+212 661 049 021</a>
                  </div>
                </div>
              </div>

              {/* After sales services SAV phone numbers */}
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400 shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">{translations.afterSalesService}</h4>
                  <a href="tel:+212661970475" className="font-bold text-emerald-400 text-sm hover:underline mt-1 block" dir="ltr">
                    +212 661 970 475
                  </a>
                  <span className="text-[10px] text-slate-500 block mt-0.5">
                    {isRTL ? "الصيانة الفنية مصلحة ما بعد البيع في خدمتكم" : "Assistance technique et réparations d’urgence"}
                  </span>
                </div>
              </div>

              {/* Email link */}
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-purple-400 shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">E-Mail Direct</h4>
                  <a href="mailto:ALIMADEQUIPEMENT@GMAIL.COM" className="font-bold text-purple-400 text-sm hover:underline mt-1 block">
                    ALIMADEQUIPEMENT@GMAIL.COM
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Column B: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 px-4 space-y-4"
                  >
                    <div className="w-16 h-16 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-white uppercase">
                      {isRTL ? "تم الإرسال بنجاح !" : "Envoi Réussi !"}
                    </h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                      {translations.messageSuccess}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h4 className={`text-base font-bold text-white uppercase tracking-wider border-b border-white/5 pb-2 mb-4 flex items-center gap-2 ${
                      isRTL ? 'flex-row-reverse text-right' : 'text-left'
                    }`}>
                      <Briefcase className="w-4.5 h-4.5 text-blue-400" />
                      <span>{translations.sendMessage}</span>
                    </h4>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className={`block text-[11px] font-bold uppercase tracking-wider text-slate-400 ${
                          isRTL ? 'text-right font-sans' : 'text-left'
                        }`}>
                          {translations.formName} *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all ${
                            isRTL ? 'text-right' : 'text-left'
                          }`}
                          placeholder={isRTL ? "مثال: أحمد الفكري" : "Ex: Imad Fakri"}
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1">
                        <label className={`block text-[11px] font-bold uppercase tracking-wider text-slate-400 ${
                          isRTL ? 'text-right font-sans' : 'text-left'
                        }`}>
                          {translations.formPhone} *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all ${
                            isRTL ? 'text-right' : 'text-left'
                          }`}
                          placeholder="Ex: +212 661-XXXXXX"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    {/* Email input */}
                    <div className="space-y-1">
                      <label className={`block text-[11px] font-bold uppercase tracking-wider text-slate-400 ${
                        isRTL ? 'text-right font-sans' : 'text-left'
                      }`}>
                        {translations.formEmail}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-left"
                        placeholder="Ex: alimad.partner@gmail.com"
                        dir="ltr"
                      />
                    </div>

                    {/* Message body input */}
                    <div className="space-y-1">
                      <label className={`block text-[11px] font-bold uppercase tracking-wider text-slate-400 ${
                        isRTL ? 'text-right font-sans' : 'text-left'
                      }`}>
                        {translations.formMessage} *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all resize-none ${
                          isRTL ? 'text-right' : 'text-left'
                        }`}
                        placeholder={isRTL ? "يرجى كتابة مواصفات الهيكل المطلوب و نوع الشاحنة للتمكن من مراجعة طلبكم بدقة..." : "Indiquez l’usage, la cargaison, la marque du porteur..."}
                      />
                    </div>

                    {/* Form submit button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                        isRTL ? 'flex-row-reverse font-sans' : ''
                      }`}
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>{isLoading ? (isRTL ? "جاري الإرسال..." : "Traitement...") : translations.formSubmit}</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* SOCIAL MEDIA CONNECT BANNER */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className={`text-center md:text-left ${isRTL ? 'md:text-right' : ''}`}>
            <h4 className="text-sm font-extrabold text-white tracking-tight uppercase">
              {isRTL ? "تابعوا آخر مشاريعنا وتثبيتاتنا" : "Découvrez nos actualités & réalisations en direct"}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {isRTL ? "تواصلوا معنا عبر شبكاتنا الرسمية للمزيد من الصور وعروض الهياكل والإنتاج اليومي" : "Suivez-nous sur les réseaux officiels pour voir les coulisses de notre usine de Benslimane."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Facebook follow badge */}
            <a 
              href="https://www.facebook.com/alimadequipement" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/30 text-white transition-all text-xs font-bold group shadow-[0_0_20px_rgba(24,119,242,0.1)] hover:shadow-[0_0_30px_rgba(24,119,242,0.25)] hover:scale-[1.02] duration-300"
              id="footer-fb-link"
            >
              <svg className="w-4.5 h-4.5 fill-current text-[#1877F2] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
              <span>Alimad Équipement</span>
            </a>

            {/* TikTok follow badge */}
            <a 
              href="https://www.tiktok.com/@imad022fr?_r=1&_t=ZS-96vuuUawe6z" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-white transition-all text-xs font-bold group shadow-[0_0_20px_rgba(6,182,212,0.1)] hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:scale-[1.02] duration-300"
              id="footer-tiktok-link"
            >
              <svg className="w-4.5 h-4.5 fill-current text-cyan-400 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-1.48V8.92a6.34 6.34 0 1 0 6.34 6.34V8.66a8.28 8.28 0 0 0 3.77 1.48V6.69z"/>
              </svg>
              <span>@imad022fr</span>
            </a>
          </div>
        </div>

        {/* COMPREHENSIVE LEGAL IDENTIFIERS PANEL */}
        <div className="pt-8 border-t border-slate-900 grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white">
              <ShieldCheck className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-xs uppercase tracking-wider">{translations.legalNotice}</span>
            </div>
            <p className="text-[10px] text-slate-500 uppercase leading-relaxed font-mono">
              Alimad Équipement Sarl au capital social de 100.000,00 DH
              <br />
              Zone Industrielle b3-2, Benslimane - Maroc
            </p>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-white/5">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[9px] font-mono text-slate-500">
              <li><strong className="text-slate-400">RC :</strong> 7203</li>
              <li><strong className="text-slate-400">IF :</strong> 50618303</li>
              <li><strong className="text-slate-400">TP (Patente) :</strong> 39714088</li>
              <li><strong className="text-slate-400">CNSS :</strong> 4390983</li>
              <li className="col-span-2"><strong className="text-slate-400">ICE :</strong> 002931619000033</li>
            </ul>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] text-slate-500 uppercase font-mono leading-none">
              &copy; {new Date().getFullYear()} {translations.allRightsReserved}
            </p>
            <span className="text-[8px] text-slate-600 font-mono inline-block mt-1">
              DESIGN STANDARDS v2.4 (MOROCCO) | EXCELLENCE IN BODYWORK
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
