import { db, auth } from './firebase';
import { GalleryItem, Review } from './types';
import { INITIAL_GALLERY, INITIAL_REVIEWS } from './data';
import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  deleteDoc, 
  updateDoc,
  onSnapshot
} from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
      tenantId: auth?.currentUser?.tenantId || null,
      providerInfo: auth?.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error Detailed Info: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// References
const galleryCol = collection(db, 'gallery');
const reviewsCol = collection(db, 'reviews');
const servicesCol = collection(db, 'services_custom');
const adminLocCol = collection(db, 'admin_location');

export interface AdminLocationData {
  lat: number;
  lng: number;
  isLive: boolean;
  updatedAt: string;
}

export async function fetchGalleryFromFirestore(): Promise<GalleryItem[]> {
  try {
    const snapshot = await getDocs(galleryCol);
    if (snapshot.empty) {
      // Seed initial data
      console.log('Seeding initial gallery to Firestore...');
      for (const item of INITIAL_GALLERY) {
        try {
          await setDoc(doc(galleryCol, item.id), item);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `gallery/${item.id}`);
        }
      }
      return INITIAL_GALLERY;
    }
    const items: GalleryItem[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as GalleryItem);
    });
    // Sort by uploadedAt descending (newest on top)
    return items.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  } catch (error) {
    if (error instanceof Error && error.message.includes('"operationType"')) {
      throw error;
    }
    // Fallback if needed, but we must log/bubble up the standard FirestoreErrorInfo error block
    try {
      handleFirestoreError(error, OperationType.GET, 'gallery');
    } catch (e) {
      console.error(e);
      const saved = localStorage.getItem('klevi_gallery');
      return saved ? JSON.parse(saved) : INITIAL_GALLERY;
    }
  }
}

export async function addGalleryItemToFirestore(item: GalleryItem): Promise<void> {
  try {
    await setDoc(doc(galleryCol, item.id), item);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `gallery/${item.id}`);
  }
}

export async function deleteGalleryItemFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(galleryCol, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
  }
}

export async function fetchReviewsFromFirestore(): Promise<Review[]> {
  try {
    const snapshot = await getDocs(reviewsCol);
    if (snapshot.empty) {
      // Seed initial data
      console.log('Seeding initial reviews to Firestore...');
      for (const review of INITIAL_REVIEWS) {
        try {
          await setDoc(doc(reviewsCol, review.id), review);
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `reviews/${review.id}`);
        }
      }
      return INITIAL_REVIEWS;
    }
    const items: Review[] = [];
    snapshot.forEach((docSnap) => {
      items.push(docSnap.data() as Review);
    });
    // Sort by createdAt descending
    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    if (error instanceof Error && error.message.includes('"operationType"')) {
      throw error;
    }
    try {
      handleFirestoreError(error, OperationType.GET, 'reviews');
    } catch (e) {
      console.error(e);
      const saved = localStorage.getItem('klevi_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    }
  }
}

export async function addReviewToFirestore(review: Review): Promise<void> {
  try {
    await setDoc(doc(reviewsCol, review.id), review);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `reviews/${review.id}`);
  }
}

export async function updateReviewApprovalInFirestore(id: string, isApproved: boolean): Promise<void> {
  try {
    await updateDoc(doc(reviewsCol, id), { isApproved });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `reviews/${id}`);
  }
}

export async function deleteReviewFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(reviewsCol, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
  }
}

export async function fetchCustomServicesFromFirestore(): Promise<Record<string, { bgImage?: string }>> {
  try {
    const snapshot = await getDocs(servicesCol);
    const customData: Record<string, { bgImage?: string }> = {};
    snapshot.forEach((docSnap) => {
      customData[docSnap.id] = docSnap.data() as { bgImage?: string };
    });
    return customData;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.GET, 'services_custom');
    } catch (e) {
      console.error(e);
      const saved = localStorage.getItem('klevi_services_custom');
      return saved ? JSON.parse(saved) : {};
    }
  }
}

