import api from './api';
import { SmartPriceEstimate } from '../types';

export interface PriceEstimateInput {
  categorySlug?: string;
  animalType?: string;
  breed?: string;
  gender?: string;
  ageYears?: number;
  weightKg?: number;
  milkDailyLiters?: number;
  askingPrice?: number;
  district?: string;
  healthStatus?: string;
  vaccinationStatus?: string;
}

export const priceEstimatorService = {
  /**
   * Request real-time price estimation from Random Forest Regressor ML model.
   */
  async predictPrice(input: PriceEstimateInput): Promise<SmartPriceEstimate> {
    const res = await api.post('/price-estimator/predict', input);
    return res.data;
  },

  /**
   * Fetch current ML model evaluation metrics (MAE, RMSE, R2 score).
   */
  async getMetrics(): Promise<{ success: boolean; metrics: any }> {
    const res = await api.get('/price-estimator/metrics');
    return res.data;
  }
};

export default priceEstimatorService;
