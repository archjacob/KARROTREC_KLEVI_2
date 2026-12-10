/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Review } from '../types';
import { Star, MessageSquare, Check, Sparkles, User, AlertCircle, Image as ImageIcon } from 'lucide-react';
import { useTranslation } from '../useTranslation';
import { compressAndResizeImage } from '../imageCompressor';

interface ReviewSectionProps {
  reviews: Review[];
  onReviewCreated: (newReview: Review) => void;
}

// Preset nice image simulation choices for review photos
const PRESET_REVIEW_IMAGES = [
  { id: 'pres1', nameSq: 'Në platformë', nameEn: 'On Platform', url: 'https://images.unsplash.com/photo-1598254457788-bbf70be5f0e3?auto=format&fit=crop&q=80&w=300' },
  { id: 'pres2', nameSq: 'Nga vendngjarja', nameEn: 'From Scene', url: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=300' },
  { id: 'pres3', nameSq: 'Ndezje Baterie', nameEn: 'Battery Start', url: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=300' },
  { id: 'pres4', nameSq: 'Këshillim Rrugor', nameEn: 'Roadside Check', url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=300' }
];

export default function ReviewSection({ reviews, onReviewCreated }: ReviewSectionProps) {
  const { lang, t } = useTranslation();

  const [authorName, setAuthorName] = useState('');
  const [authorVehicle, setAuthorVehicle] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedImageUrl, setSelectedImageUrl] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Filter approved ones for public homepage
  const approvedReviews = reviews.filter((r) => r.isApproved);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!authorName || !comment) {
      setFormError(t('fillRequiredFields') || 'Ju lutem plotësoni emrin dhe komentin tuaj.');
      return;
    }

    const imageToUse = customImageUrl || selectedImageUrl;

    const newReview: Review = {
      id: 'rev-' + Date.now(),
      authorName,
      authorVehicle: authorVehicle || (lang === 'sq' ? 'Mjeti i pacaktuar' : 'Vehicle not specified'),
      rating,
      comment,
      imageUrl: imageToUse || undefined,
      isApproved: false, // Default pending admin approval!
      createdAt: new Date().toISOString()
    };

    onReviewCreated(newReview);

    // Reset standard state values
    setAuthorName('');
    setAuthorVehicle('');
    setComment('');
    setRating(5);
    setSelectedImageUrl('');
    setCustomImageUrl('');

    setIsSubmitSuccess(true);
    setTimeout(() => {
      setIsSubmitSuccess(false);
      setShowReviewForm(false);
    }, 5000);
  };

  const isSq = lang === 'sq';
  const customTrustLabel = isSq ? 'BESIMI DHE KORREKTËSIA' : 'TRUST & ACCURACY';
  const writeReviewLabel = isSq ? 'Shkruaj Vlerësimin tënd' : 'Write a Review';
  const addRatingLabel = isSq ? 'Vlerësimi me yje *' : 'Rating (Stars) *';
  const addNameLabel = isSq ? 'Emri Juaj *' : 'Your Name *';
  const addVehicleLabel = isSq ? 'Mjeti Juaj (Opsionale)' : 'Your Vehicle (Optional)';
  const uploadPhotoOptionLabel = isSq ? 'Zgjidhni foto tipike ose ngarkoni të personalizuar:' : 'Choose a picture or upload custom:';
  const dragDropUploadLabel = isSq ? 'Shtyp ose tërhiq skedarin këtu (JPG, PNG)' : 'Click or drag photo file here (JPG, PNG)';
  const selectFileLabel = isSq ? 'Zgjidhni foto nga pajisja...' : 'Select image from device...';
  const proofLabel = isSq ? 'Provë me Foto' : 'Photo Proof';
  const verifiedReviewText = isSq ? '✓ I Verifikuar' : '✓ Verified client';
  const emptyReviewText = isSq 
    ? 'Nuk ka ende review të aprovuara publikisht. Shkruani njërën prej tyre më lart ose hyni si admin për t\'i aprovuar!'
    : 'No publicly approved reviews yet. Write one above or log in as administrator to approve submissions!';

  // Helper to translate dynamic initial reviews to make the interface 100% spotless.
  const getLocalizedReviewComment = (review: Review) => {
    if (lang === 'sq') return review.comment;
    
    // Check initial feedback comments to translate on-fly
    if (review.comment.includes('Erdhi jashtëzakonisht shpejt')) {
      return 'Arrived incredibly fast when I was stranded on Durres highway. Fair pricing, extreme care taken with my vehicle!';
    }
    if (review.comment.includes('Super korrekt')) {
      return 'Super friendly and precise. Transported my brand new sports car safely to the showroom. Truly recommended!';
    }
    if (review.comment.includes('Shumë faleminderit')) {
      return 'Excellent service! Solved a locked brakes situation late in the night. The driver is a real professional.';
    }
    return review.comment;
  };

  const getLocalizedReviewVehicle = (review: Review) => {
    if (lang === 'sq') return review.authorVehicle;
    if (review.authorVehicle === 'Mercedes-Benz E-Class (Viti 2018)') return 'Mercedes-Benz E-Class (2018)';
    if (review.authorVehicle === 'Audi A7 S-Line (Viti 2021)') return 'Audi A7 S-Line (2021)';
    if (review.authorVehicle === 'Range Rover Sport (Viti 2019)') return 'Range Rover Sport (2019)';
    return review.authorVehicle;
  };

  return (
    <section id="klientet" className="relative py-24 bg-transparent text-white scroll-mt-20 overflow-hidden font-sans">
      {/* Decorative ambient radial glow */}
      <div className="absolute bottom-1/4 right-1/12 w-[340px] h-[340px] bg-[#00E5FF]/5 rounded-full blur-[110px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-block bg-amber-500/10 text-amber-500 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4 border border-amber-500/10">
              {customTrustLabel}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium uppercase tracking-tight text-white mb-2">
              {t('reviewsTitle') || 'Çfarë thonë '}<span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-bold">{t('reviewsWord') || 'klientët'}</span>
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl font-sans">
              {t('reviewsSub') || 'Opinione reale nga klientët tanë.'}
            </p>
          </div>
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="self-start md:self-auto inline-flex items-center space-x-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white px-6 py-3.5 rounded-2xl font-bold text-sm tracking-wide shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap backdrop-blur-md"
          >
            <MessageSquare size={16} />
            <span>{showReviewForm ? (lang === 'sq' ? 'Mbyll formularin' : 'Close Review Form') : (t('addReviewBtn') || writeReviewLabel)}</span>
          </button>
        </div>

        {/* REVIEW FORM COLLAPSIBLE FIELD */}
        {showReviewForm && (
          <div className="mb-16 bg-white/5 border border-white/10 p-6 sm:p-10 rounded-3xl shadow-2xl max-w-2xl mx-auto animate-fade-in backdrop-blur-2xl relative z-20">
            {isSubmitSuccess ? (
              <div className="text-center py-6 animate-fade-in">
                <div className="inline-flex items-center justify-center bg-emerald-500/20 text-emerald-400 p-3.5 rounded-full mb-4">
                  <Check size={32} className="stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">
                  {lang === 'sq' ? 'Vlerësimi juaj u dërgua!' : 'Review Submitted Successfully!'}
                </h3>
                <p className="mt-2 text-xs text-neutral-400 font-sans max-w-sm mx-auto leading-relaxed">
                  {lang === 'sq' 
                    ? 'Faleminderit për kontributin! Për të shmangur spam-et, vlerësimi juaj po pret miratimin e shpejtë nga administratori.' 
                    : 'Thank you! To filter spam and maintain quality, your review is pending administrator confirmation.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-5 text-left">
                <h3 className="text-lg font-display font-bold text-white flex items-center space-x-2 border-b border-white/10 pb-3">
                  <Sparkles size={18} className="text-amber-500 animate-pulse" />
                  <span className="uppercase tracking-wider">
                    {t('writeReviewTitle') || (lang === 'sq' ? 'Shto një Vlerësim Real' : 'Add a Genuine Review')}
                  </span>
                </h3>

                {/* Stars select */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">{addRatingLabel}</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-amber-400 p-1 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                      >
                        <Star 
                          size={28} 
                          className={star <= rating ? 'fill-amber-400 stroke-amber-400' : 'text-neutral-700'} 
                        />
                      </button>
                    ))}
                    <span className="text-sm text-neutral-400 font-mono font-bold ml-2">({rating}/5)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Author Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">{addNameLabel}</label>
                    <input
                      type="text"
                      required
                      placeholder="Psh. Agron Bardhi"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full bg-neutral-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-all text-white placeholder-neutral-500"
                    />
                  </div>

                  {/* Author Vehicle */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">{addVehicleLabel}</label>
                    <input
                      type="text"
                      placeholder="Psh. Mercedes C-Class 2015"
                      value={authorVehicle}
                      onChange={(e) => setAuthorVehicle(e.target.value)}
                      className="w-full bg-neutral-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-all text-white placeholder-neutral-500"
                    />
                  </div>
                </div>

                {/* Comment text */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                    {t('formCommentLabel') || (lang === 'sq' ? 'Vlerësimi apo Komenti Juaj *' : 'Your Review Comment *')}
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder={t('formCommentPlaceholder') || (lang === 'sq' ? 'Eksperienca juaj...' : 'Describe your experience...')}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-neutral-900/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 transition-all text-white placeholder-neutral-500 resize-none"
                  />
                </div>

                {/* Image upload Simulator component */}
                <div className="space-y-2 border-t border-white/10 pt-4">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center mb-1">
                    <ImageIcon size={14} className="mr-1.5 text-amber-500" /> {t('uploadReviewPhoto') || uploadPhotoOptionLabel}
                  </label>
                  
                  {/* Preset picker */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                    {PRESET_REVIEW_IMAGES.map((img) => {
                      const computedName = lang === 'sq' ? img.nameSq : img.nameEn;
                      return (
                        <button
                          key={img.id}
                          type="button"
                          onClick={() => {
                            setSelectedImageUrl(img.url);
                            setCustomImageUrl('');
                          }}
                          className={`relative rounded-xl overflow-hidden border-2 text-left transition-all cursor-pointer ${
                            selectedImageUrl === img.url ? 'border-amber-500 scale-95 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={img.url} alt={computedName} className="w-full h-16 object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[8px] text-white py-0.5 text-center truncate font-mono">{computedName}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3">
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 hover:border-amber-500/50 rounded-2xl p-4 bg-neutral-950/60 transition-all cursor-pointer relative group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            compressAndResizeImage(file)
                              .then((base64Url) => {
                                setCustomImageUrl(base64Url);
                                setSelectedImageUrl('');
                                setFormError(null);
                              })
                              .catch((err) => {
                                console.error("Review image compression failed:", err);
                                setFormError("Nuk u arrit të kompresohej fotoja. Provojeni sërish me një foto tjetër.");
                              });
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                      />
                      {customImageUrl ? (
                        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden">
                          <img src={customImageUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="text-center py-5">
                          <ImageIcon className="mx-auto text-neutral-500 group-hover:text-amber-500 transition-colors mb-2" size={28} />
                          <span className="block text-xs font-bold text-neutral-300">{selectFileLabel}</span>
                          <span className="block text-[10px] text-neutral-500 mt-1">{dragDropUploadLabel}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {formError && (
                  <div className="bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs rounded-xl p-3.5 flex items-center gap-2.5 animate-fade-in font-medium">
                    <AlertCircle size={14} className="shrink-0 text-rose-400" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-white text-neutral-950 font-bold px-6 py-3.5 rounded-xl hover:bg-neutral-100 transition-all shadow-md text-xs cursor-pointer font-display uppercase tracking-widest"
                  >
                    {t('submitReviewBtn') || (lang === 'sq' ? 'Dërgo për Aprovim' : 'Send Review')}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Scroll Hint */}
        <div className="flex justify-center items-center space-x-2 text-[9px] text-neutral-500 mb-8 font-mono uppercase tracking-widest">
          <span className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full animate-ping"></span>
          <span>{t('slideHint') || (lang === 'sq' ? 'RRËSHQITNI PËR TË PARË' : 'SWIPE TO VIEW ALL')}</span>
        </div>

        {/* PUBLIC REVIEWS (Horizontal Order / Scroll) */}
        <div className="flex overflow-x-auto gap-6 pb-8 pt-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {approvedReviews.map((rev) => (
            <div 
              key={rev.id} 
              className="glass-card p-6 sm:p-8 flex flex-col justify-between hover:border-[#00E5FF]/40 relative overflow-hidden group w-[290px] sm:w-[350px] shrink-0 snap-center min-h-[360px] sm:min-h-[380px]"
            >
              {/* Reference-matching ambient cyan rise gradient inside the glassy review card */}
              <div className="absolute -bottom-16 -left-12 -right-12 h-24 bg-gradient-to-t from-[#00E5FF]/15 via-[#0091FF]/5 to-transparent blur-2xl pointer-events-none opacity-30 group-hover:opacity-75 group-hover:-bottom-8 transition-all duration-700"></div>
              
              <div className="relative z-10">
                {/* Author Info header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/[0.04] text-amber-500 border border-white/5 font-extrabold flex items-center justify-center text-sm font-sans shrink-0 uppercase">
                    {rev.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-white tracking-tight leading-none text-sm">{rev.authorName}</h4>
                    <span className="text-[10px] text-neutral-500 font-mono inline-block mt-1">{getLocalizedReviewVehicle(rev)}</span>
                  </div>
                </div>

                {/* Star visual items */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                     <Star 
                       key={i} 
                       size={11} 
                       className={i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-neutral-800'} 
                     />
                  ))}
                </div>

                {/* Feedback Comment */}
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans font-light italic">
                  &ldquo;{getLocalizedReviewComment(rev)}&rdquo;
                </p>
              </div>

              {/* Optional Photo Attachment with clear Verified tag */}
              <div className="mt-6 space-y-3 relative z-10">
                {rev.imageUrl && (
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-900 border border-white/5 flex items-center justify-center">
                    <img src={rev.imageUrl} alt="Proof" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 bg-neutral-950/80 text-[8px] text-white px-2.5 py-1 rounded uppercase font-bold tracking-widest border border-white/5">
                      {proofLabel}
                    </span>
                  </div>
                )}
                
                {/* Metadata timestamp */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[9px] text-neutral-400 font-mono uppercase tracking-wider">
                  <span className="flex items-center text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded">
                    {verifiedReviewText}
                  </span>
                  <span>{new Date(rev.createdAt).toLocaleDateString(lang === 'sq' ? "sq-AL" : "en-US", {day: "numeric", month: "short"})}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {approvedReviews.length === 0 && (
          <div className="text-center py-12 text-neutral-400 border border-dashed border-white/10 rounded-3xl bg-white/5 backdrop-blur-lg max-w-md mx-auto">
            <p className="font-sans text-xs">{emptyReviewText}</p>
          </div>
        )}

      </div>
    </section>
  );
}
