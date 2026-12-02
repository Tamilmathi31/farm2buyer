export interface TrustScoreInput {
  isFarmerGovtVerified: boolean;
  healthRecordsCount: number;
  vaccinationStatus: string; // "Up to Date" | "Partial" | "Pending"
  farmerRating: number; // 0-5
  hasPhoto: boolean;
  hasMilkYield: boolean;
  hasWeight: boolean;
}

export interface TrustScoreResult {
  score: number;
  breakdown: {
    farmerVerification: number; // Max 25
    healthRecords: number;     // Max 25
    vaccinations: number;      // Max 20
    sellerRating: number;      // Max 15
    profileCompleteness: number; // Max 15
  };
  explanation: string;
}

export function calculateTrustScore(input: TrustScoreInput): TrustScoreResult {
  let farmerVerification = input.isFarmerGovtVerified ? 25 : 10;
  
  let healthRecords = Math.min(25, input.healthRecordsCount * 8.5);
  
  let vaccinations = 5;
  if (input.vaccinationStatus === "Up to Date") vaccinations = 20;
  else if (input.vaccinationStatus === "Partial") vaccinations = 12;

  let sellerRating = Math.round((input.farmerRating / 5) * 15);

  let profileCompleteness = 5;
  if (input.hasPhoto) profileCompleteness += 4;
  if (input.hasMilkYield) profileCompleteness += 3;
  if (input.hasWeight) profileCompleteness += 3;

  const totalScore = Math.min(100, Math.round(
    farmerVerification + healthRecords + vaccinations + sellerRating + profileCompleteness
  ));

  let explanation = "High trust score based on government verified farmer, complete vaccination history, and verified health checkups.";
  if (totalScore < 70) {
    explanation = "Moderate trust score. Adding recent vaccination logs or health checkup records will boost score.";
  }

  return {
    score: totalScore,
    breakdown: {
      farmerVerification,
      healthRecords: Math.round(healthRecords),
      vaccinations,
      sellerRating,
      profileCompleteness
    },
    explanation
  };
}
