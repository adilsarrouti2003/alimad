import React from 'react';
import { motion } from 'motion/react';
import { Milestone, TrendingUp, Sparkles, MapPin, Calendar, Clock } from 'lucide-react';
import { Language, TranslationSet } from '../types';
import { timelineData } from '../translations';

interface TimelineProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function Timeline({ currentLang, translations }: TimelineProps) {
  const isRTL = currentLang === 'ar';

  const getTimelineIcon = (year: string) => {
    if (year === '2021') return Milestone;
    if (year === '2022') return MapPin;
    if (year === '2024 - 2025') return TrendingUp;
    return Sparkles;
  };

  return (
    <section id="history" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Blueprint styles overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(30,58,138,0.2),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            {isRTL ? "مسار التأسيس والنمو" : "Notre parcours"}
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight text-white ${isRTL ? 'font-sans' : ''}`}>
            {translations.historyTitle}
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm md:text-base">
            {translations.historySubtitle}
          </p>
        </div>

        {/* Timeline Line element container */}
        <div className="relative mt-12">
          {/* Central vertical line axis */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2" />

          {/* Time Nodes */}
          <div className="space-y-16">
            {timelineData.map((node, index) => {
              const IconComp = getTimelineIcon(node.year);
              const isEven = index % 2 === 0;

              // Setup alternating layouts
              // For RTL we reverse left/right positions to make matching perfect
              const alignLeft = isRTL ? !isEven : isEven;

              return (
                <div 
                  key={node.year}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    alignLeft ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Anchor Point Bullet Icon */}
                  <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 z-20">
                    <div className="w-9 h-9 rounded-full bg-slate-950 border-2 border-blue-500 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/20 group-hover:scale-110 duration-200">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  {/* Empty item box on opposite side to preserve balance */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content card box */}
                  <motion.div 
                    initial={{ opacity: 0, x: alignLeft ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, type: 'spring', damping: 15 }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 mt-1.5"
                  >
                    <div className={`p-6 bg-slate-900/60 border border-slate-800 rounded-2xl relative group hover:border-slate-700 hover:bg-slate-900 transition-colors duration-300 ${
                      isRTL ? 'text-right' : 'text-left'
                    }`}>
                      {/* Year badge */}
                      <div className={`flex items-center gap-2 mb-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Calendar className="w-4.5 h-4.5 text-blue-500" />
                        <span className="text-xl font-extrabold font-mono tracking-tight text-blue-400">
                          {node.year}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-white mb-3">
                        {isRTL ? node.title.ar : node.title.fr}
                      </h3>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {isRTL ? node.description.ar : node.description.fr}
                      </p>

                      {/* Small subtle layout pointer pointing to the axis */}
                      <div className={`hidden md:block absolute top-[18px] w-3 h-3 bg-slate-950 border-slate-800 rotate-45 z-10 ${
                        alignLeft 
                          ? '-left-[7px] border-l border-b' 
                          : '-right-[7px] border-r border-t'
                      }`} />
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
