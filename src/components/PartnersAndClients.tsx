import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Truck, Sparkles, Building2, Eye, MapPin, ExternalLink, Calendar } from 'lucide-react';
import { Language } from '../types';

// Importing the optimized copied partner images
import partner1 from '../assets/partners/partner_1.jpeg';
import partner2 from '../assets/partners/partner_2.jpeg';
import partner3 from '../assets/partners/partner_3.jpeg';
import partner4 from '../assets/partners/partner_4.jpeg';
import partner5 from '../assets/partners/partner_5.jpeg';
import partner6 from '../assets/partners/partner_6.jpeg';
import partner7 from '../assets/partners/partner_7.jpeg';
import partner8 from '../assets/partners/partner_8.jpeg';

interface PartnersAndClientsProps {
  currentLang: Language;
}

interface ClientReference {
  id: number;
  image: string;
  brand: { fr: string; ar: string };
  type: { fr: string; ar: string };
  description: { fr: string; ar: string };
  specs: { fr: string; ar: string };
  tags: string[];
}

export default function PartnersAndClients({ currentLang }: PartnersAndClientsProps) {
  const isRTL = currentLang === 'ar';
  const [selectedRef, setSelectedRef] = useState<ClientReference | null>(null);

  // High profile Moroccan references utilizing Alimad custom bodywork
  const clientReferences: ClientReference[] = [
    {
      id: 1,
      image: partner1,
      brand: { fr: "SDTM Messagerie", ar: "شركة لشركة SDTM المغربية" },
      type: { fr: "Carrosserie Fourgon Grand Volume", ar: "هيكل شاحنة مغلق للحجم الكبير" },
      description: {
        fr: "Flotte de transport express et acheminement national équipée de nos panneaux isothermes renforcés et serrures de haute sécurité.",
        ar: "أسطول نقل سريع وطني مجهز بألواح عازلة حرارية متطورة وأقفال مضادة للسرقة لضمان تماسك و أمان البضائع."
      },
      specs: { fr: "Volume: 55 m³ | Acier Haute Résistance HLE", ar: "السعة: 55 متر مكعب | حديد فائق المقاومة HLE" },
      tags: ["SDTM", "Logistique", "Express"]
    },
    {
      id: 2,
      image: partner2,
      brand: { fr: "COOP Sahel Centrale", ar: "تعاونية الساحل وبودرقة" },
      type: { fr: "Carrosserie Frigorifique Renforcée", ar: "هيكل شاحنة تبريد معزز لمنتجات الحليب" },
      description: {
        fr: "Conception sur-mesure de caisses frigorifiques certifiées ATP pour le transport des produits laitiers et sensibles à travers le Maroc.",
        ar: "تصميم مخصص لصناديق تبريد معتمدة من ATP لنقل منتجات الحليب والمواد الحساسة عبر كافة ربوع المملكة."
      },
      specs: { fr: "Thermostable: -20°C | Épaisseur: 85mm", ar: "عزل حراري: -20° مئوية | السمك: 85 ملم" },
      tags: ["Sahel COOP", "Frigorifique", "Frais"]
    },
    {
      id: 3,
      image: partner3,
      brand: { fr: "ALSA Transport Urbain", ar: "ألزا للنقل ومؤسسات المدن" },
      type: { fr: "Montage & Finition Autocar Urbain", ar: "تركيب وصيانة حافلات النقل الحضري" },
      description: {
        fr: "Partenaire de premier plan pour l'ingénierie interne et les dispositifs d'accès ergonomiques de la flotte de transport en commun.",
        ar: "شريك أساسي للهندسة الداخلية وتجهيزات الولوج المريحة لأسطول النقل الحضري الكثيف بالمغرب."
      },
      specs: { fr: "Châssis articulé | Normes d'accès PMR", ar: "شاسي حافلة مفصلي | معايير ولوج ذوي الاحتياجات" },
      tags: ["ALSA", "Urbain", "Sécurité"]
    },
    {
      id: 4,
      image: partner4,
      brand: { fr: "Ghazala Voyages", ar: "غزالة إكسبريس للأسفار" },
      type: { fr: "Carrosserie Autocar Grand Confort", ar: "هيكل حافلات النقل الطويل الممتاز" },
      description: {
        fr: "Habillage aérodynamique et tôlerie de précision pour assurer un confort optimal et une longévité maximale face aux climats rudes.",
        ar: "تطوير صفائح صف معالجة ضد الصدأ مع انسيابية الهواء لضمان راحة الركاب ومقاومة العوامل الجوية الوعرة."
      },
      specs: { fr: "Capacité: 52 Places | Traitement anticorrosif", ar: "السعة: 52 مقعد | معالجة مضادة للتآكل" },
      tags: ["Ghazala", "Autocar", "Interurbain"]
    },
    {
      id: 5,
      image: partner5,
      brand: { fr: "SNTL Group", ar: "الشركة الوطنية للنقل واللوجستيك" },
      type: { fr: "Semi-Remorque Plateau Standardisé", ar: "مقطورات و نصف مقطورات شحن مسطحة" },
      description: {
        fr: "Harnachements industriels lourds conçus pour le transit portuaire et inter-cités de conteneurs maritimes et cargaisons lourdes.",
        ar: "هياكل تجرها الشاحنات الثقيلة مخصصة للموانئ والمسافات الطويلة لنقل حاويات الشحن البحري والأوزان الكبرى."
      },
      specs: { fr: "Charge utile: 32 Tonnes | Twistlocks ISO", ar: "الحمولة النافعة: 32 طن | نظام قفل Twistlocks" },
      tags: ["SNTL", "Transit", "Portuaire"]
    },
    {
      id: 6,
      image: partner6,
      brand: { fr: "CTM Messagerie", ar: "شركة CTM للركاب و البضائع" },
      type: { fr: "Cellule Isotherme Premium", ar: "حقيبة نقل مغلقة عازلة للحرارة والرطوبة" },
      description: {
        fr: "Compartiments isolés de transit bagages et colis urgents, conçus spécialement pour éviter les variations thermiques internes.",
        ar: "صناديق عازلة متقدمة لنقل الحقائب والطرود المستعجلة، تم تطويرها لمنع الرطوبة و التغيرات الحرارية المفاجئة."
      },
      specs: { fr: "Structure Polyurethane expansé hydrofuge", ar: "تركيبة بولي يوريثان عالية الكثافة المقاومة للماء" },
      tags: ["CTM", "Messagerie", "Colis"]
    },
    {
      id: 7,
      image: partner7,
      brand: { fr: "Agro-Logistique Benslimane", ar: "اللوجستيك الفلاحي الأخضر" },
      type: { fr: "Remorque Frigo Agroalimentaire", ar: "مقطورات تبريد مخصصة لقطاع الدواجن واللحوم" },
      description: {
        fr: "Système de ventilation latérale et planchers alu rainurés pour maintenir un flux de froid constant et homogène.",
        ar: "نظام تهوية جانبي وأرضيات ألمنيوم محززة للحفاظ على دوران هواء بارد مستمر ومتناسق طوال الرحلة."
      },
      specs: { fr: "ATP Classe C | Certifié Office de Sécurité UP", ar: "تصنيف ATP فئة C | معتمد لسلامة الأغذية" },
      tags: ["Agro-Bio", "Chaîne du Froid", "Viandes"]
    },
    {
      id: 8,
      image: partner8,
      brand: { fr: "Supratours ONCF", ar: "سوبراتورز التابعة لـ ONCF" },
      type: { fr: "Habillage & Tôlerie Flotte Navette", ar: "تقفيل وهياكل حافلات الربط السريع للقطارات" },
      description: {
        fr: "Ingénierie de châssis routiers et pièces de rechange métallurgiques de haute qualité pour la liaison inter-villes du réseau ferroviaire.",
        ar: "هندسة صفائح الهياكل وحوامل قطاع الغيار المعدنية بدقة متناهية لتنسيق الربط الطرق بقطارات السكك الحديدية."
      },
      specs: { fr: "Acier galvanisé 3mm | Résistance torsionnelle", ar: "حديد مجلفن 3 ملم | مقاوم لالتواءات الطرق الوعرة" },
      tags: ["Supratours", "ONCF", "Liaison"]
    }
  ];

  const sectionTitle = isRTL ? "شركاء و مراجع النجاح" : "Références & Partenaires de Confiance";
  const sectionSubtitle = isRTL 
    ? "مشاريع حقيقية صممت في مصنع بنسليمان لرواد النقل واللوجستيك بالمغرب" 
    : "Découvrez nos réalisations en circulation, fabriquées sur mesure pour les leaders du transport marocain";

  return (
    <section id="partners-reference" className="py-24 bg-slate-950 text-white relative border-t border-slate-900 overflow-hidden">
      {/* Decorative Lights */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-400 font-bold font-mono tracking-wider uppercase">
            <Building2 className="w-4 h-4 text-blue-400 animate-pulse" />
            <span>{isRTL ? "أسطول النخبة بالمغرب" : "Flotte Active Reconnue"}</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isRTL ? 'font-sans' : ''}`}>
            {sectionTitle}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto rounded-full" />
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {sectionSubtitle}
          </p>
        </div>

        {/* References Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clientReferences.map((ref) => (
            <motion.div
              key={ref.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: ref.id * 0.05 }}
              className="bg-slate-900/40 backdrop-blur-md border border-slate-850 hover:border-blue-500/20 hover:shadow-[0_0_30px_rgba(59,130,246,0.12)] rounded-2xl overflow-hidden group flex flex-col justify-between transition-all duration-300"
            >
              {/* Product picture - with referrerPolicy */}
              <div className="aspect-video bg-slate-950 relative overflow-hidden shrink-0">
                <img
                  src={ref.image}
                  alt={currentLang === 'ar' ? ref.brand.ar : ref.brand.fr}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-black/20" />
                
                {/* Micro tech indicators */}
                <div className={`absolute bottom-3 left-3 right-3 flex items-center justify-between text-[8px] font-mono text-slate-350 z-10 bg-slate-950/60 backdrop-blur-sm px-2 py-1 rounded border border-white/5`}>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {isRTL ? "مستمر في الخدمة" : "Active Delivery"}
                  </span>
                  <span>{ref.tags[0]}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className={`space-y-1.5 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-blue-400 font-bold block">
                    {isRTL ? ref.type.ar : ref.type.fr}
                  </span>
                  <h3 className="text-base font-black text-white group-hover:text-blue-300 transition-colors">
                    {isRTL ? ref.brand.ar : ref.brand.fr}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 pt-1">
                    {isRTL ? ref.description.ar : ref.description.fr}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
                  <div className={`text-[10px] font-mono text-slate-500 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <p>{isRTL ? ref.specs.ar : ref.specs.fr}</p>
                  </div>
                  <button
                    onClick={() => setSelectedRef(ref)}
                    className="p-1.5 bg-slate-950 hover:bg-blue-600 hover:text-white text-slate-400 rounded-lg border border-slate-850 hover:border-blue-500/20 transition-all"
                    title="Zoom de Réalisation"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Light Callout */}
        <div className="bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-transparent border border-blue-500/15 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center justify-between hover:border-blue-500/25 transition-all">
          <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
            <h3 className="text-lg font-extrabold text-white">
              {isRTL ? "هل تود تكييف هيكل شاحنتك لمعايير هؤلاء الرواد؟" : "Besoin de carrosser votre châssis selon les standards de l'élite ?"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isRTL 
                ? "خبرتنا البالغة وعلاقتنا الممتدة تضمن لكم تسليم هياكل بمعايير جودة ISO وحاصلة على تراخيص مطابقة دولية."
                : "Notre expertise pointue de longue date garantit des carrosseries rigoureusement homologuées bénéficiant de certifications réglementaires."}
            </p>
          </div>
          <a
            href="#contact"
            className={`px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-600/10 shrink-0 ${isRTL ? 'font-sans' : ''}`}
          >
            {isRTL ? "طلب استشارة لأسطولكم" : "Étudier un Plan pour votre Flotte"}
          </a>
        </div>

      </div>

      {/* Real-time details Lightbox Modal */}
      <AnimatePresence>
        {selectedRef && (
          <motion.div 
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRef(null)}
          >
            <motion.div 
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden relative"
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image box */}
              <div className="aspect-video w-full bg-slate-950 relative">
                <img
                  src={selectedRef.image}
                  alt={currentLang === 'ar' ? selectedRef.brand.ar : selectedRef.brand.fr}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating tags */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {selectedRef.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-0.5 bg-slate-950/80 border border-white/10 text-[9px] font-mono text-blue-400 font-bold rounded">
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedRef(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-950/80 border border-white/10 flex items-center justify-center font-extrabold text-white text-xs hover:bg-rose-600 hover:border-rose-500 transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Description body */}
              <div className={`p-6 sm:p-8 space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div className="space-y-1">
                  <span className="text-xs uppercase text-blue-400 font-bold font-mono tracking-widest">
                    {isRTL ? "مواصفات هيكل الوحدة" : "CARROSSERIE HOMOLOGUÉE"}
                  </span>
                  <h3 className="text-xl font-black text-white">
                    {isRTL ? selectedRef.brand.ar : selectedRef.brand.fr}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-500">
                    {isRTL ? selectedRef.type.ar : selectedRef.type.fr}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {isRTL ? selectedRef.description.ar : selectedRef.description.fr}
                </p>

                <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>{isRTL ? "بناء وطني معتمد" : "Conforme normes ATP & Maroc"}</span>
                  </div>
                  <span className="text-blue-400 font-bold">
                    {isRTL ? selectedRef.specs.ar : selectedRef.specs.fr}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
