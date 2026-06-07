import React from 'react';
import { motion } from 'motion/react';
import { 
  Target, Eye, Award, Cpu, GraduationCap, Building2, User, HelpCircle, ShieldAlert 
} from 'lucide-react';
import { Language, TranslationSet, TeamMember } from '../types';
import { teamMembers } from '../translations';
import managerPhoto from '../../732ca230d3fcbbe7277a2223858b523d~tplv-tiktokx-cropcenter_1080_1080.jpeg';

interface AboutAndTeamProps {
  currentLang: Language;
  translations: TranslationSet;
}

export default function AboutAndTeam({ currentLang, translations }: AboutAndTeamProps) {
  const isRTL = currentLang === 'ar';

  // Mission Vision Goal setup
  const philosophyCards = [
    {
      id: 'mission',
      title: translations.ourMissionTitle,
      desc: translations.ourMissionDesc,
      icon: Target,
      color: "border-blue-500/20 text-blue-400 bg-blue-500/10"
    },
    {
      id: 'vision',
      title: translations.ourVisionTitle,
      desc: translations.ourVisionDesc,
      icon: Eye,
      color: "border-indigo-500/20 text-indigo-400 bg-indigo-500/10"
    },
    {
      id: 'goal',
      title: translations.ourGoalTitle,
      desc: translations.ourGoalDesc,
      icon: Award,
      color: "border-emerald-500/20 text-emerald-400 bg-emerald-500/10"
    }
  ];

  // Strengths and commitments list
  const commitments = [
    {
      id: 'tech',
      icon: Cpu,
      title: translations.teamExperienceTitle,
      desc: translations.teamExperienceDesc
    },
    {
      id: 'innov',
      icon: SparklesIcon,
      title: translations.innovationTitle,
      desc: translations.innovationDesc
    },
    {
      id: 'prod',
      icon: Building2,
      title: translations.productivityTitle,
      desc: translations.productivityDesc
    }
  ];

  // Helper function because Lucide can clash on Sparkles icon if not careful
  function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
        <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5Z" />
        <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" />
      </svg>
    );
  }

  return (
    <section id="about" className="py-24 bg-slate-950 text-white relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
        
        {/* PHILOSOPHY TRIO (Mission, Vision, Goal) */}
        <div className="grid md:grid-cols-3 gap-8">
          {philosophyCards.map((pCard, idx) => {
            const Icon = pCard.icon;
            return (
              <motion.div
                key={pCard.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-850 p-6 shadow-sm flex flex-col justify-between hover:border-blue-500/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.08)] transition-all duration-300 ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`p-3 rounded-xl ${pCard.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">
                    {pCard.title}
                  </h3>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed flex-grow">
                  {pCard.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* STRENGTHS & REGIONAL COMMITMENTS (RSE) */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Section left (or right if RTL) values */}
          <div className={`lg:col-span-6 space-y-8 ${isRTL ? 'text-right lg:order-last' : 'text-left'}`}>
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                {isRTL ? "مبادئ قوتنا وتفوقنا" : "Ce qui nous démarque"}
              </span>
              <h3 className={`text-2xl md:text-3xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
                {translations.strengthsTitle}
              </h3>
              <p className="text-slate-405 text-sm">
                {translations.strengthsSubtitle}
              </p>
            </div>

            <div className="space-y-6">
              {commitments.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <div 
                    key={item.id} 
                    className={`flex gap-4 items-start ${isRTL ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                      <ItemIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-100">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section corporate responsibility (RSE in Benslimane) */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900/40 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-850 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
              
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="p-3 bg-indigo-500/10 border border-indigo-500/25 rounded-xl text-indigo-400 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm uppercase text-slate-500 font-mono tracking-widest">
                    {translations.corporateResponsibilityTitle}
                  </h4>
                  <p className="text-base font-extrabold text-white">
                    {translations.regionalValueTitle}
                  </p>
                </div>
              </div>

              <div className={`space-y-4 text-xs sm:text-sm text-slate-400 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                <p>
                  {translations.regionalValueDesc}
                </p>
                <div className="h-px bg-slate-800/40" />
                <p className="font-semibold text-slate-200">
                  {isRTL ? "مبادرة رعاية المهندسين والتقنيين الشباب :" : "Initiative d’accès à l'emploi :"}
                </p>
                <p className="text-xs">
                  {translations.youthOpportunitiesDesc}
                </p>
              </div>

              {/* Decorative badges */}
              <div className={`flex flex-wrap gap-2 pt-2 justify-start ${isRTL ? 'flex-row-reverse' : ''}`}>
                <span className="px-2.5 py-1 bg-slate-950 border border-slate-850 text-slate-400 text-[10px] uppercase font-bold rounded-md">
                  {isRTL ? "جهة بنسليمان" : "Région Benslimane"}
                </span>
                <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] uppercase font-bold rounded-md">
                  {isRTL ? "تشغيل الشباب" : "Insertion Professionnelle"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* EXECUTIVE MANAGEMENT TEAM */}
        <div className="pt-12 space-y-12">
          
          {/* Section Team Title */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              {isRTL ? "منظومتنا القيادية" : "Direction générale"}
            </span>
            <h2 className={`text-3xl font-extrabold text-white tracking-tight ${isRTL ? 'font-sans' : ''}`}>
              {translations.teamTitle}
            </h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
            <p className="text-slate-400 text-sm">
              {translations.teamSubtitle}
            </p>
          </div>

          {/* Leaders profile Card grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => {
              const isManager = member.name === "Mr IMAD FAKRI";
              const memberImage = isManager ? managerPhoto : undefined;

              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: idx * 0.15 }}
                  className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-850 overflow-hidden shadow-sm hover:border-blue-500/20 group flex flex-col justify-between"
                >
                  {/* Portrait Placeholder or Real Photo */}
                  <div className="aspect-square bg-gradient-to-tr from-slate-900 to-slate-950 flex flex-col items-center justify-center relative overflow-hidden shrink-0">
                    {memberImage ? (
                      <>
                        <img
                          src={memberImage}
                          alt={member.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                        
                        {/* Elite label */}
                        <div className="absolute top-3 right-3 px-2 py-0.5 bg-blue-600 border border-blue-500/30 rounded text-[8px] uppercase tracking-wider font-extrabold text-white font-mono z-10">
                          {isRTL ? "المدير العام والمالي" : "DG & Finances"}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-blue-500/[0.03] group-hover:bg-blue-500/[0.06] transition-colors" />
                        
                        {/* Circle Initial silhouette */}
                        <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white text-2xl font-black font-mono tracking-tight shadow-xl group-hover:scale-105 transition-transform duration-300">
                          {member.avatarPlaceholderText}
                        </div>

                        <div className="mt-4 text-center space-y-1">
                          <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-[9px] uppercase tracking-wider font-extrabold text-blue-400 inline-block font-mono">
                            {isRTL ? "مكان مخصص للصورة" : "Profil Photo"}
                          </span>
                          <p className="text-[10px] text-slate-500 max-w-[200px] leading-tight px-4">
                            {isRTL ? "مكان مخصص لصورة العضو" : "Emplacement réservé à la photo"}
                          </p>
                        </div>
                      </>
                    )}

                    {/* Small layout decorative lines */}
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between text-[8px] font-mono text-slate-400 z-10 bg-slate-950/40 backdrop-blur-sm px-1.5 py-0.5 rounded border border-white/5">
                      <span>ALIMAD DIRECTOIRE</span>
                      <span>{member.name.split(' ').slice(-1)[0]}</span>
                    </div>
                  </div>

                  {/* Body text information */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <h4 className="text-base font-black text-white">{member.name}</h4>
                      <h5 className="text-xs font-bold text-blue-405 leading-none">
                        {isRTL ? member.role.ar : member.role.fr}
                      </h5>
                      <p className="text-xs text-slate-400 leading-relaxed pt-2">
                        {isRTL ? member.bio.ar : member.bio.fr}
                      </p>
                    </div>

                    <div className={`mt-6 pt-4 border-t border-slate-800 flex justify-between text-[10px] font-mono text-slate-500 uppercase ${
                      isRTL ? 'flex-row-reverse' : ''
                    }`}>
                      <span>Status: Executive</span>
                      <span>MA_ALIMAD_BOARD</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
