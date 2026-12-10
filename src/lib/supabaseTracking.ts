/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/*
-- SQL SCRIPT TO CREATE TABLE AND ENABLE REALTIME:
-- Run this in your Supabase SQL Editor:
--
-- CREATE TABLE IF NOT EXISTS public.klevi_tracking (
--   phone_number TEXT PRIMARY KEY,
--   latitude DOUBLE PRECISION NOT NULL,
--   longitude DOUBLE PRECISION NOT NULL,
--   is_live BOOLEAN DEFAULT true,
--   updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
-- );
--
-- -- Enable replication for realtime
-- alter publication supabase_realtime add table public.klevi_tracking;
*/

import { getSupabase } from '../supabaseClient';
import { broadcastAdminLocation, subscribeToAdminLocation } from '../dbSync';

export interface TrackingData {
  phone_number: string;
  latitude: number;
  longitude: number;
  is_live: boolean;
  updated_at: string;
}

const PRIMARY_PHONE = '0683631248';

/**
 * Pushes the Admin's live location to Supabase using an upsert operation.
 */
export async function pushAdminLocation(latitude: number, longitude: number, isLive: boolean = true): Promise<void> {
  // Dual-sync to Firestore for maximum reliability and redundancy
  try {
    await broadcastAdminLocation(latitude, longitude, isLive);
  } catch (err) {
    console.error('Failed to dual-push admin location to Firestore:', err);
  }

  const supabase = getSupabase();
  if (!supabase) return;

  const { error } = await supabase
    .from('klevi_tracking')
    .upsert(
      {
        phone_number: PRIMARY_PHONE,
        latitude,
        longitude,
        is_live: isLive,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'phone_number' }
    );

  if (error) {
    console.error('Error in pushAdminLocation:', error);
    throw error;
  }
}

/**
 * Sets the Admin's live status to offline without overwriting their registered latitude and longitude.
 */
export async function setAdminOffline(): Promise<void> {
  let lastLat = 41.3275;
  let lastLng = 19.8187;

  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data } = await supabase
        .from('klevi_tracking')
        .select('latitude, longitude')
        .eq('phone_number', PRIMARY_PHONE)
        .single();
      if (data && typeof data.latitude === 'number' && typeof data.longitude === 'number') {
        lastLat = data.latitude;
        lastLng = data.longitude;
      }
    } catch (err) {
      console.warn("Could not retrieve last coordinates from Supabase to set offline:", err);
    }
  }

  try {
    await broadcastAdminLocation(lastLat, lastLng, false);
  } catch (err) {
    console.error('Failed to update Firestore offline status:', err);
  }

  if (!supabase) return;

  const { error } = await supabase
    .from('klevi_tracking')
    .update({
      is_live: false,
      updated_at: new Date().toISOString()
    })
    .eq('phone_number', PRIMARY_PHONE);

  if (error) {
    console.error('Error in setAdminOffline:', error);
    throw error;
  }
}

/**
 * Subscribes to the live realtime changes of the Admin's tracking state in Supabase.
 */
export function subscribeToAdmin(callback: (data: TrackingData | null) => void): () => void {
  // Subscribe to Firestore in parallel to guarantee zero-delay reception from either database
  let unsubscribeFirestore = () => {};
  try {
    unsubscribeFirestore = subscribeToAdminLocation((fireLoc) => {
      if (fireLoc) {
        callback({
          phone_number: PRIMARY_PHONE,
          latitude: fireLoc.lat,
          longitude: fireLoc.lng,
          is_live: fireLoc.isLive,
          updated_at: fireLoc.updatedAt || new Date().toISOString()
        });
      }
    });
  } catch (err) {
    console.error("Firestore parallel subscription bypassed:", err);
  }

  const supabase = getSupabase();
  if (!supabase) {
    // If Supabase is missing, work completely with the Firestore live event stream
    return unsubscribeFirestore;
  }

  // Active poller/fetch initial row
  const fetchInitial = async () => {
    try {
      const { data, error } = await supabase
        .from('klevi_tracking')
        .select('*')
        .eq('phone_number', PRIMARY_PHONE)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          // Record is not found. Let's automatically upsert an initial record so the map is never empty!
          const defaultRecord: TrackingData = {
            phone_number: PRIMARY_PHONE,
            latitude: 41.3275, // Central Tiranë
            longitude: 19.8187,
            is_live: false,
            updated_at: new Date().toISOString()
          };
          
          await supabase.from('klevi_tracking').upsert(defaultRecord, { onConflict: 'phone_number' });
          callback(defaultRecord);
        } else {
          console.error('Error fetching initial tracking value:', error);
          callback(null);
        }
      } else {
        callback(data);
      }
    } catch (e) {
      console.error('Exception in fetchInitial:', e);
      callback(null);
    }
  };

  fetchInitial();

  // Create real-time channel subscription
  const channel = supabase
    .channel('klevi-tracker-realtime')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'klevi_tracking',
        filter: `phone_number=eq.${PRIMARY_PHONE}`
      },
      (payload) => {
        if (payload.new) {
          callback(payload.new as TrackingData);
        }
      }
    )
    .subscribe();

  return () => {
    unsubscribeFirestore();
    supabase.removeChannel(channel);
  };
}
