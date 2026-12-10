/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import GallerySection from './components/GallerySection';
import ReviewSection from './components/ReviewSection';
import AdminPanel from './components/AdminPanel';
import UserDashboard from './components/UserDashboard';
import { useTranslation } from './useTranslation';

import { GalleryItem, Review } from './types';
import { INITIAL_GALLERY, INITIAL_REVIEWS } from './data';
import { 
  fetchGalleryFromFirestore,
  addGalleryItemToFirestore,
  deleteGalleryItemFromFirestore,
  fetchReviewsFromFirestore,
  addReviewToFirestore,
  updateReviewApprovalInFirestore,
  deleteReviewFromFirestore,
  fetchCustomServicesFromFirestore
} from './dbSync';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Heart, 
  AlertTriangle, 
  MessageCircle,
  Truck
} from 'lucide-react';

export default function App() {
  const { t } = useTranslation();
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Core dynamic states with local storage fallback
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [servicesVersion, setServicesVersion] = useState(0);

  // Load from Firebase Firestore on mount, falling back to local storage
  useEffect(() => {
    // 1. Fetch Gallery
    fetchGalleryFromFirestore().then((data) => {
      setGallery(data);
      localStorage.setItem('klevi_gallery', JSON.stringify(data));
    });

    // 2. Fetch Reviews
    fetchReviewsFromFirestore().then((data) => {
      setReviews(data);
      localStorage.setItem('klevi_reviews', JSON.stringify(data));
    });

    // 3. Fetch Custom service backgrounds
    fetchCustomServicesFromFirestore().then((customData) => {
      localStorage.setItem('klevi_services_custom', JSON.stringify(customData));
      // Force refresh services to show loaded images on first page load
      setServicesVersion((prev) => prev + 1);
    });
  }, []);

  // Sync helpers to update cache
  const saveGalleryLocalCache = (updated: GalleryItem[]) => {
    setGallery(updated);
    localStorage.setItem('klevi_gallery', JSON.stringify(updated));
  };

  const saveReviewsLocalCache = (updated: Review[]) => {
    setReviews(updated);
    localStorage.setItem('klevi_reviews', JSON.stringify(updated));
  };

  // State Handler callbacks with cloud DB sync
  const handleAddGalleryItem = async (item: GalleryItem) => {
    // Optimistic UI updates
    const updated = [item, ...gallery];
    saveGalleryLocalCache(updated);
    // Cloud sync
    await addGalleryItemToFirestore(item);
  };

  const handleDeleteGalleryItem = async (id: string) => {
    const updated = gallery.filter((item) => item.id !== id);
    saveGalleryLocalCache(updated);
    await deleteGalleryItemFromFirestore(id);
  };

  const handleApproveReview = async (id: string) => {
    const updated = reviews.map((r) => {
      if (r.id === id) {
        return { ...r, isApproved: true };
      }
      return r;
    });
    saveReviewsLocalCache(updated);
    await updateReviewApprovalInFirestore(id, true);
  };

  const handleDeleteReview = async (id: string) => {
    const updated = reviews.filter((r) => r.id !== id);
    saveReviewsLocalCache(updated);
    await deleteReviewFromFirestore(id);
  };

  const handleReviewCreated = async (newReview: Review) => {
    const updated = [newReview, ...reviews];
    saveReviewsLocalCache(updated);
    await addReviewToFirestore(newReview);
  };

  return (
    <div className="min-h-screen liquid-bg text-white font-sans selection:bg-amber-500 selection:text-neutral-950 flex flex-col justify-between">
      
      {/* Dynamic Header Component */}
      <Header 
        isAdminOpen={isAdminOpen} 
        onAdminToggle={() => setIsAdminOpen(!isAdminOpen)} 
      />

      {/* Main Container Render router */}
      <main className="flex-grow">
        {isAdminOpen ? (
          /* ADMIN PORTAL SCREEN */
          <AdminPanel
            gallery={gallery}
            reviews={reviews}
            onAddGalleryItem={handleAddGalleryItem}
            onDeleteGalleryItem={handleDeleteGalleryItem}
            onApproveReview={handleApproveReview}
            onDeleteReview={handleDeleteReview}
            onServicesUpdated={() => setServicesVersion((prev) => prev + 1)}
          />
        ) : (
          /* PUBLIC LANDING HOMEPAGE */
          <>
            <Hero />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-16 relative z-10">
              <UserDashboard />
            </div>

            <Services key={servicesVersion} />
            <GallerySection galleryItems={gallery} />
            <ReviewSection reviews={reviews} onReviewCreated={handleReviewCreated} />

            {/* Quick Informational Section on Legal / Insurance Transport */}
            <section className="py-24 bg-transparent text-white overflow-hidden relative select-none border-t border-white/5">
              {/* Bottom curve flare for Apple-like premium feel */}
              <div className="absolute -bottom-[150px] left-1/2 -translate-x-1/2 w-[120%] h-[300px] rounded-[100%] bg-gradient-to-t from-[#00E5FF]/15 via-[#0091FF]/5 to-transparent blur-3xl mix-blend-screen opacity-90 pointer-events-none"></div>
              
              <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
                <div className="inline-flex items-center justify-center bg-white/[0.03] text-amber-500 p-4 rounded-full mb-2 border border-white/5 shadow-2xl">
                  <ShieldCheck size={24} className="animate-pulse" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-light uppercase tracking-tight">
                  {t('licTitle') || 'Dokumentacion dhe '}
                  <span className="font-bold bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
                    {t('licTitleWord') || 'Transport i Licencuar'}
                  </span>
                </h3>
                <p className="text-sm text-neutral-400 font-sans max-w-xl mx-auto leading-relaxed tracking-wide font-light">
                  {t('licDesc') || 'Çdo transport kryhet sipas ligjeve në fuqi, duke përfshirë CMR për rrugë ndërkombëtare...'}
                </p>
              </div>
            </section>
          </>
        )}
      </main>

      {/* ======================= COMPREHENSIVE REGIONAL FOOTER ======================= */}
      <footer className="bg-[#0b1526]/85 text-neutral-400 py-16 border-t border-white/5 relative overflow-hidden backdrop-blur-3xl">
        {/* Subtle cyan ambient backdrop */}
        <div className="absolute -bottom-20 right-0 w-80 h-80 bg-cyan-500/[0.04] rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/5">
            
            {/* Logo details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-amber-500 font-bold font-display text-lg tracking-wider">KLEVI</span>
                <span className="bg-amber-500/10 text-amber-500 text-[8px] font-mono uppercase tracking-widest px-2.5 py-1 rounded font-bold border border-amber-500/10">TOWING</span>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                {t('footerDesc') || 'Zgjidhja juaj e parë dhe inteligjente në çdo aks rrugor...' }
              </p>
            </div>

            {/* Quick Contact columns */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-white uppercase tracking-widest">{t('quickContact') || 'Kontakto Direkte'}</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center text-neutral-400 border-b border-white/5 pb-1.5 sm:pb-0">
                  <Phone size={11} className="mr-2 text-amber-500" />
                  <a href="tel:0683631248" className="hover:text-amber-400 transition-colors">{t('telWaLabel') || 'Telefon/WhatsApp:'} 068 363 1248</a>
                </li>
                <li className="flex items-center text-neutral-400">
                  <Clock size={11} className="mr-2 text-amber-500" />
                  <span>{t('openHours') || 'Shërbim i hapur: 24/7 (Çdo ditë të vitit)'}</span>
                </li>
                <li className="flex items-center text-neutral-400">
                  <MapPin size={11} className="mr-2 text-amber-500" />
                  <span>{t('coverageLabel') || 'Mallakastër, Fier dhe mbarë Shqipërinë'}</span>
                </li>
              </ul>
            </div>

            {/* Simulated legal disclaimer or quote */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-white uppercase tracking-widest">{t('commitmentTitle') || 'Përkushtimi ynë'}</h4>
              <p className="text-xs text-neutral-500 font-sans italic leading-relaxed">
                {t('commitmentQuote') || '“Sigurimi i transportit të pastër dhe korrekt është misioni ynë. Në rrugë të vështira dhe momente emergjence, jemi aty për ju.”'}
              </p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] gap-4">
            <p className="text-neutral-600 font-sans">
              &copy; 2026 Karrotrec Klevi. {t('allRightsReserved') || 'Të gjitha të drejtat të rezervuara.'}
            </p>
            
            <div className="flex items-center text-neutral-600 space-x-1.5">
              <span>{t('poweredBy') || 'Mundësuar me përkushtim për klientelë të shpejtë'}</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
