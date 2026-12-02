import { PrismaClient } from '@prisma/client';

/**
 * Singleton PrismaClient instance across the Farm2Buyer backend.
 * Reusing a single instance avoids connection pool exhaustion during live demos and testing.
 */
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma = global.__prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.__prisma = prisma;
}

export default prisma;