export async function saveCustomServiceToFirestore(serviceId: string, bgImage: string): Promise<void> {
  try {
    await setDoc(doc(servicesCol, serviceId), { bgImage });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `services_custom/${serviceId}`);
  }
}

export async function deleteCustomServiceFromFirestore(serviceId: string): Promise<void> {
  try {
    await deleteDoc(doc(servicesCol, serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `services_custom/${serviceId}`);
  }
}

export async function broadcastAdminLocation(lat: number, lng: number, isLive: boolean): Promise<void> {
  try {
    await setDoc(doc(adminLocCol, 'current'), {
      lat,
      lng,
      isLive,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'admin_location/current');
  }
}

export async function fetchAdminLocation(): Promise<AdminLocationData | null> {
  try {
    const snapshot = await getDocs(adminLocCol);
    if (snapshot.empty) {
      return null;
    }
    let data: AdminLocationData | null = null;
    snapshot.forEach((docSnap) => {
      if (docSnap.id === 'current') {
        data = docSnap.data() as AdminLocationData;
      }
    });
    return data;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.GET, 'admin_location');
    } catch (e) {
      console.error(e);
      return null;
    }
  }
}

export function subscribeToAdminLocation(onUpdate: (data: AdminLocationData | null) => void): () => void {
  const docRef = doc(adminLocCol, 'current');
  return onSnapshot(
    docRef,
    (docSnap) => {
      if (docSnap.exists()) {
        onUpdate(docSnap.data() as AdminLocationData);
      } else {
        onUpdate(null);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'admin_location/current');
    }
  );
}

// ==========================================
// SUPABASE REALTIME TRACKING SECTION (Hapi 1)
// ==========================================
/*
  HOW TO INTEGRATE SUPABASE IN YOUR PANEL:

  1. Create the `admin_location` table in the Supabase SQL Editor:
     
     CREATE TABLE public.admin_location (
       id text NOT NULL DEFAULT 'current'::text,
       lat double precision NOT NULL,
       lng double precision NOT NULL,
       "isLive" boolean NOT NULL DEFAULT false,
       updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
       CONSTRAINT admin_location_pkey PRIMARY KEY (id)
     );

     -- Enable Row Level Security (RLS) or add standard policies:
     ALTER TABLE public.admin_location ENABLE ROW LEVEL SECURITY;
     CREATE POLICY "Lejo lexime publike për të gjithë" ON public.admin_location FOR SELECT USING (true);
     CREATE POLICY "Lejo update ose insert për të gjithë (apo sipas roleve)" ON public.admin_location FOR ALL USING (true) WITH CHECK (true);

  2. IMPORTANT: You MUST active the Realtime capabilities for this table!
     - In your Supabase Dashboard:
       a. Go to "Database" -> "Replication" (or "Realtime" depending on your dashboard version).
       b. Select / edit publication "supabase_realtime"
       c. Turn on replication for your "admin_location" table by toggling the switch or checking the box.
       d. Save / apply changes.
     - Fast SQL command way to enable Realtime:
       
       ALTER PUBLICATION supabase_realtime ADD TABLE admin_location;
*/

import { supabase } from './supabaseClient';

export interface SupabaseAdminLocation {
  id: string;
  lat: number;
  lng: number;
  isLive: boolean;
  updated_at: string;
}

