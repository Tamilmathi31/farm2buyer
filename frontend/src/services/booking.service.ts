import api from './api';

export const bookingService = {
  /**
   * Buyer sends a visit / purchase booking request to the farmer.
   */
  async requestBooking(listingId: string, note?: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post(`/listings/${listingId}/book-request`, { note });
    return res.data;
  },

  /**
   * Farmer accepts a buyer's booking request, setting listing to RESERVED.
   */
  async acceptBooking(listingId: string, requestId: string, buyerId: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post(`/listings/${listingId}/accept-booking`, { requestId, buyerId });
    return res.data;
  },

  /**
   * Farmer rejects a buyer's booking request.
   */
  async rejectBooking(listingId: string, requestId: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post(`/listings/${listingId}/reject-booking`, { requestId });
    return res.data;
  },

  /**
   * Farmer or Buyer cancels an active reservation, returning listing to AVAILABLE.
   */
  async cancelReservation(listingId: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post(`/listings/${listingId}/cancel-reservation`);
    return res.data;
  },

  /**
   * Farmer confirms the transaction completion, marking listing as SOLD.
   */
  async markSold(listingId: string): Promise<{ success: boolean; message: string }> {
    const res = await api.post(`/listings/${listingId}/mark-sold`);
    return res.data;
  }
};

export default bookingService;
