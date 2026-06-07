import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Expand, Award, Target } from 'lucide-react';
import { Language, TranslationSet } from '../types';
import { turnoverData } from '../translations';

interface MetricsProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function Metrics({ currentLang, translations }: MetricsProps) {
  const isRTL = currentLang === 'ar';
  const [selectedBar, setSelectedBar] = useState<number | null>(null);

  // Maximum value for charting calculations (20 Million)
  const maxVal = 20000000;

  const cardsData = [
    {
      id: 'staff',
      icon: Users,
      value: "30",
      label: translations.personnelLabel,
      desc: translations.personnelDesc,
      color: "from-blue-500 to-indigo-600",
      accent: "text-blue-400 bg-blue-500/10 border border-blue-500/20"
    },
    {
      id: 'turnover',
      icon: TrendingUp,
      value: "20M DH",
      label: translations.turnoverLabel,
      desc: translations.turnoverDesc,
      color: "from-emerald-500 to-teal-600",
      accent: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
    },
    {
      id: 'area',
      icon: Expand,
      value: "1000m²+",
      label: translations.areaLabel,
      desc: translations.areaDesc,
      color: "from-amber-500 to-orange-600",
      accent: "text-amber-400 bg-amber-500/10 border border-amber-500/20"
    }
  ];

