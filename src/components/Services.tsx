/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useTranslation } from '../useTranslation';
import { 
  Wrench, 
  ShieldAlert, 
  Zap, 
  Sparkles, 
  Truck, 
  Compass, 
  Globe, 
  Clock, 
  Lock,
  ArrowRight
} from 'lucide-react';

interface ServiceItem {
  id: string;
  iconName: string;
  badge?: string;
  title: string;
  description: string;
  subServices?: string[];
  bgImage?: string;
}

function ServiceCard({ 
  service, 
  mapIcon, 
  t 
}: { 
  service: ServiceItem; 
  mapIcon: (name: string) => React.ReactNode; 
  t: (key: string) => string; 
  key?: any;
}) {
  const [isTouched, setIsTouched] = useState(false);

  // Combine both touch (finger down) and mouse click gestures to satisfy standard touch and tap actions
  const triggerActive = () => setIsTouched(true);
  const triggerInactive = () => setIsTouched(false);

  return (
    <div 
      onTouchStart={triggerActive}
      onTouchEnd={triggerInactive}
      onTouchCancel={triggerInactive}
      onMouseDown={triggerActive}
      onMouseUp={triggerInactive}
      onMouseLeave={triggerInactive}
      className="glass-card p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden w-[290px] sm:w-[350px] shrink-0 snap-center min-h-[480px] sm:min-h-[510px] select-none cursor-pointer"
    >
      {/* Live Photo background option from Admin, or fallback gradient */}
      {service.bgImage ? (
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img 
            src={service.bgImage} 
            alt={service.title} 
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            style={{
              transform: isTouched ? 'scale(1.1)' : undefined
            }}
            referrerPolicy="no-referrer"
          />
          {/* Main Dark overlay gradient that is semi-transparent to show the background photo by default, fading to 0% on hover or touch */}
          <div 
            className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/75 to-neutral-950/30 transition-all duration-500 opacity-80 group-hover:opacity-0"
            style={{
              opacity: isTouched ? 0 : undefined,
              pointerEvents: 'none'
            }}
          />
        </div>
      ) : (
        <>
          {/* Reference-matching ambient cyan rise gradient inside the glassy card */}
          <div 
            className="absolute -bottom-16 -left-12 -right-12 h-28 bg-gradient-to-t from-[#00E5FF]/15 via-[#0091FF]/5 to-transparent blur-2xl pointer-events-none opacity-40 group-hover:opacity-85 group-hover:-bottom-10 transition-all duration-700"
            style={{
              opacity: isTouched ? 0 : undefined
            }}
          />
        </>
      )}
      
      {/* Subtle top-right flare */}
      <div 
        className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/[0.015] to-transparent rounded-bl-full pointer-events-none z-10 transition-all duration-500"
        style={{
          opacity: isTouched ? 0 : 1
        }}
      />
      
      {/* Card top half: Icon, Badge and Title */}
      <div 
        className="relative z-10 flex flex-col transition-all duration-500 ease-in-out"
        style={{
          transform: isTouched ? 'translateY(-200px)' : 'translateY(0)',
          opacity: isTouched ? 0 : 1
        }}
      >
        {/* Header block with icon and Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="bg-neutral-950/80 text-amber-500 p-3 rounded-full border border-white/5 shadow-[0_4px_12px_rgba(0,0,0,0.4)] group-hover:bg-amber-500 group-hover:text-neutral-950 group-hover:border-amber-400 transition-all duration-500 flex items-center justify-center w-12 h-12">
            {mapIcon(service.iconName)}
          </div>
          {service.badge && (
            <span className="text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-white/[0.04] text-neutral-300 border border-white/5">
              {service.badge}
            </span>
          )}
        </div>

        {/* Title: Will move vertical out of bounds on mobile touch */}
        <h3 className="text-lg sm:text-xl font-display font-medium text-white tracking-tight group-hover:text-amber-500 transition-colors leading-tight">
          {service.title}
        </h3>
      </div>

      {/* Flex spacer */}
      <div className="flex-grow"></div>

      {/* Card bottom half: Writings & Specifications placed just above call button. Moves horizontal out of bounds on touched */}
      <div 
        className="relative z-10 mt-6 pt-4 border-t border-white/5 transition-all duration-500 ease-in-out"
        style={{
          transform: isTouched ? 'translateX(380px)' : 'translateX(0)',
          opacity: isTouched ? 0 : 1
        }}
      >
        {/* Main description */}
        <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">
          {service.description}
        </p>

        {/* Sub services / bullet items (specifications/features List) */}
        {service.subServices && (
          <ul className="mt-3.5 space-y-2 border-t border-white/5 pt-3.5">
            {service.subServices.map((sub, sIdx) => (
              <li key={sIdx} className="flex items-start text-[11px] text-neutral-400">
                <span className="text-amber-500 mr-2 font-mono font-bold">•</span>
                <span>{sub}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action Button linked to direct Phone Call. Stays fully visible and static when touched */}
      <div 
        className="mt-5 pt-4 border-t border-white/5 relative z-10 transition-all duration-500 ease-in-out"
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = 'tel:0683631248';
          }}
          className={`inline-flex items-center font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
            isTouched ? 'text-amber-400 scale-102 font-extrabold drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]' : 'text-neutral-400 hover:text-amber-500'
          }`}
        >
          <span>{t('callTowingBtn') || 'Thirr Karrotrecin Tani'}</span>
          <ArrowRight size={12} className="ml-1.5 transform group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}

export default function Services() {
  const { t, getServices } = useTranslation();
  const servicesList = getServices();

  // Map string name to actual icon components safely
  const mapIcon = (name: string) => {
    switch (name) {
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-rose-500" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'Truck': return <Truck className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5 text-amber-500" />;
      case 'Globe': return <Globe className="w-5 h-5 text-sky-400" />;
      case 'Clock': return <Clock className="w-5 h-5 text-emerald-400" />;
      case 'Lock': return <Lock className="w-5 h-5" />;
      default: return <Wrench className="w-5 h-5" />;
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sherbimet" className="relative py-24 bg-transparent text-white scroll-mt-20 overflow-hidden font-sans">
      {/* Decorative radial backs for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00E5FF]/[0.02] rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-white/[0.03] text-neutral-300 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-white/5">
            {t('proTowSolutions')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-light uppercase tracking-tight text-white animate-fade-in">
            {t('ourMainServices')} <span className="font-bold bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">{t('mainWord')}</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto font-sans tracking-wide">
            {t('servicesSubText')}
          </p>
        </div>

        {/* Scroll Hint */}
        <div className="flex justify-center items-center space-x-2 text-[9px] text-neutral-500 mb-6 font-mono uppercase tracking-widest">
          <span className="w-1.5 h-1.5 bg-amber-500/80 rounded-full animate-ping"></span>
          <span>{t('slideHint')}</span>
        </div>

        {/* Services Horizontal Row with Glass Cards */}
        <div className="flex overflow-x-auto gap-6 pb-8 pt-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {servicesList.map((service: any) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              mapIcon={mapIcon} 
              t={t} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}
