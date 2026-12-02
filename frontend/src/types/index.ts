/**
 * Farm2Buyer Unified TypeScript Interfaces
 * Shared types for state, components, and API communication.
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'FARMER' | 'BUYER' | 'ADMIN';
  district: string;
  village: string;
  avatar?: string;
  bio?: string;
  isVerified?: boolean;
  farmerProfile?: FarmerProfile;
  createdAt?: string;
}

export interface FarmerProfile {
  id: string;
  userId?: string;
  farmName: string;
  experienceYears: number;
  totalLandAcres: number;
  isGovtVerified: boolean;
  verifiedBadge?: boolean;
  rating: number;
  totalReviews: number;
  bio?: string;
}

export interface Category {
  id: string;
  name: string;
  nameTa: string;
  slug: string;
  icon?: string;
  isLivestock: boolean;
}

export interface AnimalHealthRecord {
  id: string;
  date: string;
  title: string;
  doctorName: string;
  clinic: string;
  notes: string;
  dewormingDate?: string;
}

export interface VaccinationRecord {
  id: string;
  date: string;
  vaccineName: string;
  doctorName: string;
  nextDueDate: string;
  status: string;
}

export interface AnimalPassport {
  id: string;
  animalId: string;
  farmerId: string;
  name: string;
  breed: string;
  gender: 'Male' | 'Female';
  ageYears: number;
  weightKg: number;
  milkDailyLiters: number;
  vaccinationStatus: string;
  healthStatus: string;
  photoUrl?: string;
  description?: string;
  locationDistrict: string;
  locationTaluk: string;
  trustScore: number;
  trustScoreReason?: string;
  recommendedPrice: number;
  priceRangeMin: number;
  priceRangeMax: number;
  healthRecords: AnimalHealthRecord[];
  vaccinations: VaccinationRecord[];
}

export interface Listing {
  id: string;
  title: string;
  titleTa?: string;
  description: string;
  price: number;
  status: 'AVAILABLE' | 'BOOKING_REQUESTED' | 'RESERVED' | 'SOLD';
  locationDistrict: string;
  locationTaluk?: string;
  images: string[];
  views: number;
  isFeatured?: boolean;
  category: Category;
  farmer: User;
  animal?: AnimalPassport;
  reservedBy?: { id: string; name: string; phone: string };
  bookingRequests?: BookingRequest[];
  createdAt: string;
  updatedAt: string;
}

export interface BookingRequest {
  id: string;
  listingId: string;
  buyerId: string;
  note?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  createdAt: string;
  buyer: {
    id: string;
    name: string;
    phone: string;
    avatar?: string;
  };
}

export interface TrustScoreDetails {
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
  metrics?: {
    mae?: number;
    rmse?: number;
    r2?: number;
  };
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  listingId?: string;
  text: string;
  createdAt: string;
  sender?: { id: string; name: string; avatar?: string };
  receiver?: { id: string; name: string; avatar?: string };
}
