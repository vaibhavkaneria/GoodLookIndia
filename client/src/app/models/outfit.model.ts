/**
 * Outfit Model - TypeScript interface matching the backend Outfit schema
 * This ensures type safety when working with outfit data
 */
export interface Outfit {
  _id: string;
  name: string;
  description: string;
  image: string;
  pricePerDay: number;
  isAvailable: boolean;
  size: string;
}

/**
 * Request interface for creating a new outfit (admin only)
 */
export interface CreateOutfitRequest {
  name: string;
  description: string;
  image: string;
  pricePerDay: number;
  size: string;
  isAvailable?: boolean;
}

