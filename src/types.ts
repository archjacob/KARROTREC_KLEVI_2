/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  uploadedAt: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorVehicle?: string;
  rating: number; // 1 to 5
  comment: string;
  imageUrl?: string;
  isApproved: boolean;
  createdAt: string;
}
