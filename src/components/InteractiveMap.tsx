import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Compass, ShieldCheck, ExternalLink, Globe, Car } from 'lucide-react';
import { Language } from '../types';

interface InteractiveMapProps {
  currentLang: Language;
}

export default function InteractiveMap({ currentLang }: InteractiveMapProps) {
  const isRTL = currentLang === 'ar';

  const titleText = isRTL ? "موقعنا الجغرافي و الإحداثيات" : "Notre Localisation & Coordonnées";
  const subtitleText = isRTL 
    ? "تفضلوا بزيارة وحدة التصنيع وتركيب الهياكل ببنسليمان" 
    : "Visitez notre complexe de production de carrosserie à Benslimane";

  const coordinates = {
    lat: "33.62312° N",
    lng: "-7.15174° W",
    full: "33.62312, -7.15174"
  };

  const address = isRTL 
    ? "المنطقة الصناعية A6-5، بنسليمان، المغرب" 
    : "Zone Industrielle A6-5, Benslimane, Maroc";

  // Google Maps routing links
  const gmapsDirLink = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.full}`;
  const wazeDirLink = `https://waze.com/ul?ll=${coordinates.full}&navigate=yes`;

  // Distances to main hubs in Morocco for commercial clients
  const logisticsDistances = [
    {
      city: isRTL ? "الدار البيضاء" : "Casablanca",
      time: isRTL ? "35 دقيقة" : "35 min",
      distance: "42 km",
      desc: isRTL ? "عبر الطريق السيار A3" : "Via Autoroute A3"
    },
    {
      city: isRTL ? "الرباط" : "Rabat",
      time: isRTL ? "45 دقيقة" : "45 min",
      distance: "55 km",
      desc: isRTL ? "عبر الطريق السريع" : "Via Axe National"
    },
    {
      city: isRTL ? "مطار بنسليمان" : "Aéroport Benslimane",
      time: isRTL ? "10 دقائق" : "10 min",
      distance: "8 km",
      desc: isRTL ? "موقع قريب جداً" : "Proximité immédiate"
    }
  ];

  return (
    <section id="location" className="py-24 bg-slate-950 text-white relative border-t border-slate-900 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-16">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            {isRTL ? "موقع استراتيجي" : "Position Stratégique"}
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight text-white ${isRTL ? 'font-sans' : ''}`}>
            {titleText}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {subtitleText}
          </p>
        </div>

        {/* Info & Map Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card A: Logistics & Coordinates (5 cols) */}
          <div className={`lg:col-span-5 flex flex-col justify-between gap-6 ${isRTL ? 'lg:order-last' : ''}`}>
            
            {/* GPS & Address Box */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:border-slate-800 transition-colors">
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="p-3 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-xl shrink-0">
                  <Compass className="w-6 h-6 animate-spin-slow" />
                </div>
                <div className="space-y-1 w-full">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    {isRTL ? "موقع المصنع الرقمي" : "Système de coordonnées GPS"}
                  </span>
                  <p className="text-sm text-slate-300 font-semibold" dir="ltr">
                    Lat: <span className="text-white font-mono">{coordinates.lat}</span>
                  </p>
                  <p className="text-sm text-slate-300 font-semibold" dir="ltr">
                    Lng: <span className="text-white font-mono">{coordinates.lng}</span>
                  </p>
                </div>
              </div>

              <div className="h-px bg-slate-800/40 my-2" />

              {/* Exact physical address */}
              <div className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="p-3 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                    {isRTL ? "العنوان الرسمي" : "Adresse Géographique d'Usine"}
                  </span>
                  <p className="font-bold text-slate-100 text-sm leading-tight">
                    {address}
                  </p>
                  <span className="text-xs text-slate-400 block pt-0.5">
                    {isRTL 
                      ? "المنطقة الصناعية ببنسليمان، منصة لوجستية حيوية" 
                      : "Zone Industrielle Benslimane, Plateforme Carrosserie Maroc"}
                  </span>
                </div>
              </div>
            </div>

            {/* Hub Logistics Distances */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-850 rounded-3xl p-6 sm:p-8 space-y-4 hover:border-slate-800 transition-colors">
              <h3 className={`text-sm font-extrabold uppercase tracking-widest text-slate-400 ${isRTL ? 'text-right' : 'text-left'}`}>
                {isRTL ? "القرب والوصول اللوجستي" : "Accessibilité Réseau Routier"}
              </h3>
              
              <div className="space-y-3.5">
                {logisticsDistances.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center justify-between text-xs py-2 border-b border-slate-800/40 last:border-0 ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`flex items-center gap-2.5 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <div>
                        <p className="font-bold text-slate-200">{item.city}</p>
                        <p className="text-[10px] text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="font-bold text-slate-100 font-mono">{item.distance}</span>
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold font-mono text-[9px]">
                        {item.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="grid sm:grid-cols-2 gap-3 shrink-0">
              <a
                href={gmapsDirLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2.5 px-5 py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-500/10 group ${isRTL ? 'font-sans' : ''}`}
              >
                <Navigation className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>{isRTL ? "الاتجاهات عبر Google Maps" : "Naviguer vers Google Maps"}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={wazeDirLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2.5 px-5 py-3.5 bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 text-xs font-bold rounded-xl transition-all group ${isRTL ? 'font-sans' : ''}`}
              >
                <Car className="w-4 h-4 shrink-0 text-amber-500 transition-transform group-hover:scale-115" />
                <span>{isRTL ? "الاتجاهات عبر تطبيق Waze" : "Ouvrir l'itinéraire Waze"}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>

          </div>

          {/* Card B: Interactive IFrame Map (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900/40 backdrop-blur-md border border-slate-850 rounded-3xl p-3 shrink-0 flex flex-col min-h-[420px] relative overflow-hidden group hover:border-blue-500/20 transition-all duration-300">
            {/* Elegant Header inside the Map container */}
            <div className="p-3 flex justify-between items-center bg-slate-950/80 border border-slate-850 rounded-2xl mb-2.5 z-10 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                  ALIMAD CO-ORDINATES ONLINE
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                SCALE 1:16000
              </span>
            </div>

            {/* Embedded Iframe Container */}
            <div className="relative flex-grow w-full h-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-850/60 shadow-inner z-0">
              <iframe
                title="Alimad Equipement Location Map"
                src="https://maps.google.com/maps?q=Alimad%20Equipement%20Benslimane%20Morocco&t=m&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
            
            {/* Visual satellite/map quick switch aid label */}
            <div className={`absolute bottom-6 right-6 p-2 rounded-lg bg-slate-950/90 border border-slate-850 text-[10px] font-mono text-slate-300 flex items-center gap-1.5 backdrop-blur-sm z-10`}>
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{isRTL ? "عرض تفاعلي مباشر" : "Carte interactive de l'Usine"}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
