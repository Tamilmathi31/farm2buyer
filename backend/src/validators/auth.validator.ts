import { Request, Response, NextFunction } from 'express';

export function validateRegisterInput(body: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!body.name || body.name.trim().length < 2) {
    errors.push('Full name is required (minimum 2 characters).');
  }

  if (!body.email || !body.email.includes('@')) {
    errors.push('A valid email address is required.');
  }

  if (!body.phone || body.phone.trim().length < 10) {
    errors.push('A valid 10-digit phone number is required.');
  }

  if (!body.password || body.password.length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }

  return { isValid: errors.length === 0, errors };
}

export function authValidationMiddleware(req: Request, res: Response, next: NextFunction) {
  const validation = validateRegisterInput(req.body);
  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation.errors
    });
  }
  next();
}
