/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GalleryItem, Review } from './types';

export const SERVICES_LIST = [
  {
    id: 'broken-down',
    title: 'Tërheqje automjetesh të prishura',
    description: 'Kur makina nuk ndizet ose ka defekt mekanik, karrotreci e transporton atë në servis ose në destinacionin që zgjedh klienti.',
    iconName: 'Wrench',
    badge: 'Më e kërkuara',
  },
  {
    id: 'accident-transport',
    title: 'Transport pas aksidenteve',
    description: 'Në rast aksidenti, karrotreci tërheq automjetin e dëmtuar nga vendngjarja dhe e dërgon në servis, magazinë apo pikë siguracioni me kujdes maksimal.',
    iconName: 'ShieldAlert',
    badge: 'Urgjencë 24/7',
  },
  {
    id: 'roadside-assistance',
    title: 'Ndihmë në rrugë (Roadside Assistance)',
    description: 'Zgjidhje të shpejta në vend për qetësinë tuaj gjatë rrugëtimit:',
    subServices: [
      'Ndërrim gome të shpuar në kohë rekord',
      'Ndezje baterie (boost/kabllo urgjente)',
      'Furnizim me karburant emergjent në vendndodhje',
      'Riparime të vogla mekanike ose elektrike në vend'
    ],
    iconName: 'Zap',
    badge: 'Super i shpejtë',
  },
  {
    id: 'luxury-cars',
    title: 'Transport i automjeteve të reja ose luksoze',
    description: 'Karrotreci përdoret edhe për transport të sigurt të makinave të reja, sportive, klasike ose luksoze pa asnjë gërvishtje, me platformë të mbrojtur.',
    iconName: 'Sparkles',
    badge: 'Premium',
  },
  {
    id: 'other-vehicles',
    title: 'Transport i motorëve dhe mjeteve të tjera',
    description: 'Përveç makinave standarde, ne transportojmë me siguri të plotë:',
    subServices: [
      'Motorë dhe skuterë të çdo lloji',
      'ATV / Quad',
      'Jet ski dhe Varka të vogla',
      'Furgonë dhe mjete të lehta tregtare'
    ],
    iconName: 'Truck',
  },
  {
    id: 'heavy-recovery',
    title: 'Tërheqje nga vende të vështira',
    description: 'Nëse automjeti juaj ka dalë nga rruga, është bllokuar në baltë, dëborë apo terren të vështirë, karrotreci përdor vinç ose pajisje speciale për ta nxjerrë pa dëmtime shtesë.',
    iconName: 'Compass',
    badge: 'Pajisje Speciale',
  },
  {
    id: 'long-distance',
    title: 'Transport ndërqytetas dhe ndërkombëtar',
    description: 'Ofrojmë lëvizjen e automjeteve nga një qytet në tjetrin ose edhe jashtë shtetit (Greqi, Kosovë, Mal i Zi, etj.), me dokumentacion doganor dhe siguri të plotë.',
    iconName: 'Globe',
  },
  {
    id: 'service-24x7',
    title: 'Shërbim i garantuar 24/7',
    description: 'Ska rëndësi nëse është mesnatë apo fundjavë, ne jemi gjithmonë të gatshëm me ekipin tonë për t\'ju ofruar zgjidhje të menjëhershme.',
    iconName: 'Clock',
    badge: 'Non-Stop',
  },
  {
    id: 'secure-parking',
    title: 'Magazinim dhe parkim i sigurt',
    description: 'Ofrojmë ruajtje të automjeteve në ambiente të sigurta dhe të mbrojtura 24 orë nën vëzhgim kamerash, derisa klienti të vendosë për riparimin ose tërheqjen.',
    iconName: 'Lock',
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    imageUrl: 'https://images.unsplash.com/photo-1598254457788-bbf70be5f0e3?auto=format&fit=crop&q=80&w=800',
    title: 'Tërheqje me platformë hidraulike',
    description: 'Transport i sigurt i një SUV-i të bllokuar në autostradën Tiranë-Durrës.',
    uploadedAt: '2026-05-10T14:30:00Z'
  },
  {
    id: 'gal-2',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    title: 'Transport i Autoveturës Luksoze Porsche',
    description: 'Dërgim i mbrojtur në destinacion me platformën tonë të nivelit të lartë.',
    uploadedAt: '2026-05-15T09:15:00Z'
  },
  {
    id: 'gal-3',
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=800',
    title: 'Ndihmë e shpejtë e ndërrimit të gomës',
    description: 'Ndërrim gome dhe asistencë e shpejtë për një klient në rrugën e Kombit.',
    uploadedAt: '2026-05-20T17:45:00Z'
  },
  {
    id: 'gal-4',
    imageUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800',
    title: 'Tërheqje pas përplasjes në rrethrrotullim',
    description: 'Ekstraktimi i dëmtuar me kujdes të veçantë për të mos dëmtuar transmisionin.',
    uploadedAt: '2026-05-28T12:00:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    authorName: 'Arben Shkreli',
    authorVehicle: 'Audi A6 Quattro',
    rating: 5,
    comment: 'Karrotreci më i shpejtë që kam thirrur! Erdhi për 15 minuta në mes të natës pranë Elbasanit. Shumë profesionist dhe me çmim shumë të arsyeshëm.',
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400',
    isApproved: true,
    createdAt: '2026-06-01T22:10:00Z'
  },
  {
    id: 'rev-2',
    authorName: 'Eleni Gjata',
    authorVehicle: 'Mercedes-Benz CLA',
    rating: 5,
    comment: 'Kam transportuar makinën time të re nga porti i Durrësit në Tiranë. Platforma ishte super e pastër dhe e sigurt. Rekomandoj Karrotrec Klevi me besim të plotë!',
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=400',
    isApproved: true,
    createdAt: '2026-06-03T10:45:00Z'
  },
  {
    id: 'rev-3',
    authorName: 'Fatmir Hoxha',
    authorVehicle: 'BMW X5',
    rating: 5,
    comment: 'U bllokova në dëborë në zonën e Dardhës. Klevi erdhi me pajisjet e duhura dhe më nxori pa asnjë gërvishtje në makinë. Faleminderit pafund!',
    isApproved: true,
    createdAt: '2026-06-04T15:30:00Z'
  },
  {
    id: 'rev-4',
    authorName: 'Suela Dervishi',
    authorVehicle: 'Toyota Yaris',
    rating: 4,
    comment: 'Më ngeli makina për bateri. Erdhi djali shumë shpejt me pajisje mbushjeje dhe e ndezi. Shpëtim në kohë rekord!',
    isApproved: false, // Pending approval
    createdAt: '2026-06-06T08:20:00Z'
  }
];


