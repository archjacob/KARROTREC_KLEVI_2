/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Phone, CheckCircle, Shield, Menu, X, Landmark, Award, Globe, MoreVertical, Key } from 'lucide-react';
import { LANGUAGES, useTranslation } from '../useTranslation';

interface HeaderProps {
  onAdminToggle: () => void;
  isAdminOpen: boolean;
}

export default function Header({ onAdminToggle, isAdminOpen }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  
  const { lang: selectedLang, t } = useTranslation();
  
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileLangDropdownOpen, setMobileLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const phoneNumber = '0683631248';
  const displayPhoneNumber = '068 363 1248';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) {
        setMobileLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (code: string) => {
    localStorage.setItem('klevi_lang', code);
    window.dispatchEvent(new CustomEvent('klevi_language_change', { detail: code }));
  };

  const currentLangObj = LANGUAGES.find(l => l.code === selectedLang) || LANGUAGES[0];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show if near the top (top 40px) to maintain a good user feeling
      if (currentScrollY <= 40) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down -> hide the header
        setVisible(false);
      } else {
        // Scrolling up -> show the header immediately
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'sherbimet', 'galeria', 'klientet'];
    const handleScrollActive = () => {
      const scrollPosition = window.scrollY + 220; // safe offset for section detection

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollActive);
    return () => window.removeEventListener('scroll', handleScrollActive);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', label: t('hero') },
    { id: 'sherbimet', label: t('sherbimet') },
    { id: 'galeria', label: t('galeria') },
    { id: 'klientet', label: t('klientet') },
  ];

  return (
    <div className={`sticky top-0 z-50 w-full p-2 sm:p-4 transition-all duration-300 transform ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
      <header className="glass-panel max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 rounded-[36px] flex items-center justify-between transition-all duration-300 hover:shadow-[0_24px_80px_rgba(0,229,255,0.18),0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-[40px] saturate-[180%] border-white/15 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none z-0"></div>
        <div className="relative z-10 flex items-center justify-between w-full">
          {/* Logo / Brand with modern Liquid Glass glass badge */}
          <div 
            className="flex items-center space-x-3 cursor-pointer select-none group" 
            onClick={() => {
              if (isAdminOpen) onAdminToggle();
              setTimeout(() => scrollToSection('hero'), 50);
            }}
            onDoubleClick={(e) => {
              e.preventDefault();
              onAdminToggle();
            }}
          >
            <div className="bg-gradient-to-b from-[#FF9F0A] to-[#FFC14D] text-neutral-950 px-3 py-1.5 rounded-2xl font-black flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300 border border-white/20">
              <span className="font-mono text-base tracking-tighter text-neutral-950">KK</span>
            </div>
            <div>
              <span className="text-md sm:text-lg font-sans font-medium tracking-tight block text-white">
                Karrotrec <span className="text-[#FF9F0A] font-bold group-hover:text-[#FFC14D] transition-colors">Klevi</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-widest text-neutral-400 block -mt-1 group-hover:text-[#FF9F0A] transition-colors">
                Shërbim Profesional 24/7
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 font-medium">
            {navItems.map((item) => {
              const isActive = activeSection === item.id && !isAdminOpen;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (isAdminOpen) onAdminToggle();
                    setTimeout(() => scrollToSection(item.id), 50);
                  }}
                  className={`text-xs font-semibold uppercase tracking-widest transition-all py-1.5 px-3 rounded-full relative group scroll-smooth cursor-pointer ${
                    isActive ? 'text-[#FF9F0A] bg-white/5' : 'text-neutral-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Navigation links & Language Switcher desk */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Desktop Language Selector Inside a 3-Lines (Hamburger/Menu) Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 w-10 h-10 rounded-full text-neutral-300 hover:text-white transition-all cursor-pointer shadow-md select-none active:scale-95"
                title={t('language') || 'Zgjidhni Gjuhën'}
              >
                <Menu size={18} />
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-3 w-52 rounded-[24px] bg-[#121c2c]/95 border border-white/10 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 animate-fade-in backdrop-blur-2xl">
                  <div className="py-1 px-2.5 text-[8px] text-neutral-500 font-mono uppercase tracking-widest">{t('language') || 'Language'}</div>
                  <div className="grid grid-cols-1 gap-1 mt-1 max-h-56 overflow-y-auto no-scrollbar scroll-smooth">
                    {LANGUAGES.map((lang) => {
                      const isSelected = selectedLang === lang.code;
                      return (
                        <button
                          key={lang.code}
                          onClick={() => {
                            changeLanguage(lang.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`flex items-center justify-between w-full text-left px-3 py-2 text-xs rounded-xl transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#FF9F0A] text-neutral-950 font-bold shadow-md shadow-amber-500/10'
                              : 'text-neutral-300 hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-base leading-none">{lang.flag}</span>
                            <span className="font-medium text-[11px]">{lang.label}</span>
                          </div>
                          {isSelected && <span className="text-[10px] text-neutral-950 font-bold mr-1">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <a
              id="header-call-btn"
              href={`tel:${phoneNumber}`}
              className="flex items-center space-x-2 bg-[#FF375F] text-white hover:bg-[#FF2D55] px-5 py-2.5 rounded-full font-bold transition-all active:scale-95 shadow-[0_8px_24px_rgba(255,55,95,0.3)] text-xs uppercase tracking-widest border border-white/10"
            >
              <Phone size={12} className="fill-white animate-pulse" />
              <span>{t('urgency')}</span>
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-neutral-300 hover:text-white bg-white/5 border border-white/10 rounded-full active:scale-90 transition-transform"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel with Liquid Glass list style */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-neutral-950/95 border border-white/10 rounded-[28px] p-6 space-y-4 animate-fade-in shadow-2xl backdrop-blur-2xl">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id && !isAdminOpen;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (isAdminOpen) onAdminToggle();
                    setTimeout(() => scrollToSection(item.id), 50);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all rounded-xl ${
                    isActive ? 'text-[#FF9F0A] bg-white/5 font-extrabold border-l-4 border-[#FF9F0A]' : 'text-neutral-300 hover:text-[#FF9F0A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/5 my-4 pt-4">
            <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest px-4 mb-3">{t('language') || 'Language'}</div>
            <div className="grid grid-cols-2 gap-2 px-2">
              {LANGUAGES.map((lang) => {
                const isSelected = selectedLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => {
                      changeLanguage(lang.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2.5 w-full text-left p-2.5 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF9F0A] text-neutral-950 font-bold shadow-md shadow-[#FF9F0A]/10'
                        : 'text-neutral-300 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-base leading-none">{lang.flag}</span>
                    <span className="font-semibold text-[11px] truncate">{lang.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex flex-col space-y-2">
            <a
              id="mobile-menu-call-btn"
              href={`tel:${phoneNumber}`}
              className="flex items-center justify-center space-x-2 bg-[#FF375F] text-white py-4 rounded-2xl font-bold uppercase tracking-wider text-xs shadow-[0_8px_24px_rgba(255,55,95,0.3)] border border-white/10 active:scale-95 transition-transform"
            >
              <Phone size={14} className="fill-white" />
              <span>{t('urgency')}: {displayPhoneNumber}</span>
            </a>
          </div>
        </div>
      )}

      {/* Immersive Floating Micro-Glass Status Chips (Apple & Tesla inspired specs) */}
      <div className="max-w-7xl mx-auto mt-3 flex items-center justify-center flex-wrap gap-2.5 sm:gap-4 px-4">
        {/* Chip 1 */}
        <div className="bg-white/5 backdrop-blur-[40px] border border-white/10 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider text-white hover:text-[#FF9F0A] hover:border-[#FF9F0A]/40 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 flex items-center gap-2 shadow-[0_4px_15px_rgba(0,0,0,0.3)] cursor-pointer">
          <span className="p-1 rounded-full bg-white/5 flex items-center justify-center">
            <Shield size={11} className="text-[#FF9F0A] animate-[pulse_2s_infinite]" />
          </span>
          <span className="opacity-90 uppercase tracking-widest">{t('safety') || '🛡️ MJETI I SIGURUAR'}</span>
        </div>

        {/* Chip 2 */}
        <div className="bg-white/5 backdrop-blur-[40px] border border-white/10 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider text-white hover:text-[#30D158] hover:border-[#30D158]/40 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 flex items-center gap-2 shadow-[0_4px_15px_rgba(0,0,0,0.3)] cursor-pointer">
          <span className="p-1 rounded-full bg-white/5 flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-[#30D158] rounded-full animate-ping"></span>
          </span>
          <span className="opacity-90 uppercase tracking-widest">⚡ {t('fastResponse') || 'PËRGJIGJE E SHPEJTË'}</span>
        </div>

        {/* Chip 3 */}
        <div className="bg-white/5 backdrop-blur-[40px] border border-[#40C8FF]/20 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider text-[#40C8FF] hover:border-[#40C8FF]/50 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 flex items-center gap-2 shadow-[0_4px_15px_rgba(0,0,0,0.3)] cursor-pointer">
          <span className="p-1 rounded-full bg-white/5 flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-[#40C8FF] rounded-full animate-ping"></span>
          </span>
          <span className="opacity-90 uppercase tracking-widest">📡 {t('liveTracking') || 'TRAKIM LIVE 24/7'}</span>
        </div>
      </div>
    </div>
  );
}
