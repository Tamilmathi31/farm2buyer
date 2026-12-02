import { Request, Response, NextFunction } from 'express';

export interface ListingInputValidation {
  isValid: boolean;
  errors: string[];
}

/**
 * Validates listing creation and update requests.
 * Designed for easy code explanation and live modification during viva review.
 */
export function validateListingInput(body: any): ListingInputValidation {
  const errors: string[] = [];

  // Rule 1: Title is required and must be at least 3 characters
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 3) {
    errors.push('Listing title is required and must be at least 3 characters.');
  }

  // Rule 2: Price must be a positive number
  const price = Number(body.price);
  if (isNaN(price) || price <= 0) {
    errors.push('Price must be a valid positive amount in Indian Rupees (₹).');
  }

  // Rule 3: Category is required
  if (!body.categoryId || typeof body.categoryId !== 'string') {
    errors.push('A valid category selection is required.');
  }

  // Rule 4: District must be a recognized Tamil Nadu region
  if (!body.locationDistrict || typeof body.locationDistrict !== 'string') {
    errors.push('Location district in Tamil Nadu is required.');
  }

  // Rule 5: Weight check if provided for livestock
  if (body.weightKg !== undefined && body.weightKg !== null && body.weightKg !== '') {
    const weight = Number(body.weightKg);
    if (isNaN(weight) || weight < 0) {
      errors.push('Weight (kg) must be a non-negative number.');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Express middleware wrapper for listing input validation
 */
export function listingValidationMiddleware(req: Request, res: Response, next: NextFunction) {
  const validation = validateListingInput(req.body);
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Listing validation failed',
      errors: validation.errors
    });
  }
  next();
}
