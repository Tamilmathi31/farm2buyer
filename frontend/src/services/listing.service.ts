import api from './api';
import { Listing, SmartPriceEstimate, TrustScoreDetails } from '../types';

export interface ListingFilterParams {
  category?: string;
  district?: string;
  search?: string;
  isLivestock?: boolean;
  minPrice?: string | number;
  maxPrice?: string | number;
  status?: string;
  farmerId?: string;
  isFeatured?: boolean;
}

export interface ListingDetailResponse {
  listing: Listing;
  trustScore: TrustScoreDetails | null;
  smartPrice: SmartPriceEstimate | null;
}

export const listingService = {
  async getListings(filters: ListingFilterParams = {}): Promise<{ listings: Listing[] }> {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.district && filters.district !== 'All') params.append('district', filters.district);
    if (filters.search && filters.search.trim()) params.append('search', filters.search.trim());
    if (filters.isLivestock) params.append('isLivestock', 'true');
    if (filters.minPrice) params.append('minPrice', String(filters.minPrice));
    if (filters.maxPrice) params.append('maxPrice', String(filters.maxPrice));
    if (filters.status) params.append('status', filters.status);
    if (filters.farmerId) params.append('farmerId', filters.farmerId);
    if (filters.isFeatured) params.append('isFeatured', 'true');

    const queryString = params.toString();
    const url = queryString ? `/listings?${queryString}` : '/listings';
    const res = await api.get(url);
    return res.data;
  },

  async getListingById(id: string): Promise<ListingDetailResponse> {
    const res = await api.get(`/listings/${id}`);
    return res.data;
  },

  async createListing(listingData: any): Promise<{ listing: Listing; message: string }> {
    const res = await api.post('/listings', listingData);
    return res.data;
  },

  async toggleWishlist(listingId: string): Promise<{ inWishlist: boolean }> {
    const res = await api.post('/user/wishlist/toggle', { listingId });
    return res.data;
  },

  async reportListing(listingId: string, reason: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post('/user/report', { listingId, reason });
    return res.data;
  }
};

export default listingService;
