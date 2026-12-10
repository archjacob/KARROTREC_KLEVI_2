/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GalleryItem } from '../types';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { useTranslation } from '../useTranslation';

interface GallerySectionProps {
  galleryItems: GalleryItem[];
}

export default function GallerySection({ galleryItems }: GallerySectionProps) {
  const { lang, t } = useTranslation();

  const isSq = lang === 'sq';
  const realWorksLabel = isSq ? 'PUNËT TONA REALE' : 'OUR ACTUAL WORK';
  const realViewLabel = isSq ? 'Pamje Reale' : 'Real Shot';
  const emptyGalleryLabel = isSq 
    ? 'Nuk ka ende foto të postuara në galeri. Hyni si admin për të shtuar punën tuaj të parë!' 
    : 'No images added in the gallery yet. Login as admin to add your first work!';

  // Helper to translate dynamic initial gallery titles if standard Sq is active
  const getLocalizedTitle = (item: GalleryItem) => {
    if (lang === 'sq') return item.title;
    // Simple custom overrides for initial items in English/etc. to make it spotless
    if (item.title.includes('Tërheqje urgjente në autostradë')) {
      return t('serviceAutoTowing') || 'Highway Emergency Towing';
    }
    if (item.title.includes('Transport i mjeteve luksoze sportive')) {
      return t('serviceLuxury') || 'Luxury Sportscar Transport';
    }
    if (item.title.includes('Asistencë rrugore e plotë')) {
      return t('serviceHeavy') || 'Full Heavy Roadside Assistance';
    }
    return item.title;
  };

  const getLocalizedDesc = (item: GalleryItem) => {
    if (lang === 'sq') return item.description;
    if (item.description.includes('Autostrada Durrës-Tiranë')) {
      return 'Durres-Tirana Highway, safely retrieved and delivered within 30 minutes.';
    }
    if (item.description.includes('Mbështetje hidraulike e avancuar')) {
      return 'Advanced hydraulic platforms safely towing high-end sport vehicles without damage.';
    }
    if (item.description.includes('Zgjidhje rrugore e vështirë')) {
      return 'Challenging offroad rescue from extreme terrain with specialized winch support.';
    }
    return item.description;
  };

  return (
    <section id="galeria" className="relative py-24 bg-transparent text-white scroll-mt-20 overflow-hidden font-sans">
      {/* Dynamic back decoration radial blur glow */}
      <div className="absolute top-1/2 left-1/12 w-[350px] h-[350px] bg-[#00E5FF]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-amber-500/10 text-amber-500 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 border border-amber-500/10">
            {realWorksLabel}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-medium uppercase tracking-tight text-white">
            {t('galleryTitle') || 'Galeria e '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-bold">
              {t('galleryWord') || 'Reale'}
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans max-w-xl mx-auto">
            {t('gallerySub') || 'Shikoni fotot reale nga operacionet tona të tërheqjes në të gjithë vendin.'}
          </p>
        </div>

        {/* Scroll Hint */}
        <div className="flex justify-center items-center space-x-2 text-[10px] text-neutral-400 mb-6 font-mono uppercase tracking-wider">
          <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
          <span>{t('slideHint') || 'Rrëshqitni horizontalisht për të parë galerinë'}</span>
        </div>

        {/* Gallery Horizontal Row with glassmorphic style cards */}
        <div className="flex overflow-x-auto gap-6 pb-8 pt-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className="group glass-card overflow-hidden border-white/10 hover:border-[#00E5FF]/40 rounded-[28px] w-[280px] sm:w-[320px] shrink-0 snap-start flex flex-col justify-between scroll-smooth relative"
            >
              {/* Reference-matching ambient cyan rise gradient inside the glassy card */}
              <div className="absolute -bottom-16 -left-12 -right-12 h-24 bg-gradient-to-t from-[#00E5FF]/15 via-[#0091FF]/5 to-transparent blur-2xl pointer-events-none opacity-40 group-hover:opacity-85 group-hover:-bottom-8 transition-all duration-700"></div>
              
              {/* Image box */}
              <div className="relative overflow-hidden aspect-[4/3] bg-neutral-900 flex items-center justify-center relative z-10">
                <img 
                  src={item.imageUrl} 
                  alt={getLocalizedTitle(item)} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-amber-500 bg-neutral-950/90 px-2.5 py-1 rounded border border-white/5">
                    {realViewLabel}
                  </span>
                </div>
              </div>

              {/* Text content block */}
              <div className="p-5 flex-grow flex flex-col justify-between relative z-10">
                <div>
                  <h4 className="font-display font-medium text-sm text-white tracking-tight leading-snug group-hover:text-amber-400 transition-colors">
                    {getLocalizedTitle(item)}
                  </h4>
                  <p className="mt-2 text-[11px] text-neutral-400 leading-relaxed font-sans line-clamp-3">
                    {getLocalizedDesc(item)}
                  </p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] text-neutral-500 font-mono uppercase tracking-widest">
                  <span className="flex items-center">
                    <Calendar size={9} className="mr-1 text-amber-500" />
                    {new Date(item.uploadedAt).toLocaleDateString(lang === 'sq' ? "sq-AL" : "en-US", {day: "numeric", month: "short", year: "numeric"})}
                  </span>
                  <span className="font-sans font-bold text-neutral-600">Klevi Towing</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic empty state just in case of empty array */}
        {galleryItems.length === 0 && (
          <div className="text-center py-12 text-neutral-400 border border-dashed border-white/10 rounded-3xl bg-white/5 backdrop-blur-lg">
            <p className="font-sans text-xs">{emptyGalleryLabel}</p>
          </div>
        )}

      </div>
    </section>
  );
}
