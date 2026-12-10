/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { subscribeToAdmin, TrackingData } from '../lib/supabaseTracking';
import LuxuryMap from './LuxuryMap';

// Haversine formula for fallback distance matrix calculation
function calculateHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export default function UserDashboard() {
  const [adminData, setAdminData] = useState<TrackingData>(() => ({
    phone_number: '0683631248',
    latitude: 41.3275, // Central Tiranë
    longitude: 19.8187,
    is_live: false,
    updated_at: new Date().toISOString()
  }));
  
  // Client coordinates states
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [tempLat, setTempLat] = useState<number | null>(null);
  const [tempLng, setTempLng] = useState<number | null>(null);

  const [permissionFailed, setPermissionFailed] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [isIframe, setIsIframe] = useState<boolean>(false);

  // Stats calculation
  const [distance, setDistance] = useState<number | null>(null);
  const [eta, setEta] = useState<number | null>(null);
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);

  // Qytetet kryesore per zgjedhje te shpejte nese nuk lejohet GPS
  const QUICK_CITIES = [
    { name: 'Tiranë', lat: 41.3275, lng: 19.8187 },
    { name: 'Durrës', lat: 41.3181, lng: 19.4414 },
    { name: 'Fier', lat: 40.7275, lng: 19.5622 },
    { name: 'Vlorë', lat: 40.4514, lng: 19.4891 },
    { name: 'Shkodër', lat: 42.0692, lng: 19.5122 }
  ];

  // Subscribe to Admin Live telemetry via Supabase
  useEffect(() => {
    const unsubscribe = subscribeToAdmin((data) => {
      if (data) {
        setAdminData(data);
      }
    });
    return () => {
      unsubscribe();
    };
  }, []);

  // Check if inside an iframe (common sandbox on mobile for dev servers)
  useEffect(() => {
    setIsIframe(window.self !== window.top);
  }, []);

  // Set real coordinates with continuous geolocation watch & force-refresh interval
  useEffect(() => {
    if (!navigator.geolocation) {
      setPermissionFailed(true);
      setLoading(false);
      return;
    }

    let watchId: number;
    let active = true;

    const updateLocation = (coords: GeolocationCoordinates) => {
      if (!active) return;
      setUserLat(coords.latitude);
      setUserLng(coords.longitude);
      setLoading(false);
      setPermissionFailed(false);
    };

    const startGPSWatch = () => {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          updateLocation(position.coords);
        },
        (err) => {
          console.warn("Mobile continuous GPS error, attempting fallback...", err);
          // Try low accuracy fast fallback immediately
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              updateLocation(pos.coords);
            },
            (fallbackErr) => {
              console.warn("Fallback GPS check failed as well:", fallbackErr);
              // Only fail if we completely lack coordinates
              if (active) {
                setUserLat((prev) => {
                  if (prev === null) {
                    setPermissionFailed(true);
                  }
                  return prev;
                });
                setLoading(false);
              }
            },
            { enableHighAccuracy: false, timeout: 12000, maximumAge: 15000 }
          );
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    };

    startGPSWatch();

    // Force-refresh tick interval (every 8 seconds to bypass mobile engine sleep states)
    const tickInterval = setInterval(() => {
      if (!active) return;
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          updateLocation(position.coords);
        },
        (err) => {
          console.warn("Mobile tick GPS refresh missed:", err);
        },
        { enableHighAccuracy: true, timeout: 7000, maximumAge: 0 }
      );
    }, 8000);

    return () => {
      active = false;
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
      clearInterval(tickInterval);
    };
  }, []);

  const triggerGpsRetry = () => {
    setLoading(true);
    setPermissionFailed(false);
    if (!navigator.geolocation) {
      setPermissionFailed(true);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLat(position.coords.latitude);
        setUserLng(position.coords.longitude);
        setLoading(false);
        setPermissionFailed(false);
      },
      (err) => {
        console.warn("Manual GPS retry fail:", err);
        // Try low accuracy fallback
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setUserLat(pos.coords.latitude);
            setUserLng(pos.coords.longitude);
            setLoading(false);
            setPermissionFailed(false);
          },
          () => {
            setPermissionFailed(true);
            setLoading(false);
          },
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 10000 }
        );
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  };

  // Dynamically calculate Distance & ETA Matrix whenever locations change
  useEffect(() => {
    const latA = userLat;
    const lngA = userLng;
    const latB = adminData?.latitude;
    const lngB = adminData?.longitude;

    if (latA !== null && lngA !== null && latB !== undefined && latB !== null && lngB !== undefined && lngB !== null) {
      // Calculate haversine distance as immediate local estimate
      const distanceKm = calculateHaversineDistance(latA, lngA, latB, lngB);
      setDistance(parseFloat(distanceKm.toFixed(1)));
      
      const travelHours = distanceKm / 55;
      const travelMinutes = Math.max(5, Math.round(travelHours * 60)); // minimum 5 mins
      setEta(travelMinutes);

      let isMounted = true;
      const fetchRoute = async () => {
        try {
          const response = await fetch(
            `https://router.projectosrm.org/route/v1/driving/${lngA},${latA};${lngB},${latB}?overview=full&geometries=geojson`
          );
          const data = await response.json();
          if (isMounted && data.code === 'Ok' && data.routes && data.routes[0]) {
            const route = data.routes[0];
            // OSRM returns geometry coordinates as [lng, lat]
            const coords: [number, number][] = route.geometry.coordinates.map((c: any) => [c[1], c[0]]);
            setRouteCoords(coords);

            // Set more accurate OSRM driving distance and duration
            if (route.distance) {
              const osrmDistanceKm = route.distance / 1000;
              setDistance(parseFloat(osrmDistanceKm.toFixed(1)));
            }
            if (route.duration) {
              const osrmDurationMin = Math.max(5, Math.round(route.duration / 60));
              setEta(osrmDurationMin);
            }
          } else {
            // Direct straight-line path fallback
            if (isMounted) {
              setRouteCoords([[latA, lngA], [latB, lngB]]);
            }
          }
        } catch (err) {
          console.warn("OSRM routing failed, fallback to straight line polyline:", err);
          if (isMounted) {
            setRouteCoords([[latA, lngA], [latB, lngB]]);
          }
        }
      };

      fetchRoute();
      return () => {
        isMounted = false;
      };
    } else {
      setDistance(null);
      setEta(null);
      setRouteCoords([]);
    }
  }, [userLat, userLng, adminData]);

  // Handler for manual coordinate picking
  const handlePinDroppedOnMap = (lat: number, lng: number) => {
    setTempLat(lat);
    setTempLng(lng);
  };

  // Confirm manual location and configure tracking matrix
  const handleConfirmLocation = () => {
    if (tempLat !== null && tempLng !== null) {
      setUserLat(tempLat);
      setUserLng(tempLng);
      setTempLat(null);
      setTempLng(null);
    }
  };

  return (
    <div className="w-full bg-white/[0.03] border border-white/10 rounded-[32px] p-6 sm:p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden saturate-125 select-none animate-fade-in">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9F0A]/5 rounded-full blur-3xl pointer-events-none"></div>

      {loading ? (
        <div className="min-h-[250px] flex flex-col items-center justify-center space-y-3.5">
          <span className="w-6 h-6 border-2 border-[#FF9F0A] border-t-transparent rounded-full animate-spin"></span>
          <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono animate-pulse">Po inicializojmë lidhjen satelitore...</span>
        </div>
      ) : (
        <div className="space-y-6.5">
          
          {/* Header Dashboard section */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
            <div>
              <h3 className="text-white text-base font-bold font-display uppercase tracking-widest flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                </span>
                Sistemi i Monitorimit GPS
              </h3>
              <p className="text-[10px] text-neutral-400 mt-1 font-medium leading-relaxed uppercase tracking-wider">
                 {adminData?.is_live 
                  ? 'Lidhur me satelitin e karrotrecit klevi në kohë reale' 
                  : adminData?.latitude && adminData?.longitude
                    ? `Vendndodhja e fundit e regjistruar e Adminit: ${adminData.latitude.toFixed(4)}, ${adminData.longitude.toFixed(4)}`
                    : 'Duke kërkuar koordinatat e fundit të Adminit...'}
              </p>
            </div>

            {/* Signal Status Capsule */}
            <div className="self-start sm:self-auto bg-neutral-900 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider">
              <span className={`w-1.5 h-1.5 rounded-full ${adminData?.is_live ? 'bg-emerald-400' : 'bg-neutral-500 animate-pulse'}`} />
              <span className="text-neutral-300">
                {adminData?.is_live ? 'Status: AKTIV' : 'Status: OFFLINE'}
              </span>
            </div>
          </div>

          {/* Quick Stats Grid View */}
          <div className="grid grid-cols-2 gap-4">
            {/* ETA gauge card */}
            <div className="bg-neutral-900/50 border border-white/5 p-4.5 sm:p-5 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-sans">Koha e mbërritjes (ETA)</span>
              <div className="mt-3.5 flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-black font-display text-[#FF9F0A]">
                  {eta !== null ? `~${eta}` : '--'}
                </span>
                <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-wider font-mono">Minuta</span>
              </div>
            </div>

            {/* Distance gauge card */}
            <div className="bg-neutral-900/50 border border-white/5 p-4.5 sm:p-5 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-all">
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-sans">Distanca në rrugë</span>
              <div className="mt-3.5 flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-black font-display text-white">
                  {distance !== null ? distance : '--'}
                </span>
                <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-wider font-mono">Kilometra</span>
              </div>
            </div>
          </div>

          {/* Interactive Map Section */}
          <div className="space-y-4">
            {isIframe && (
              <div className="bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/15 p-4.5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-[#FF9F0A] uppercase tracking-widest font-mono">📱 Sugjerim për Celularë</span>
                  <p className="text-[11px] text-neutral-300 leading-relaxed">
                    Sistemet operative Mobile (iOS & Android) bllokojnë GPS automatike brenda dritareve të mbyllura (iframes).
                  </p>
                </div>
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF9F0A] hover:bg-[#FFC14D] text-neutral-950 text-[10px] font-black uppercase tracking-wider px-4.5 py-3 rounded-xl transition-all shadow-lg active:scale-95 text-center whitespace-nowrap"
                >
                  Hap në Tab të Ri 🚀
                </a>
              </div>
            )}

            {permissionFailed && (
              <div className="bg-neutral-900 border border-amber-500/20 p-4.5 rounded-2xl space-y-4.5 animate-fade-in">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-mono">⚠️ Informacion mbi GPS</span>
                    <p className="text-[11px] text-neutral-300 leading-relaxed">
                      Nuk arritëm të marrim vendndodhjen tuaj automatike. Mund të shtypni "Provo Përsëri", të klikoni direkt mbi hartë, ose të zgjidhni një qytet për ndihmë të shpejtë më poshtë:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={triggerGpsRetry}
                    className="bg-neutral-800 hover:bg-neutral-700 text-white border border-white/10 text-[9px] font-bold uppercase tracking-wider px-4.5 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap self-stretch md:self-auto text-center"
                  >
                    🔄 Provo Përsëri GPS
                  </button>
                </div>

                {/* Quick Albanian cities list selector for fast backup drops */}
                <div className="pt-3 border-t border-white/5 space-y-2">
                  <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-mono">Zgjedhje e Shpejtë (Qyteti më i afërt):</span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_CITIES.map((city) => (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => {
                          setUserLat(city.lat);
                          setUserLng(city.lng);
                          setPermissionFailed(false);
                        }}
                        className="bg-neutral-950 hover:bg-neutral-850 hover:border-[#FF9F0A]/40 border border-white/10 text-[10px] text-neutral-300 font-medium px-3 py-2 rounded-xl transition-all cursor-pointer"
                      >
                        📍 {city.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {userLat !== null && userLng !== null && (
              <div className="text-[9px] font-mono text-neutral-400 flex items-center justify-between bg-neutral-900/40 px-3.5 py-2.5 rounded-xl border border-white/5">
                <span>VENDNDODHJA JUAJ AKTIVE: <strong className="text-white">Lat {userLat.toFixed(5)}, Lng {userLng.toFixed(5)}</strong></span>
                <span className="text-emerald-400 font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Sinkronizuar Live
                </span>
              </div>
            )}

            <LuxuryMap
              userLat={userLat || tempLat}
              userLng={userLng || tempLng}
              adminLat={adminData?.latitude || null}
              adminLng={adminData?.longitude || null}
              isAdminLive={adminData?.is_live ?? false}
              onUserPinDrop={handlePinDroppedOnMap}
              permissionFailed={permissionFailed}
              routeCoords={routeCoords}
            />

            {/* User Drop pinning confirmation UI */}
            {tempLat !== null && tempLng !== null && (
              <div className="bg-neutral-900 border border-[#FF9F0A]/30 p-4.5 rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4.5 animate-fade-in shadow-xl shadow-[#FF9F0A]/5">
                <div className="font-mono text-[9px] text-neutral-400 flex flex-col gap-1">
                  <span className="text-[#FFC14D] font-bold text-[10px] uppercase tracking-wider">Vendndodhja e selektuar:</span>
                  <div className="flex gap-4 mt-0.5">
                    <span>LAT: <strong className="text-white">{tempLat.toFixed(5)}</strong></span>
                    <span>LNG: <strong className="text-white">{tempLng.toFixed(5)}</strong></span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmLocation}
                  className="bg-[#FF9F0A] hover:bg-[#FFC14D] text-neutral-950 font-black text-[10px] uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-lg active:scale-95 cursor-pointer text-center sm:w-auto w-full"
                >
                  Konfirmo Vendndodhjen Këtu 🎯
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