// Function to broadcast / update / upsert driver GPS positioning to Supabase and Firestore tables simultaneously
export async function updateAdminLocation(lat: number, lng: number, isLive: boolean): Promise<void> {
  // Step 1: Always update Firestore as the robust, verified fallback database
  let firestoreSuccess = false;
  try {
    await broadcastAdminLocation(lat, lng, isLive);
    firestoreSuccess = true;
    console.log("Successfully broadcasted position to Firestore backup stream.");
  } catch (err) {
    console.error("Firestore live broadcast failed:", err);
  }

  // Step 2: Handle Supabase update (if configured)
  if (!supabase) {
    console.warn("Supabase is not initialized. Location broadcast completed via Firestore fallback only.");
    return;
  }

  try {
    const { error } = await supabase
      .from('admin_location')
      .upsert(
        {
          id: 'current',
          lat: Number(lat),
          lng: Number(lng),
          isLive: Boolean(isLive),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );

    if (error) {
      console.warn("Supabase upsert failed, but Firestore fallback was successful:", error.message);
      if (!firestoreSuccess) {
        throw new Error("Të dy kanalet (Firestore & Supabase) dështuan të regjistrojnë lokacionin: " + error.message);
      }
    } else {
      console.log("Successfully broadcasted position to Supabase Realtime channel.", { lat, lng, isLive });
    }
  } catch (err) {
    console.warn("Supabase request crashed, but Firestore fallback is safeguarding the session:", err);
    if (!firestoreSuccess) {
      throw err;
    }
  }
}

// Function to fetch the current location (initial state on mount)
export async function fetchAdminLocationSupabase(): Promise<SupabaseAdminLocation | null> {
  let supabaseResult: SupabaseAdminLocation | null = null;
  
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_location')
        .select('*')
        .eq('id', 'current')
        .single();
      
      if (!error && data) {
        supabaseResult = data as SupabaseAdminLocation;
      }
    } catch (err) {
      console.warn("Supabase initial fetch failed, retrieving from Firestore instead:", err);
    }
  }

  if (supabaseResult) return supabaseResult;

  // Final fallback to Firestore
  try {
    const fireLoc = await fetchAdminLocation();
    if (fireLoc) {
      return {
        id: 'current',
        lat: fireLoc.lat,
        lng: fireLoc.lng,
        isLive: fireLoc.isLive,
        updated_at: fireLoc.updatedAt
      };
    }
  } catch (err) {
    console.error("Firestore initial fetch backup failed as well:", err);
  }

  return null;
}

// Function to listen live to any coordinate changes in the `admin_location` table using Supabase Realtime Channels with transparent Firestore Dual-Sync
export function subscribeToAdminLocationSupabase(
  onUpdate: (data: { lat: number; lng: number; isLive: boolean } | null) => void
): () => void {
  // If Supabase is not configured, fall back instantly to Firestore subscription stream
  if (!supabase) {
    console.warn("Supabase is not initialized. Listening dynamically to Firestore live feed.");
    return subscribeToAdminLocation((fireLoc) => {
      onUpdate(fireLoc ? { lat: fireLoc.lat, lng: fireLoc.lng, isLive: fireLoc.isLive } : null);
    });
  }

  // Subscribe to Firestore dynamically in parallel to ensure zero-delay reception from either database
  const unsubscribeFirestore = subscribeToAdminLocation((fireLoc) => {
    console.log("Dual-Sync backup: Received position update on Firestore channel:", fireLoc);
    if (fireLoc) {
      onUpdate({ lat: fireLoc.lat, lng: fireLoc.lng, isLive: fireLoc.isLive });
    }
  });

  const channelName = 'public-admin-location-channel';
  
  const channel = supabase
    .channel(channelName)
    .on(
      'postgres_changes',
      {
        event: '*', // Listen to any changes (INSERT, UPDATE, DELETE) on the table
        schema: 'public',
        table: 'admin_location',
        filter: 'id=eq.current'
      },
      (payload) => {
        console.log('Realtime update captured from Supabase payload:', payload);
        if (payload.new && (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE')) {
          const newData = payload.new as { lat: number; lng: number; isLive: boolean };
          onUpdate({
            lat: Number(newData.lat),
            lng: Number(newData.lng),
            isLive: Boolean(newData.isLive)
          });
        } else if (payload.eventType === 'DELETE') {
          onUpdate(null);
        }
      }
    )
    .subscribe((status) => {
      console.log(`Supabase Realtime subscription status is: ${status}`);
    });

  // Return composite unsubscribe cleanup function
  return () => {
    console.log('Cleaning up composite Realtime subscriptions...');
    unsubscribeFirestore();
    supabase.removeChannel(channel);
  };
}

