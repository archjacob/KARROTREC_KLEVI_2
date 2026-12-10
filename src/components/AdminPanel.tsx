/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GalleryItem, Review } from '../types';
import { useTranslation } from '../useTranslation';
import { compressAndResizeImage } from '../imageCompressor';
import { saveCustomServiceToFirestore, deleteCustomServiceFromFirestore } from '../dbSync';
import { pushAdminLocation, setAdminOffline } from '../lib/supabaseTracking';
import { 
  ShieldAlert, 
  Check, 
  Trash2, 
  Plus, 
  MapPin, 
  Car, 
  Phone, 
  Clock, 
  Activity, 
  Sparkles, 
  X, 
  CheckCircle, 
  ListOrdered,
  Image as ImageIcon,
  Star,
  Users,
  Compass,
  AlertTriangle,
  Lock,
  Unlock,
  Wrench,
  Upload
} from 'lucide-react';

interface AdminPanelProps {
  gallery: GalleryItem[];
  reviews: Review[];
  onAddGalleryItem: (item: GalleryItem) => void;
  onDeleteGalleryItem: (id: string) => void;
  onApproveReview: (id: string) => void;
  onDeleteReview: (id: string) => void;
  onServicesUpdated?: () => void;
}

// Quick sample image options for administrator to add with a click
const ADM_SAMPLE_IMAGES = [
  { name: 'Rimorkim Natën', url: 'https://images.unsplash.com/photo-1598254457788-bbf70be5f0e3?auto=format&fit=crop&q=80&w=800' },
  { name: 'Transport Automjet Sportiv', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800' },
  { name: 'Tërheqje nga Pylli / Baltë', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { name: 'Depo / Magazinim i mbrojtur', url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800' }
];

export default function AdminPanel({
  gallery,
  reviews,
  onAddGalleryItem,
  onDeleteGalleryItem,
  onApproveReview,
  onDeleteReview,
  onServicesUpdated
}: AdminPanelProps) {
  // Login State
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'gallery' | 'reviews' | 'services'>('gallery');

  const { getServices } = useTranslation();
  const [adminServicesList, setAdminServicesList] = useState<any[]>([]);

  useEffect(() => {
    setAdminServicesList(getServices());
  }, []);

  // Custom Form fields for new Gallery Post
  const [newGalTitle, setNewGalTitle] = useState('');
  const [newGalDesc, setNewGalDesc] = useState('');
  const [newGalUrl, setNewGalUrl] = useState('');

  // Modern in-app visual feedbacks instead of blocking alert popup layers
  const [galleryFeedback, setGalleryFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [serviceFeedback, setServiceFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  // Live GPS Broadcast State for Admin with mobile suspension survivor persistence
  const [isBroadcasting, setIsBroadcasting] = useState(() => {
    return localStorage.getItem('klevi_is_broadcasting_live') === 'true';
  });
  const [broadcastCoords, setBroadcastCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [broadcastError, setBroadcastError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('klevi_is_broadcasting_live', String(isBroadcasting));

    if (!isBroadcasting) {
      // Set offline state on stop without resetting coordinates to a dummy location
      setAdminOffline().catch(err => console.error("Off sync failed:", err));
      return;
    }

    if (!navigator.geolocation) {
      setBroadcastError("GPS nuk mbështetet nga ky shfletues.");
      setIsBroadcasting(false);
      return;
    }

    setBroadcastError(null);

    let active = true;

    // 1. Dual-track approach: Setup continuous watchPosition for immediate delta updates
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        if (!active) return;
        const { latitude, longitude } = position.coords;
        setBroadcastCoords({ lat: latitude, lng: longitude });
        pushAdminLocation(latitude, longitude, true).catch(err => {
          console.error("Failed to broadcast coords:", err);
        });
      },
      (err) => {
        console.error("GPS watch error on mobile:", err);
        if (active) {
          if (err.code === 1) { // PERMISSION_DENIED
            setBroadcastError("Leja për GPS u refuzua. Ju lutem lejoni vendndodhjen në cilësimet e celularit.");
          } else {
            setBroadcastError("Duke kërkuar sinjal më të fortë të koordinatave GPS...");
          }
        }
      },
      { 
        enableHighAccuracy: true, 
        timeout: 10000, 
        maximumAge: 0 
      }
    );

    // 2. Setup active background interval pull to prevent sleeping/hanging on iOS & Android WebViews
    const backupInterval = setInterval(() => {
      if (!active) return;
      navigator.geolocation.getCurrentPosition(
        (position) => {
          if (!active) return;
          const { latitude, longitude } = position.coords;
          setBroadcastCoords({ lat: latitude, lng: longitude });
          pushAdminLocation(latitude, longitude, true).catch(err => {
            console.error("Failed to broadcast coords in backup interval:", err);
          });
        },
        (err) => {
          console.warn("Backup GPS check missed:", err);
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );
    }, 10000);

    return () => {
      active = false;
      navigator.geolocation.clearWatch(watchId);
      clearInterval(backupInterval);
    };
  }, [isBroadcasting]);

  // Simple hardcoded credential
  const ADMIN_PASSWORD = 'klevi'; // Easy, premium and fast to test

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 3000);
    }
  };

  const handleAddGalleryForm = (e: React.FormEvent) => {
    e.preventDefault();
    setGalleryFeedback(null);
    if (!newGalTitle || !newGalUrl || !newGalDesc) {
      setGalleryFeedback({ type: 'error', msg: 'Ju lutem plotësoni të gjitha fushat e fotos.' });
      return;
    }

    const newItem: GalleryItem = {
      id: 'gal-' + Date.now(),
      imageUrl: newGalUrl,
      title: newGalTitle,
      description: newGalDesc,
      uploadedAt: new Date().toISOString()
    };

    onAddGalleryItem(newItem);

    // Clear form inputs
    setNewGalTitle('');
    setNewGalDesc('');
    setNewGalUrl('');
    setGalleryFeedback({ type: 'success', msg: 'Fotoja u shtua me sukses në galeri!' });
  };

  const handleUpdateServiceImage = async (serviceId: string, url: string) => {
    try {
      const saved = localStorage.getItem('klevi_services_custom') || '{}';
      const customData = JSON.parse(saved);
      customData[serviceId] = {
        ...customData[serviceId],
        bgImage: url
      };
      localStorage.setItem('klevi_services_custom', JSON.stringify(customData));
      
      // Update local state to re-render admin lists
      setAdminServicesList((prev) => 
        prev.map((item) => (item.id === serviceId ? { ...item, bgImage: url } : item))
      );
      
      // Call prop callback to let homepage update instantly
      if (onServicesUpdated) {
        onServicesUpdated();
      }

      // Sync to Firestore for persistence across all users
      await saveCustomServiceToFirestore(serviceId, url);
    } catch (e) {
      console.error(e);
    }
  };

  const handleUploadServiceImageFile = (serviceId: string, file: File) => {
    setServiceFeedback(null);
    compressAndResizeImage(file)
      .then((base64Url) => {
        handleUpdateServiceImage(serviceId, base64Url);
        setServiceFeedback({ type: 'success', msg: 'Fotoja e shërbimit u ndryshua me sukses!' });
      })
      .catch((err) => {
        console.error("Image compression failed:", err);
        setServiceFeedback({ type: 'error', msg: 'Nuk u arrit të lexohej ose kompresohej skedari i fotos. Ju lutem provoni sërish.' });
      });
  };

  const handleDeleteServiceImage = async (serviceId: string) => {
    try {
      const saved = localStorage.getItem('klevi_services_custom') || '{}';
      const customData = JSON.parse(saved);
      if (customData[serviceId]) {
        delete customData[serviceId].bgImage;
      }
      localStorage.setItem('klevi_services_custom', JSON.stringify(customData));
      
      setAdminServicesList((prev) => 
        prev.map((item) => {
          if (item.id === serviceId) {
            const newItem = { ...item };
            delete newItem.bgImage;
            return newItem;
          }
          return item;
        })
      );
      
      if (onServicesUpdated) {
        onServicesUpdated();
      }

      // Sync delete to Firestore
      await deleteCustomServiceFromFirestore(serviceId);
    } catch (e) {
      console.error(e);
    }
  };

  // LOGIN SCREEN RENDER
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-neutral-900 px-4 py-12 text-white">
        <div className="max-w-md w-full bg-neutral-950 p-8 rounded-3xl border border-neutral-800 shadow-2xl relative overflow-hidden text-center">
          
          <div className="absolute top-0 inset-x-0 h-1 bg-amber-500"></div>

          <div className="mx-auto w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center text-amber-500 mb-6 shadow-md">
            <Lock size={28} className="animate-pulse" />
          </div>

          <h2 className="text-2xl font-bold tracking-tight">Paneli i Kontrollit</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Kërkohet autorizim për të menaxhuar galerinë dhe reviews.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4 text-left">
            <div className="space-y-2">
              <label className="text-xs uppercase font-bold text-neutral-500 tracking-wider">Kodi i Autorizimit (Fjalëkalimi)</label>
              <input
                type="password"
                required
                placeholder="Shkruani fjalëkalimin (psh 'klevi')"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-amber-500 transition-all text-white placeholder-neutral-700"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-500 bg-rose-500/10 p-3 rounded-lg flex items-center border border-rose-500/20">
                <AlertTriangle size={14} className="mr-2" />
                Fjalëkalim i pasaktë! Provoni përsëri. (Vigjilencë: fjalëkalimi është {"'"}klevi{"'"})
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black py-4 rounded-xl shadow-lg shadow-amber-500/10 transition-all text-sm uppercase tracking-wide cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Vazhdo si Admin</span>
              <Unlock size={16} />
            </button>
          </form>

          <div className="mt-6 text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
            [ SECURE ACCESS PROTOCOL ]
          </div>
        </div>
      </div>
    );
  }

  // LOGGED IN DASHBOARD RENDER
  return (
    <div className="bg-neutral-950 text-white min-h-[90vh] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header with Exit button and stats summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-8 mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">Sesioni i Kautizuar Active</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white mt-1">
              Paneli Drejtues i <span className="text-amber-500">Karrotrec Klevit</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-neutral-400 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase"
            >
              Mbyll Sesionin (Log Out)
            </button>
          </div>
        </div>

        {/* QUIET LUXURY BROADCASTING MODULE */}
        <div className="mb-10 p-6 sm:p-8 bg-white/[0.02] border border-white/10 rounded-[28px] backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF9F0A]/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-left">
              <div className="flex items-center space-x-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${isBroadcasting ? 'bg-[#30D158] animate-pulse shadow-[0_0_10px_rgba(48,209,88,0.5)]' : 'bg-rose-500 animate-pulse'}`} />
                <h3 className="text-sm font-black uppercase text-white tracking-widest font-display">Shpërndarja Real-time e Koordonatave GPS</h3>
              </div>
              <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
                Kur ky transmetues është aktivizuar, vendndodhja juaj do të ruhet dhe do të përditësohet në çdo 10 sekonda në mënyrë të sigurt. Klientët do të shohin distancën ekzakte në sekondë ku ndodheni!
              </p>
            </div>

            <button
              onClick={() => setIsBroadcasting(!isBroadcasting)}
              className={`px-6 py-4 rounded-[18px] text-xs font-black uppercase tracking-wider transition-all duration-300 transform active:scale-95 cursor-pointer flex items-center justify-center space-x-2 ${
                isBroadcasting 
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/10' 
                  : 'bg-[#FF9F0A] hover:bg-[#FFC14D] text-neutral-950 shadow-lg shadow-[#FF9F0A]/10'
              }`}
            >
              <Compass size={15} className={isBroadcasting ? 'animate-spin' : ''} />
              <span>{isBroadcasting ? 'Ndal Transmetimin Satelitor' : 'Aktivizo Transmetimin GPS'}</span>
            </button>
          </div>

          {isBroadcasting && (
            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap items-center gap-4 text-xs">
              <div className="bg-neutral-900/80 border border-white/5 rounded-xl px-4 py-2 flex items-center space-x-2 font-mono text-[10px]">
                <Activity size={12} className="text-[#30D158] animate-pulse" />
                <span className="text-neutral-400 lowercase tracking-wider">
                  {broadcastCoords ? `Sateliti: Lat [${broadcastCoords.lat.toFixed(5)}], Lng [${broadcastCoords.lng.toFixed(5)}]` : 'Duke marrë sinjalin satelitor...'}
                </span>
              </div>
              <span className="text-[#30D158] font-bold text-[9px] uppercase tracking-widest font-mono animate-pulse">● TRANSMETIMI LIVE i lidhur</span>
            </div>
          )}

          {broadcastError && (
            <div className="mt-4 p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-sans">
              ⚠️ {broadcastError}
            </div>
          )}
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex flex-wrap gap-4 border-b border-neutral-800 pb-4 mb-8">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'gallery'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/15'
                : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <ImageIcon size={16} />
            <span>Galeria e Fotove ({gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'reviews'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/15'
                : 'bg-neutral-900 text-neutral-500 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Users size={16} />
            <span>Moderimi i Reviews ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'services'
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/15'
                : 'bg-neutral-900 text-neutral-500 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Wrench size={16} />
            <span>Sfondet e Shërbimeve</span>
          </button>
        </div>

        {/* ======================= TAB 2: GALLERY POSTING / DELETING ======================= */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
            {/* Create form block */}
            <div className="lg:col-span-1">
              <div className="bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-3xl space-y-6">
                <h3 className="text-lg font-bold flex items-center space-x-2 text-amber-500">
                  <Plus size={18} />
                  <span>Shto Foto të Re në Galeri</span>
                </h3>

                <form onSubmit={handleAddGalleryForm} className="space-y-4">
                  {/* Photo presets pick to make simulation fast for Klevi */}
                  <div>
                    <label className="text-[10px] uppercase font-bold text-neutral-500 font-mono tracking-wider block mb-1.5">Presetime të shpejta fotojesh:</label>
                    <div className="grid grid-cols-2 gap-2">
                       {ADM_SAMPLE_IMAGES.map((preset, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            setNewGalUrl(preset.url);
                            setNewGalTitle(preset.name);
                            setNewGalDesc(`Transport i suksesshëm i kryer nga ekipi ynë i Karrotrec Klevi.`);
                          }}
                          className="bg-neutral-950 border border-neutral-800/60 p-2 rounded-xl text-left text-[10px] font-sans truncate hover:border-amber-500 text-neutral-300 transition-all hover:bg-neutral-900"
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">Titulli i Fotos *</label>
                    <input
                      type="text"
                      required
                      placeholder="Psh. Transport kamioni të lehtë"
                      value={newGalTitle}
                      onChange={(e) => setNewGalTitle(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500 text-white placeholder-neutral-700"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">Ngarko Foto (Nga Pajisja ose Preseti) *</label>
                    <div className="flex flex-col items-center justify-center border border-dashed border-neutral-800 hover:border-amber-500/50 rounded-2xl p-4 bg-neutral-950 transition-all cursor-pointer relative group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setGalleryFeedback(null);
                            compressAndResizeImage(file)
                              .then((base64Url) => {
                                setNewGalUrl(base64Url);
                              })
                              .catch((err) => {
                                console.error("Gallery image compression failed:", err);
                                setGalleryFeedback({ type: 'error', msg: 'Nuk u arrit të kompresohej fotoja. Provoni një tjetër.' });
                              });
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                      />
                      {newGalUrl ? (
                        <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                          <img src={newGalUrl} alt="Preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all">
                            <span className="text-xs font-bold text-amber-500">Kliko ose tërhiq për ta ndryshuar</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <ImageIcon className="mx-auto text-neutral-600 group-hover:text-amber-500 transition-colors mb-2" size={28} />
                          <span className="block text-xs font-bold text-neutral-400">Përzgjidhni foto...</span>
                          <span className="block text-[10px] text-neutral-600 mt-1">Shtyp ose tërhiq foto këtu</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">Përshkrimi i shkurtër *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Shto pak detaje..."
                      value={newGalDesc}
                      onChange={(e) => setNewGalDesc(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-500 text-white placeholder-neutral-700 resize-none"
                    />
                  </div>

                  {galleryFeedback && (
                    <div className={`text-xs rounded-xl p-3.5 flex items-center gap-2 px-4 animate-fade-in ${
                      galleryFeedback.type === 'success' 
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-200' 
                        : 'bg-rose-500/10 border border-rose-500/20 text-rose-200'
                    }`}>
                      {galleryFeedback.type === 'success' ? <CheckCircle size={14} className="text-emerald-400 shrink-0" /> : <AlertTriangle size={14} className="text-[#FF9F0A] shrink-0" />}
                      <span>{galleryFeedback.msg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all"
                  >
                    Posto në Galeri
                  </button>
                </form>
              </div>
            </div>

            {/* Current gallery lists block */}
            <div className="lg:col-span-2">
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8">
                <h3 className="text-lg font-bold mb-6">Fotot Aktuale të Galerisë ({gallery.length})</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gallery.map((gObj) => (
                    <div key={gObj.id} className="bg-neutral-950 border border-neutral-800/80 rounded-2xl overflow-hidden flex flex-col justify-between">
                      <div className="flex space-x-3 p-3">
                        <img 
                          src={gObj.imageUrl} 
                          alt={gObj.title} 
                          className="w-16 h-16 object-cover rounded-xl shrink-0" 
                        />
                        <div className="truncate">
                          <h4 className="font-bold text-sm text-white truncate" title={gObj.title}>{gObj.title}</h4>
                          <p className="text-xs text-neutral-400 line-clamp-2 mt-1 font-sans">{gObj.description}</p>
                        </div>
                      </div>

                      <div className="bg-neutral-900/60 p-2.5 px-4 flex items-center justify-between border-t border-neutral-800/40 text-[10px]">
                        <span className="text-neutral-500 font-mono">ID: {gObj.id}</span>
                        <button
                          onClick={() => {
                            if (confirm('A jeni të sigurt që dëshironi të fshini këtë foto nga galeria publike?')) {
                              onDeleteGalleryItem(gObj.id);
                            }
                          }}
                          className="text-rose-400 hover:text-rose-300 font-bold flex items-center"
                        >
                          <Trash2 size={12} className="mr-1" /> Fshi foton
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================= TAB 3: REVIEW MODERATOR (APPROVE & REJECT) ======================= */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold">Moderim Vlerësimesh (Reviews)</h3>
                  <p className="text-xs text-neutral-400 mt-1">Sistemi i aprovimit të klientëve para daljes në faqen e parë.</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-amber-500 bg-amber-500/10 px-3 py-1 rounded font-bold uppercase">
                    Mbrojtje Ndaj Spam
                  </span>
                </div>
              </div>

              {reviews.length === 0 ? (
                <div className="text-center py-12 text-neutral-500">
                  <p>Nuk ka ende asnjë review në sistem.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div 
                      key={rev.id} 
                      className={`border p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start gap-4 transition-all ${
                        rev.isApproved 
                          ? 'bg-neutral-950/40 border-neutral-800/80' 
                          : 'bg-amber-500/5 border-amber-500/30'
                      }`}
                    >
                      {/* Left: Author review details */}
                      <div className="space-y-2 max-w-2xl text-left">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-bold text-white block">
                            {rev.authorName} <span className="text-xs font-normal text-neutral-400 font-mono">({rev.authorVehicle || 'pa mjet'})</span>
                          </span>
                          {rev.isApproved ? (
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] uppercase font-bold px-2 py-0.5 rounded font-mono">
                              I Aprovuar (Publik)
                            </span>
                          ) : (
                            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[9px] uppercase font-bold px-2 py-0.5 rounded font-mono animate-pulse">
                              Në Pritje
                            </span>
                          )}
                        </div>

                        {/* Stars preview */}
                        <div className="flex items-center space-x-1 text-amber-400">
                          {[...Array(5)].map((_, sIdx) => (
                            <Star 
                              key={sIdx} 
                              size={12} 
                              className={sIdx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-700'} 
                            />
                          ))}
                        </div>

                        <p className="text-sm text-neutral-300 italic font-sans">&ldquo;{rev.comment}&rdquo;</p>

                        {/* Image attachment inside review */}
                        {rev.imageUrl && (
                          <div className="mt-2 flex items-center space-x-2">
                            <span className="text-xs text-neutral-500 font-mono uppercase">Foto e dërguar:</span>
                            <img 
                              src={rev.imageUrl} 
                              alt="Attachment" 
                              className="w-16 h-12 object-cover rounded-lg border border-neutral-800" 
                            />
                          </div>
                        )}
                      </div>

                      {/* Right: Actions */}
                      <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                        {!rev.isApproved && (
                          <button
                            onClick={() => onApproveReview(rev.id)}
                            className="bg-emerald-500 hover:bg-emerald-400 text-neutral-950 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center"
                          >
                            <Check size={14} className="mr-1 inline stroke-[2.5]" /> Aprovo
                          </button>
                        )}
                        <button
                          onClick={() => {
                            if (confirm('A jeni të sigurt që dëshironi të FSHINI këtë review?')) {
                              onDeleteReview(rev.id);
                            }
                          }}
                          className="bg-transparent hover:bg-rose-500/10 text-rose-400 border border-rose-500/20 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center"
                        >
                          <Trash2 size={13} className="mr-1 inline" /> Fshi/Refuzo
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================= TAB 3: SERVICES BACKGROUND EDITING (LIVE PHOTO ACCESS) ======================= */}
        {activeTab === 'services' && (
          <div className="space-y-8 animate-fade-in text-left">
            <div className="bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-3xl">
              <div className="max-w-xl">
                <h3 className="text-xl font-bold text-amber-500 flex items-center gap-2">
                  <Wrench size={20} />
                  <span>Sfondet e Shërbimeve Kryesore</span>
                </h3>
                <p className="mt-2 text-xs text-neutral-400 font-sans leading-relaxed">
                  Këtu mund të vendosni një <strong>Foto Live</strong> për secilën nga kartat e shërbimeve tuaja kryesore. Kjo foto do të zëvendësojë sfondin e thjeshtë të zi, duke krijuar një pamje fantastike dhe shumë profesionale me mjetet dhe punët tuaja reale rrugore.
                </p>
              </div>

              {serviceFeedback && (
                <div className={`mt-5 text-xs rounded-xl p-4 flex items-center gap-2.5 animate-fade-in ${
                  serviceFeedback.type === 'success' 
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-200' 
                    : 'bg-rose-500/10 border border-rose-500/20 text-rose-200'
                }`}>
                  {serviceFeedback.type === 'success' ? <CheckCircle size={14} className="text-emerald-400 shrink-0" /> : <AlertTriangle size={14} className="text-[#FF9F0A] shrink-0" />}
                  <span>{serviceFeedback.msg}</span>
                </div>
              )}

              {/* Grid of services */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {adminServicesList.map((service) => {
                  return (
                    <div 
                      key={service.id} 
                      className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden p-5 flex flex-col justify-between space-y-4"
                    >
                      <div>
                        {/* Service header info */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs bg-amber-500/10 text-amber-500 font-mono font-bold px-2.5 py-1 rounded-md border border-amber-500/10">
                            {service.id}
                          </span>
                          {service.badge && (
                            <span className="text-[10px] uppercase font-bold text-neutral-400 bg-white/[0.03] px-2 py-0.5 rounded border border-white/5">
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm font-bold text-white truncate" title={service.title}>
                          {service.title}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                          {service.description}
                        </p>
                      </div>

                      {/* Photo preview container */}
                      <div className="relative w-full h-32 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center text-center">
                        {service.bgImage ? (
                          <>
                            <img 
                              src={service.bgImage} 
                              alt={service.title} 
                              className="w-full h-full object-cover" 
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
                              <span className="text-white text-xs font-bold uppercase tracking-wider">Foto Aktive</span>
                            </div>
                          </>
                        ) : (
                          <div className="p-4 space-y-1">
                            <span className="text-neutral-600 block text-xs font-mono">Sfondi i Zi Standard</span>
                            <span className="text-[10px] text-neutral-500 block">(Nuk ka foto të ngarkuar)</span>
                          </div>
                        )}
                      </div>

                      {/* Customize Actions */}
                      <div className="space-y-3 pt-2 text-left">
                        {/* Option 1: URL input */}
                        <div>
                          <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">
                            Vendos URL të fotos:
                          </label>
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder="Shkruaj URL-në e fotos..."
                              className="bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs px-3 py-1.5 rounded-lg flex-grow shrink-0 focus:outline-none focus:border-amber-500 w-full"
                              onKeyDown={(e) => e.key === 'Enter' && handleUpdateServiceImage(service.id, (e.target as HTMLInputElement).value)}
                              defaultValue={service.bgImage || ''}
                              id={"url-input-" + service.id}
                            />
                            <button
                              onClick={() => {
                                const input = document.getElementById("url-input-" + service.id) as HTMLInputElement;
                                if (input) {
                                  handleUpdateServiceImage(service.id, input.value);
                                }
                              }}
                              className="bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-amber-500 px-2.5 py-1.5 rounded-lg text-xs font-bold"
                            >
                              Ruaj
                            </button>
                          </div>
                        </div>

                        {/* Option 2: Live File upload */}
                        <div>
                          <label className="block text-[10px] text-neutral-400 uppercase font-bold mb-1">
                            Ose Ngarko Foto Live:
                          </label>
                          <input 
                            type="file" 
                            accept="image/*"
                            id={"file-input-" + service.id}
                            className="hidden" 
                            onChange={(e) => {
                              const files = e.target.files;
                              if (files && files.length > 0) {
                                handleUploadServiceImageFile(service.id, files[0]);
                              }
                            }}
                          />
                          <button
                            onClick={() => {
                              const fileInput = document.getElementById("file-input-" + service.id);
                              if (fileInput) fileInput.click();
                            }}
                            className="w-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
                          >
                            <Upload size={12} className="text-amber-500" />
                            <span>Zgjidh e Ngarko Foto</span>
                          </button>
                        </div>

                        {/* Delete override option */}
                        {service.bgImage && (
                          <button
                            onClick={() => {
                              handleDeleteServiceImage(service.id);
                              const valInput = document.getElementById("url-input-" + service.id) as HTMLInputElement;
                              if (valInput) valInput.value = '';
                            }}
                            className="w-full bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all shadow-sm"
                          >
                            Rikthe Sfondin e Zi
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
