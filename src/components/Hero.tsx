/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Navigation, MessageCircle, AlertCircle, Shield, Check, Star, Clock, MapPin } from 'lucide-react';
import { useTranslation } from '../useTranslation';

export default function Hero() {
  const { t } = useTranslation();
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const phoneNumber = '0683631248';
  const whatsappNumber = '355683631248'; 

  // Fast Geolocation purely for immediate WhatsApp sharing
  const getCoordinatesForWhatsApp = (
    onSuccess: (coords: { latitude: number; longitude: number; accuracy?: number }) => void,
    onError: (msg: string) => void
  ) => {
    if (!navigator.geolocation) {
      onError("GPS nuk mbështetet.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => onSuccess(position.coords),
      (err) => {
        console.warn("GPS request rejected or timed out:", err);
        if (err.code === err.PERMISSION_DENIED) {
          onError("Leja e GPS u refuzua nga shfletuesi.");
        } else {
          onError("Nuk mund të merreshin koordinatat live.");
        }
      },
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 0 }
    );
  };

  const handleWhatsAppWithLocation = () => {
    setGpsLoading(true);
    setGpsError(null);
    setFeedbackMsg(t('gpsNotice') || 'Duke marrë vendndodhjen tuaj për WhatsApp...');

    getCoordinatesForWhatsApp(
      (coords) => {
        const { latitude, longitude, accuracy } = coords;
        setGpsLoading(false);
        setFeedbackMsg(t('gpsSuccess') || 'Po lidheni me WhatsApp...');

        const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
        const messageText = `Përshëndetje Karrotrec Klevi! Ndodhem në këtë vendndodhje dhe kam nevojë për asistence: \n📍 Harta: ${mapUrl}\n[Saktësia: ~${Math.round(accuracy || 30)} metra]`;

        const encodedMsg = encodeURIComponent(messageText);
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMsg}`, '_blank');
      },
      (errorMsg) => {
        setGpsLoading(false);
        setGpsError(errorMsg);
        
        // Instant graceful WhatsApp fallback with clean default text
        setTimeout(() => {
          const fallbackText = encodeURIComponent("Përshëndetje Karrotrec Klevi! Kam nevojë për shërbim karrotreci. Ndodhem në rrugë, po ju dërgoj vendndodhjen e detajuar këtu.");
          window.open(`https://wa.me/${whatsappNumber}?text=${fallbackText}`, '_blank');
        }, 1500);
      }
    );
  };

  return (
    <section id="hero" className="relative liquid-bg text-white min-h-[92vh] flex flex-col justify-center overflow-hidden font-sans pt-8 pb-20">
      {/* Background Ambient Mesh Layer */}
      <div className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.035]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598254457788-bbf70be5f0e3?auto=format&fit=crop&q=80&w=1600')" }}></div>
      
      {/* SUNRISE HORIZON / Curved flare matching the visionOS aesthetics */}
      <div className="absolute -bottom-[160px] sm:-bottom-[240px] left-1/2 -translate-x-1/2 w-[180%] sm:w-[130%] h-[320px] sm:h-[420px] bg-gradient-to-t from-[#FF9F0A]/20 via-[#FF9F0A]/5 to-transparent rounded-[100%] blur-3xl opacity-80 pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Floating Safety / Urgent Pill - Apple Dynamic Island style with breathing pulse */}
        <div className="inline-flex items-center space-x-2.5 bg-white/5 border border-white/15 px-4 py-2 rounded-full text-white text-[11px] sm:text-xs font-semibold tracking-widest mb-10 animate-fade-in backdrop-blur-2xl shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] absolute inline-flex h-full w-full rounded-full bg-[#FF375F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF375F]"></span>
          </span>
          <span className="font-display uppercase tracking-widest text-[#FFC14D]">{t('urgentAlert') || 'DISPEÇERI LIVE 24/7'}</span>
        </div>

        {/* Main Brand & Hero Header (Apple-inspired thin & heavy pairing) */}
        <div className="text-center max-w-3xl">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-light tracking-tight leading-[1.05] text-white select-none">
            {(() => {
              const titleText = t('heroTitle2') || "Karrotrec Klevi";
              const charArray = Array.from(titleText);
              
              const getGroupIndex = (idx: number): number => {
                if (idx === 0 || idx === 14) return 0;
                if (idx === 1 || idx === 13) return 1;
                if (idx === 2 || idx === 3 || idx === 12) return 2;
                if (idx === 4 || idx === 11) return 3;
                if (idx === 5 || idx === 10) return 4;
                if (idx === 6 || idx === 8) return 5;
                if (idx === 7 || idx === 9) return 6;
                return Math.min(idx, charArray.length - 1 - idx);
              };

              return (
                <span className="inline-flex flex-wrap justify-center font-bold">
                  {charArray.map((char, index) => {
                    const groupIdx = getGroupIndex(index);
                    const delayInSeconds = groupIdx * 0.25;
                    
                    return (
                      <span
                        key={index}
                        className="inline-block relative whitespace-pre transition-all duration-300"
                        style={{
                          animation: `sequentialLetterGlow 4s cubic-bezier(0.16, 1, 0.3, 1) infinite`,
                          animationDelay: `${delayInSeconds}s`,
                        }}
                      >
                        {char}
                      </span>
                    );
                  })}
                </span>
              );
            })()}
          </h1>
          
          <p className="mt-5 text-sm sm:text-base text-neutral-300 font-sans max-w-xl mx-auto leading-relaxed tracking-wide font-normal">
            {t('heroSub') || 'Shërbim i shpejtë karrotreci në Mallakastër, Fier dhe mbarë Shqipërinë. Na dërgoni vendndodhjen tuaj ose na telefononi direkt për asistencë imediate.'}
          </p>
        </div>

        {/* IMMERSIVE AUTOMOTIVE DASHBOARD BENTO - Side-by-Side Grid Layout */}
        <div className="mt-12 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10 text-left">
          
          {/* LEFT BENTO COLUMN: Quick Action Control Panel */}
          <div className="lg:col-span-7 flex w-full">
            <div className="w-full bg-white/[0.04] border border-white/15 rounded-[32px] p-6 sm:p-8 backdrop-blur-[30px] saturate-[180%] shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.15)] relative transition-all duration-500 hover:border-[#FF9F0A]/30 group overflow-hidden flex flex-col justify-between">
              {/* Subtle moving warm bloom inside card */}
              <div className="absolute -bottom-24 -left-12 -right-12 h-36 bg-gradient-to-t from-[#FF9F0A]/10 via-[#FFC14D]/5 to-transparent blur-2xl pointer-events-none opacity-40 group-hover:opacity-75 transition-all duration-700"></div>
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-center text-[10px] uppercase tracking-[0.18em] font-display font-semibold text-neutral-400 mb-6 font-sans">
                    {t('contactMethod') || 'ZGJIDHNI NJË METODË KONTAKTI'}
                  </h3>

                  <div className="space-y-5">
                    {/* Primary Call Action with rotating red light border */}
                    <div className="relative w-full p-[2px] rounded-[22px] overflow-hidden bg-neutral-950/80 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_32px_rgba(255,55,95,0.25)] hover:shadow-[0_12px_45px_rgba(255,55,95,0.45)] group/callbtn">
                      <div className="absolute inset-[-400%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_35deg,#FF375F_90deg,#FF375F_120deg,transparent_180deg,transparent_215deg,#FF375F_270deg,#FF375F_300deg,transparent_360deg)] pointer-events-none" />
                      
                      <a
                        id="hero-urgency-call-btn"
                        href={`tel:${phoneNumber}`}
                        className="relative z-10 flex w-full items-center justify-between bg-white text-neutral-950 hover:bg-neutral-50 font-extrabold text-xs py-5 px-5 sm:px-6 rounded-[20px] transition-all"
                      >
                        <span className="flex items-center space-x-3">
                          <span className="bg-[#FF375F] text-white p-2.5 rounded-xl group-hover/callbtn:scale-105 transition-transform">
                            <Phone className="fill-white text-white font-bold" size={14} />
                          </span>
                          <span className="font-display tracking-[0.05em] text-neutral-950 block uppercase text-sm font-black">{t('callTowingBtn') || 'TELEFONO TANI'}</span>
                        </span>
                        <span className="text-[9px] bg-[#FF375F]/10 border border-[#FF375F]/20 text-[#FF375F] font-mono px-2.5 py-1 rounded-full font-bold animate-pulse">
                          IMEDIAT
                        </span>
                      </a>
                    </div>

                    {/* WhatsApp Geolocation capsule with premium visionOS button glow */}
                    <button
                      id="hero-whatsapp-gps-btn"
                      onClick={handleWhatsAppWithLocation}
                      disabled={gpsLoading}
                      className="w-full group flex items-center justify-between bg-gradient-to-r from-[#30D158] to-[#128C7E] hover:from-[#34c759] hover:to-[#0f7267] hover:shadow-[0_12px_36px_rgba(48,209,88,0.35)] transition-all duration-300 disabled:opacity-50 text-white font-bold py-4.5 px-6 rounded-[24px] active:scale-[0.98] border border-white/10 shadow-lg cursor-pointer"
                    >
                      <span className="flex items-center space-x-3 text-left">
                        <span className="relative w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300">
                          <MessageCircle size={20} className="fill-[#30D158] text-[#30D158]" />
                          <Phone size={9} className="fill-white text-white absolute translate-x-[0.5px] -translate-y-[0.5px]" />
                        </span>
                        <div>
                          <span className="block text-xs uppercase tracking-wider font-display text-white font-bold">{t('whatsappGpsBtn') || 'DËRGO VENDNDODHJEN TUAJ'}</span>
                          <span className="block text-[10px] text-emerald-50 font-normal font-sans mt-0.5">{t('whatsappGpsBtnSub') || 'Hap GPS automatikisht në WhatsApp'}</span>
                        </div>
                      </span>
                      <Navigation size={15} className="text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Geolocation feedback or errors */}
                {(gpsLoading || gpsError || feedbackMsg) && (
                  <div className="mt-5 p-4 rounded-2xl bg-black/40 border border-white/5 text-xs text-center space-y-1 backdrop-blur-md">
                    {gpsLoading && (
                      <div className="flex items-center justify-center space-x-2 text-[#FF9F0A] font-mono text-[10px] tracking-wider uppercase">
                        <span className="animate-spin text-xs">⏳</span>
                        <span>{feedbackMsg}</span>
                      </div>
                    )}
                    {gpsError && (
                      <div className="flex items-center justify-center space-x-2 text-[#FF375F] font-sans text-xs">
                        <AlertCircle size={14} className="flex-shrink-0" />
                        <span>{gpsError}</span>
                      </div>
                    )}
                    {!gpsLoading && feedbackMsg && !gpsError && (
                      <div className="flex items-center justify-center space-x-2 text-[#30D158] font-mono text-[10px]">
                        <Check size={14} className="flex-shrink-0 text-[#30D158]" />
                        <span>{feedbackMsg}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-8 flex items-center justify-center space-x-3 text-[10px] text-neutral-400 border-t border-white/5 pt-4 uppercase tracking-widest font-mono">
                  <Shield size={11} className="text-[#FF9F0A]" />
                  <span>{t('record') || 'NDIHMA E SHPEJTË ME SIGURI TË PLOTË'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT BENTO COLUMN: Tesla Cockpit Gauges & Real-time Info */}
          <div className="lg:col-span-5 w-full flex">
            <div className="glass-card p-6 sm:p-8 relative overflow-hidden group w-full flex flex-col justify-between">
              <div className="absolute -top-24 -right-12 w-48 h-48 bg-[#00E5FF]/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="relative z-10">
                <h3 className="text-left text-[10px] uppercase tracking-[0.18em] font-display font-medium text-neutral-400 mb-6 flex items-center justify-between">
                  <span>METRIKAT E KABINËS</span>
                  <span className="text-[#00E5FF] animate-pulse flex items-center gap-1.5 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] inline-block animate-ping"></span>
                    SATELLITE LIVE
                  </span>
                </h3>
   
                {/* Bento circle gauges grid */}
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Gauge 1: Response Time */}
                  <div className="bg-[#0c182e]/60 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group/gauge hover:border-[#00E5FF]/25 transition-all duration-300">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="32" className="stroke-white/5 fill-transparent" strokeWidth="3" />
                        <circle cx="40" cy="40" r="32" className="stroke-[#00E5FF] fill-transparent animate-dash-slow" strokeWidth="4" strokeDasharray="200" strokeDashoffset="55" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 229, 255, 0.4))' }} />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xs font-black font-display text-white">~15</span>
                        <span className="text-[7px] text-[#00E5FF] uppercase font-mono tracking-widest">MINUTA</span>
                      </div>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-neutral-300 mt-3">KOHA E MBËRRITJES</span>
                  </div>
   
                  {/* Gauge 2: Signal / GPS Quality */}
                  <div className="bg-[#0c182e]/60 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group/gauge hover:border-[#0091FF]/25 transition-all duration-300">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="32" className="stroke-white/5 fill-transparent" strokeWidth="3" />
                        <circle cx="40" cy="40" r="32" className="stroke-[#0091FF] fill-transparent animate-dash-slow" strokeWidth="4" strokeDasharray="200" strokeDashoffset="25" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 145, 255, 0.4))' }} />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xs font-black font-display text-[#0091FF]">99%</span>
                        <span className="text-[7px] text-neutral-400 uppercase font-mono">GPS OK</span>
                      </div>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-neutral-300 mt-3">SINJAL SATELITOR</span>
                  </div>
   
                  {/* Gauge 3: Driver Readyiness State */}
                  <div className="bg-[#0c182e]/60 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group/gauge hover:border-[#00F5D4]/25 transition-all duration-300 col-span-2 sm:col-span-1">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="32" className="stroke-white/5 fill-transparent" strokeWidth="3" />
                        <circle cx="40" cy="40" r="32" className="stroke-[#00F5D4] fill-transparent animate-dash-slow" strokeWidth="4" strokeDasharray="200" strokeDashoffset="15" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(0, 245, 212, 0.4))' }} />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-[10px] font-black font-display text-[#00F5D4] uppercase">GATI</span>
                        <span className="text-[7px] text-neutral-400 uppercase font-mono">24 SHËRBIM</span>
                      </div>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-neutral-300 mt-3">STAF OPERATIV</span>
                  </div>
   
                  {/* Gauge 4: Security rating */}
                  <div className="bg-[#0c182e]/60 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group/gauge hover:border-[#40C8FF]/25 transition-all duration-300 col-span-2 sm:col-span-1">
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="32" className="stroke-white/5 fill-transparent" strokeWidth="3" />
                        <circle cx="40" cy="40" r="32" className="stroke-[#40C8FF] fill-transparent animate-dash-slow" strokeWidth="4" strokeDasharray="200" strokeDashoffset="5" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px rgba(64, 200, 255, 0.4))' }} />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-xs font-black font-display text-white">100%</span>
                        <span className="text-[7px] text-[#40C8FF] uppercase font-mono">SIGURI</span>
                      </div>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-neutral-300 mt-3">SIGURIA rrugore</span>
                  </div>
   
                </div>
              </div>
   
              {/* Dynamic internal dashboard terminal-logs for pristine car aesthetics */}
              <div className="mt-6 bg-[#070d19]/80 border border-white/5 rounded-2xl p-4 text-left space-y-2">
                <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-[0.18em] text-[#00E5FF]">
                  <span>PULSI dypalësh</span>
                  <span className="text-neutral-500 font-bold font-mono">DASHBOARD v3.2</span>
                </div>
                <div className="font-mono text-[9px] text-[#00E5FF]/80 space-y-1">
                  <div className="flex justify-between">
                    <span>MOTO e sherbimit :</span>
                    <span className="text-white font-bold">KOMODITET & GARANCI</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mbulueshmeria :</span>
                    <span className="text-[#00F5D4] font-bold">MALLAKASTËR & FIER</span>
                  </div>
                </div>
              </div>
   
            </div>
          </div>

        </div>

        {/* Floating Apple trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-neutral-300 text-xs">
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full backdrop-blur-md shadow-md">
            <div className="flex text-[#FF9F0A]">
              {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-[#FF9F0A] text-[#FF9F0A]" />)}
            </div>
            <span className="text-white font-semibold flex items-center gap-1">5.0 <span className="text-neutral-400 font-normal">Yje</span></span>
            <span className="text-neutral-400 font-mono text-[11px]">• Klevi Towing</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2.5 rounded-full backdrop-blur-md hover:border-[#FF9F0A]/40 transition-all shadow-md cursor-pointer" onClick={() => { window.location.href = `tel:${phoneNumber}`; }}>
            <span className="w-1.5 h-1.5 bg-[#30D158] rounded-full animate-ping"></span>
            <span className="text-white font-medium">{t('subText') || 'Karrotrec Klevi Non-Stop'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
