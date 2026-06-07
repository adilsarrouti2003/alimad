import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, Box, Thermometer, Feather, Shield, Layers, Wrench, X, Sparkles, AlertCircle 
} from 'lucide-react';
import { Language, TranslationSet, ProductItem } from '../types';
import { productsData } from '../translations';

interface ProductsProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function Products({ currentLang, translations }: ProductsProps) {
  const isRTL = currentLang === 'ar';
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Match keyword icon names to actual Lucide component objects
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck': return Truck;
      case 'Box': return Box;
      case 'Thermometer': return Thermometer;
      case 'Feather': return Feather;
      case 'Shield': return Shield;
      case 'Layers': return Layers;
      case 'Wrench': return Wrench;
      default: return Truck;
    }
  };

  // Filter Categories
  const filters = [
    { id: 'all', labelKey: isRTL ? 'الكل' : 'Tous' },
    { id: 'frigo', labelKey: isRTL ? 'تبريد وحفظ' : 'Température Contrôlée' },
    { id: 'sec', labelKey: isRTL ? 'شحن جاف وفولاذي' : 'Fret Sec & Plateaux' },
    { id: 'spe', labelKey: isRTL ? 'مركبات وتطبيقات خاصة' : 'Spéciaux & Moyen Tonnage' }
  ];

  const getProductCategory = (id: string): string => {
    if (['frigo', 'isotherme', 'cellule_frigo'].includes(id)) return 'frigo';
    if (['plywood', 'ridelle', 'brasseur'].includes(id)) return 'sec';
    return 'spe';
  };

  const filteredProducts = activeFilter === 'all' 
    ? productsData 
    : productsData.filter(p => getProductCategory(p.id) === activeFilter);

  return (
    <section id="products" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Structural Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-900" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-900" />

      {/* Futuristic Background Blur */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500">
            {isRTL ? "مجموعات الهياكل المعتمدة" : "Gamme de carrosseries"}
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
            {translations.productsTitle}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm md:text-base">
            {translations.productsSubtitle}
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15 border border-blue-500' 
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:bg-slate-900 hover:text-white'
              } ${isRTL ? 'font-sans' : ''}`}
            >
              {tab.labelKey}
            </button>
          ))}
        </div>

        {/* Products Grid cards */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => {
              const IconComp = getIcon(p.icon);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={p.id}
                  className="bg-slate-900/40 rounded-2xl border border-slate-850 overflow-hidden flex flex-col justify-between group hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] transition-all duration-300"
                >
                  {/* Visual placeholder area optimized for user photos */}
                  <div className="aspect-[4/3] bg-gradient-to-br from-slate-950 to-slate-900 p-4 shrink-0 flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
                    
                    {/* Header badge inside image area */}
                    <div className={`flex justify-between items-center relative z-10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">
                        REF: {p.id.toUpperCase()}
                      </span>
                    </div>

                    {/* Central visual placeholder prompt */}
                    <div className="flex flex-col items-center justify-center text-center py-4 relative z-10 space-y-2">
                      <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-blue-400 group-hover:scale-110 duration-300 transition-transform">
                        <IconComp className="w-6 h-6 animate-pulse" />
                      </div>
                      <span className="text-[9px] uppercase font-bold text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                        {isRTL ? "مكان مخصص لصورتك" : "Placeholder Photo"}
                      </span>
                      <p className="text-[9px] text-slate-500 leading-tight max-w-[160px]">
                        {isRTL 
                          ? "قم برفع صورة الهيكل الحقيقية في هذا الجانب لاحقاً." 
                          : "Vous déposerez ici la photo réelle de cet équipement."}
                      </p>
                    </div>

                    {/* Footer inside placeholder */}
                    <div className={`flex justify-between text-[8px] font-mono text-slate-600 relative z-10 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>ALIMAD INFRASTRUCTURE</span>
                      <span>{isRTL ? "بنسليمان" : "Benslimane"}</span>
                    </div>
                  </div>

                   {/* Descriptions area */}
                  <div className="p-5 flex-grow flex flex-col justify-between gap-4">
                    <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-sm font-bold text-slate-100 leading-snug group-hover:text-blue-400 transition-colors">
                        {isRTL ? p.name.ar : p.name.fr}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                        {isRTL ? p.description.ar : p.description.fr}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedProduct(p)}
                      className={`w-full py-2 bg-slate-900 hover:bg-blue-600 text-slate-350 hover:text-white border border-slate-800 hover:border-blue-600 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isRTL ? 'font-sans' : ''
                      }`}
                    >
                      {translations.viewDetails}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Details Spec Sheet modal */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="bg-slate-900 rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] shadow-2xl relative z-10 flex flex-col border border-slate-800"
              >
                {/* Header of Modal */}
                <div className={`p-6 border-b border-slate-800 flex justify-between items-center gap-4 ${
                  isRTL ? 'flex-row-reverse text-right bg-slate-950/40' : 'text-left bg-slate-950/40'
                }`}>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl">
                      {React.createElement(getIcon(selectedProduct.icon), { className: "w-5 h-5" })}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base md:text-lg text-white">
                        {isRTL ? selectedProduct.name.ar : selectedProduct.name.fr}
                      </h3>
                      <span className="text-[10px] font-mono uppercase bg-slate-800 border border-slate-700 text-slate-300 font-bold px-2 py-0.5 rounded">
                        REF: {selectedProduct.id.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-450 hover:text-white transition-colors cursor-pointer shrink-0"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content area of Modal */}
                <div className="p-6 overflow-y-auto space-y-6">
                  {/* Summary */}
                  <div className={`space-y-1.5 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <span className="text-[10px] text-blue-450 font-bold uppercase tracking-wider block">
                      {isRTL ? "مقدمة ومواصفة عامة" : "Présentation générale"}
                    </span>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {isRTL ? selectedProduct.description.ar : selectedProduct.description.fr}
                    </p>
                  </div>

                  {/* Specifications and Features checklist */}
                  <div className="space-y-3">
                    <span className={`text-[10px] text-emerald-400 font-bold uppercase tracking-wider block ${
                      isRTL ? 'text-right' : 'text-left'
                    }`}>
                      {isRTL ? "المزايا والمواصفات المعتمدة صناعيًا" : "Spécifications techniques industrielles"}
                    </span>
                    
                    <ul className="space-y-2.5">
                      {(isRTL ? selectedProduct.features.ar : selectedProduct.features.fr).map((feat, index) => (
                        <li 
                          key={index}
                          className={`p-3 bg-slate-950/40 rounded-xl border border-slate-850 text-xs text-slate-300 flex items-center gap-3 ${
                            isRTL ? 'flex-row-reverse text-right' : 'text-left'
                          }`}
                        >
                          <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                            <span className="text-[10px] font-bold">✓</span>
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Warning prompt customized */}
                  <div className={`p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex gap-3 text-xs leading-relaxed text-blue-300 ${
                    isRTL ? 'flex-row-reverse text-right' : 'text-left'
                  }`}>
                    <AlertCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">
                        {isRTL ? "تصنيع وتكييف تفاعلي على المقاس" : "Carrosserie adaptable à 100%"}
                      </p>
                      <p className="text-[11px] text-blue-350 mt-0.5">
                        {isRTL 
                          ? "جميع هياكلنا مصممة بالكامل وفق طبيعة الشاحنة المنقولة والمعدات المطلوبة. تواصل مع مكتبنا التقني لتعديل المواصفات لتطابق متطلباتك الدقيقة."
                          : "Toutes nos cabines et caisses peuvent être raccordées, allongées ou allégées selon le plan de charge de vos véhicules. Contactez notre direction technique pour étude."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer of Modal */}
                <div className={`p-4 border-t border-slate-800 flex justify-end bg-slate-950/50 gap-2 overflow-hidden ${
                  isRTL ? 'flex-row-reverse' : ''
                }`}>
                  <button
                    onClick={() => {
                      setSelectedProduct(null);
                      const element = document.getElementById('contact');
                      if (element) {
                        window.scrollTo({
                          top: element.offsetTop - 85,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isRTL ? 'font-sans' : ''
                    }`}
                  >
                    {isRTL ? "اطلب دراسة تقنية مخصصة" : "Demander une étude"}
                  </button>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className={`px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isRTL ? 'font-sans' : ''
                    }`}
                  >
                    {translations.close}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
