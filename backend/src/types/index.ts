/**
 * Shared Type Definitions for Farm2Buyer Backend
 */

export type UserRole = 'FARMER' | 'BUYER' | 'ADMIN';

export type ListingStatus = 'AVAILABLE' | 'BOOKING_REQUESTED' | 'RESERVED' | 'SOLD' | 'DRAFT';

export type BookingStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';

export interface UserSummary {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  district: string;
  village: string;
  avatar?: string | null;
  isVerified: boolean;
}

export interface SmartPriceEstimate {
  predictedPrice: number;
  recommendedPrice: number;
  priceRangeMin: number;
  priceRangeMax: number;
  priceRating: 'FAIR' | 'HIGH' | 'LOW' | 'GREAT_DEAL' | 'ABOVE_MARKET';
  buyerStatus: string;
  sellerInsight: string;
  explanation: string;
  model: string;
  modelVersion: string;
}

export interface TrustScoreEvaluation {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  breakdown: {
    govtVerification: number;
    healthRecords: number;
    vaccinationCompliance: number;
    farmerRating: number;
    profileCompleteness: number;
  };
  explanation: string;
}