  const formatCurrency = (val: number, isAr: boolean) => {
    const millions = val / 1000000;
    if (isAr) {
      return `${millions} مليون درهم`;
    }
    return `${millions} Millions DH`;
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 space-y-4`}>
          <h2 className={`text-3xl md:text-4xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
            {translations.keyMetricsTitle}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {translations.keyMetricsSubtitle}
          </p>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {cardsData.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-850 hover:border-blue-500/30 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] transition-all duration-300 p-6 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Accent Background Glow */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-slate-800/10 to-slate-900/5 rounded-bl-full -z-10`} />

                <div className={`flex items-start justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`p-3 rounded-xl ${card.accent} transition-transform group-hover:scale-110 duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-500 font-mono">0{idx + 1}</span>
                </div>

                <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-3xl md:text-4xl font-black text-white font-mono tracking-tight">
                    {card.value}
                  </h3>
                  <h4 className="text-base font-bold text-slate-200">
                    {card.label}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Financial Growth Chart & Workshop Detail */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Section 1: Financial Evolution Layout (8 cols) */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-md border border-slate-850 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div className={`mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${isRTL ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
              <div>
                <h3 className={`text-lg font-bold text-white flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <Award className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{isRTL ? "منحنى النمو والاستدامة المالية" : "Courbe de Croissance & Pérennité"}</span>
                </h3>
                <p className="text-xs text-slate-400">{translations.turnoverDesc}</p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-bold uppercase">
                {isRTL ? "معدل 3 أضعاف سنويًا" : "+200% de progression"}
              </span>
            </div>

            {/* Interactive Custom Bar and Line Graph */}
            <div className="space-y-6">
              <div className="relative h-64 w-full flex items-end justify-between px-2 pt-8 border-b border-slate-800">
                {/* Horizontal Guide lines */}
                <div className="absolute left-0 right-0 top-1/4 h-px border-t border-slate-800/40 border-dashed" />
                <div className="absolute left-0 right-0 top-2/4 h-px border-t border-slate-800/40 border-dashed" />
                <div className="absolute left-0 right-0 top-3/4 h-px border-t border-slate-800/40 border-dashed" />

                {turnoverData.map((data, idx) => {
                  const barHeightPercent = (data.amount / maxVal) * 100;
                  const isHovered = selectedBar === idx;

                  return (
                    <div 
                      key={data.year}
                      className="flex-1 flex flex-col items-center group relative cursor-pointer"
                      onMouseEnter={() => setSelectedBar(idx)}
                      onMouseLeave={() => setSelectedBar(null)}
                    >
                      {/* Floating tooltip */}
                      <div className={`absolute -top-12 bg-slate-950 text-white text-[10px] font-mono px-2.5 py-1.5 rounded-lg border border-slate-800 shadow-xl pointer-events-none transition-all duration-200 z-20 ${
                        isHovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-90'
                      }`}>
                        <p className="font-bold">{formatCurrency(data.amount, isRTL)}</p>
                        <p className="text-slate-400 text-[8px] uppercase mt-0.5 text-center">
                          {data.isForecast ? (isRTL ? "توقعي" : "Prévisionnel") : (isRTL ? "مؤكد" : "Confirmé")}
                        </p>
                      </div>

                      {/* Visual Bar inside state animation tree */}
                      <div className="w-12 sm:w-16 bg-slate-950 border border-slate-850/40 rounded-t-xl overflow-hidden relative" style={{ height: '180px' }}>
                        <div 
                          className={`absolute bottom-0 left-0 right-0 rounded-t-lg transition-all duration-550 ${
                            data.isForecast 
                              ? 'bg-gradient-to-t from-indigo-500/80 to-blue-500/80 border-t-2 border-indigo-400' 
                              : 'bg-gradient-to-t from-emerald-500 to-teal-400'
                          } ${isHovered ? 'brightness-110 saturate-120' : ''}`}
                          style={{ height: `${barHeightPercent}%` }}
                        />
                      </div>

                      {/* X Axis Label */}
                      <span className={`mt-3 text-xs font-bold font-mono ${
                        isHovered ? 'text-blue-400' : 'text-slate-450'
                      }`}>
                        {data.year}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Chart Legend */}
              <div className={`flex flex-wrap gap-4 text-xs ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-emerald-500" />
                  <span className="text-slate-450">{isRTL ? "أرقام محققة فعلياً" : "Chiffres Réalisés"}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-gradient-to-t from-indigo-500 to-blue-500" />
                  <span className="text-slate-450">{isRTL ? "رقم الأعمال المرتقب" : "Chiffre d'Affaires Prévisionnel"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Physical Estate Info & Evolution (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
            {/* Elegant visual grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            
            <div className="relative z-10 space-y-6">
              <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/25">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-bold text-slate-100 ${isRTL ? 'font-sans' : ''}`}>
                    {isRTL ? "السعة والتوسع الترابي للأوراش" : "Expansion & Aménagement"}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">Benslimane Sarl</span>
                </div>
              </div>

              <p className={`text-sm text-slate-300 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                {isRTL 
                  ? "نجحت شركة أليماد للمعدات في ظرف عام واحد فقط من مضاعفة مساحة مركز التصنيع بالمنطقة الصناعية لبنسليمان، حيث انتقلت من ورشة فنية أولية بمساحة 200 متر مربع إلى بقعة أرضية مخصصة للشركة مساحتها تفوق الـ 800 متر مربع، يحيط بها حيز خدماتي وتخزيني يتجاوز 1000 متر مربع، لتلبية أرفع مقاييس الجودة."
                  : "En seulement une année, Alimad Équipement Sarl a concrétisé une expansion formidable, multipliant sa surface utile par cinq. L'atelier initial de 200 m² s'est mué en un terrain privé de 800 m² ceinturé par une plateforme de manutention de plus de 1 000 m²."}
              </p>

              {/* Progress visualizer block */}
              <div className="space-y-3 pt-2">
                <div className={`flex justify-between text-xs font-bold font-mono ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-slate-400">{isRTL ? "المساحة الأولية (2021): 200م²" : "Atelier de départ (2021) : 200m²"}</span>
                  <span className="text-blue-500">20%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-1/5 bg-blue-500 rounded-full" />
                </div>

                <div className={`flex justify-between text-xs font-bold font-mono pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className="text-slate-200">{isRTL ? "المساحة الحالية (2024-2026): 1000م²" : "Complexe actuel (2024-2026) : 1000m²"}</span>
                  <span className="text-emerald-400 font-bold">100%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full" />
                </div>
              </div>
            </div>

            <div className={`mt-8 pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500 relative z-10 ${
              isRTL ? 'flex-row-reverse' : ''
            }`}>
              <span>REGIONAL IMPACT : HIGH</span>
              <span>ALIMAD SARL 2026</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
