/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

interface LuxuryMapProps {
  userLat: number | null;
  userLng: number | null;
  adminLat: number | null;
  adminLng: number | null;
  isAdminLive?: boolean;
  onUserPinDrop: (lat: number, lng: number) => void;
  permissionFailed: boolean;
  routeCoords?: [number, number][];
}

export default function LuxuryMap({
  userLat,
  userLng,
  adminLat,
  adminLng,
  isAdminLive,
  onUserPinDrop,
  permissionFailed,
  routeCoords
  }: LuxuryMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const adminMarkerRef = useRef<L.Marker | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);

  // Parse and sanitize coordinates dynamically on every render to withstand any types
  const parsedUserLat = userLat !== null && userLat !== undefined && !isNaN(Number(userLat)) ? Number(userLat) : null;
  const parsedUserLng = userLng !== null && userLng !== undefined && !isNaN(Number(userLng)) ? Number(userLng) : null;
  const parsedAdminLat = adminLat !== null && adminLat !== undefined && !isNaN(Number(adminLat)) ? Number(adminLat) : null;
  const parsedAdminLng = adminLng !== null && adminLng !== undefined && !isNaN(Number(adminLng)) ? Number(adminLng) : null;

  useEffect(() => {
    // Inject Leaflet style safely
    const linkId = 'leaflet-css';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
  }, []);

  // 1. One-time Setup of Map Instance
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Reset container's Leaflet memory on mount to prevent "Map container already initialized" clashes
    const container = mapContainerRef.current as any;
    if (container._leaflet_id) {
      container._leaflet_id = null;
    }
    container.innerHTML = '';

    // Determine initial center strictly with numbers
    const initialLat = parsedUserLat || parsedAdminLat || 41.3275;
    const initialLng = parsedUserLng || parsedAdminLng || 19.8187;

    // Direct instantiation of map
    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false,
      center: [initialLat, initialLng],
      zoom: 12
    });

    mapRef.current = map;

    // Dark sleek luxurious map overlay
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20
    }).addTo(map);

    // Execute size recalculation safety
    const timer = setTimeout(() => {
      if (mapRef.current) {
        try {
          mapRef.current.invalidateSize();
        } catch (e) {
          console.warn('Invalidate map size soft-silenced:', e);
        }
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (err) {
          console.warn('Map unmount cleanup avoided error safely:', err);
        }
        mapRef.current = null;
      }
      adminMarkerRef.current = null;
      userMarkerRef.current = null;
      polylineRef.current = null;
    };
  }, []);

  // 2. Click Handler Re-binding on permissionFailed / onUserPinDrop changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const handleMapClick = (e: L.LeafletMouseEvent) => {
      if (permissionFailed && e.latlng && typeof e.latlng.lat === 'number' && typeof e.latlng.lng === 'number') {
        onUserPinDrop(e.latlng.lat, e.latlng.lng);
      }
    };

    if (permissionFailed) {
      map.on('click', handleMapClick);
    }

    return () => {
      map.off('click', handleMapClick);
    };
  }, [permissionFailed, onUserPinDrop]);

  // 3. Dynamic Telemetry & Layer Updater (No full map redrawing)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Update or create Admin Marker with absolute numeric checks
    if (parsedAdminLat !== null && parsedAdminLng !== null) {
      const isLive = !!isAdminLive;
      const adminIcon = L.divIcon({
        html: `
          <div class="relative w-11 h-11 flex flex-col items-center justify-center">
            ${isLive 
              ? '<span class="animate-pulse absolute inline-flex h-11 w-11 rounded-full bg-emerald-500 opacity-25"></span>' 
              : '<span class="absolute inline-flex h-11 w-11 rounded-full bg-neutral-500 opacity-15"></span>'}
            <div class="w-10 h-10 rounded-full bg-neutral-950 border-2 ${isLive ? 'border-emerald-400' : 'border-neutral-500'} flex items-center justify-center text-xl z-20 shadow-xl shadow-black/50">
              🚚
            </div>
          </div>
        `,
        className: 'admin-luxury-pin',
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      });

      // Always remove previous marker and recreate it brand-new to prevent Leaflet _leaflet_pos exceptions
      if (adminMarkerRef.current) {
        try { adminMarkerRef.current.remove(); } catch (err) {}
      }
      adminMarkerRef.current = L.marker([parsedAdminLat, parsedAdminLng], { icon: adminIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: Inter, sans-serif; padding: 4px; color: #111; min-width: 150px;">
            <div style="font-weight: 800; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #111;">Auto Karo Klevi</div>
            <div style="font-size: 9px; color: ${isLive ? '#10b981' : '#6b7280'}; font-weight: 700; margin-top: 3px; display: flex; items-center: center; gap: 4px;">
              <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background-color: ${isLive ? '#10b981' : '#6b7280'};"></span>
              ${isLive ? 'AKTIV DHE LIVE TANI' : 'JASHTË LINJE'}
            </div>
            <div style="font-size: 9px; color: #4b5563; margin-top: 5px; line-height: 1.4;">
              Pozicioni GPS:<br/>
              <b>${parsedAdminLat.toFixed(5)}, ${parsedAdminLng.toFixed(5)}</b>
            </div>
          </div>
        `);
    } else {
      if (adminMarkerRef.current) {
        try { adminMarkerRef.current.remove(); } catch (err) {}
        adminMarkerRef.current = null;
      }
    }

    // Update or create User Marker with absolute numeric checks
    if (parsedUserLat !== null && parsedUserLng !== null) {
      const userIcon = L.divIcon({
        html: `
          <div class="relative w-8 h-8 flex flex-col items-center justify-center">
            <span class="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-white opacity-40"></span>
            <div class="w-7 h-7 rounded-full bg-white border-2 border-neutral-950 flex items-center justify-center text-xs shadow-lg font-black z-20 text-neutral-950">
              📍
            </div>
          </div>
        `,
        className: 'user-luxury-pin',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      // Always remove previous marker and recreate it brand-new to prevent Leaflet _leaflet_pos exceptions
      if (userMarkerRef.current) {
        try { userMarkerRef.current.remove(); } catch (err) {}
      }
      userMarkerRef.current = L.marker([parsedUserLat, parsedUserLng], { icon: userIcon }).addTo(map);
    } else {
      if (userMarkerRef.current) {
        try { userMarkerRef.current.remove(); } catch (err) {}
        userMarkerRef.current = null;
      }
    }

    // Update or draw Polyline with strict numerical path safety filtering
    if (polylineRef.current) {
      try { polylineRef.current.remove(); } catch (err) {}
      polylineRef.current = null;
    }

    if (routeCoords && routeCoords.length > 0) {
      const validCoords = routeCoords.filter(
        c => Array.isArray(c) && typeof c[0] === 'number' && typeof c[1] === 'number' && !isNaN(c[0]) && !isNaN(c[1])
      );

      if (validCoords.length > 0) {
        polylineRef.current = L.polyline(validCoords, {
          color: '#FF9F0A',
          weight: 4,
          opacity: 0.9,
          lineCap: 'round',
          lineJoin: 'round',
          dashArray: '1, 6'
        }).addTo(map);
      }
    }

    // Adapt Viewport Fitting (Zoom to Bounds) inside a safe layout delay to guarantee proper container sizing
    const fitTimer = setTimeout(() => {
      const activeMap = mapRef.current;
      if (!activeMap) return;

      try {
        const points: L.LatLngExpression[] = [];
        if (routeCoords && routeCoords.length > 0) {
          routeCoords.forEach((coord) => {
            if (Array.isArray(coord) && typeof coord[0] === 'number' && typeof coord[1] === 'number' && !isNaN(coord[0]) && !isNaN(coord[1])) {
              points.push(coord);
            }
          });
        } else {
          if (parsedAdminLat !== null && parsedAdminLng !== null) {
            points.push([parsedAdminLat, parsedAdminLng]);
          }
          if (parsedUserLat !== null && parsedUserLng !== null) {
            points.push([parsedUserLat, parsedUserLng]);
          }
        }

        if (points.length > 1) {
          const bounds = L.latLngBounds(points);
          activeMap.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
        } else if (points.length === 1) {
          activeMap.setView(points[0], 13);
        }
      } catch (e) {
        console.warn('Leaflet fitBounds failed safely:', e);
      }
    }, 50);

    return () => {
      clearTimeout(fitTimer);
    };
  }, [parsedUserLat, parsedUserLng, parsedAdminLat, parsedAdminLng, isAdminLive, routeCoords]);

  return (
    <div className="relative w-full h-[260px] sm:h-[320px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-950 select-none">
      <div ref={mapContainerRef} className="w-full h-full" style={{ zIndex: 10 }} />
      
      {/* Interactive premium details Hud */}
      <div className="absolute top-3 left-3 bg-neutral-900/90 border border-white/15 px-3 py-1.5 rounded-xl text-[9px] uppercase tracking-widest font-mono text-neutral-300 pointer-events-none z-[1000] backdrop-blur-md flex items-center gap-1.5 align-middle shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF9F0A] animate-ping inline-block"></span>
        <span>Harta Taktike GPS</span>
      </div>

      {permissionFailed && !userLat && (
        <div className="absolute inset-x-0 bottom-4 mx-auto max-w-[90%] bg-neutral-900/95 border border-[#FF9F0A]/30 px-3.5 py-2.5 rounded-2xl text-[10px] text-center text-[#FFC14D] font-medium z-[1000] backdrop-blur-md flex items-center justify-center gap-2 shadow-lg animate-bounce select-none pointer-events-none">
          <span>👇 Klikoni mbi hartë për të specifikuar pikën tuaj të asistencës!</span>
        </div>
      )}
    </div>
  );
}
