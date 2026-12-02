import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { DigitalPassportCard } from '../components/DigitalPassportCard';
import { TrustScoreCard } from '../components/TrustScoreCard';
import { SmartPriceBadge } from '../components/SmartPriceBadge';
import { BackButton } from '../components/BackButton';
import { Printer, Share2, Award, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const DigitalPassport: React.FC = () => {
  const { animalId } = useParams<{ animalId: string }>();
  const { t } = useLanguage();
  const { user } = useAuth();
  const [passportData, setPassportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPassport = async () => {
      try {
        const res = await api.get(`/animals/passport/${animalId}`);
        setPassportData(res.data);
      } catch (err) {
        console.error("Passport fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPassport();
  }, [animalId]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-500 font-medium">Loading Digital Passport...</div>;
  }

  if (!passportData || !passportData.animal) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Passport Not Found</h2>
        <BackButton fallbackPath="/marketplace" label={t.backToMarketplace} variant="button" />
      </div>
    );
  }

  const { animal, trustScore, smartPrice } = passportData;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 print:py-0 print:px-0">
      {/* Header Actions */}
      <div className="flex items-center justify-between print:hidden">
        <BackButton fallbackPath="/marketplace" label={t.backToMarketplace} />

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow"
          >
            <Printer className="w-4 h-4" />
            <span>Print Digital Passport</span>
          </button>
        </div>
      </div>

      {/* Main Passport View */}
      <div className="space-y-6">
        <DigitalPassportCard
          animal={{
            animalId: animal.animalId,
            name: animal.name,
            breed: animal.breed,
            ageYears: animal.ageYears,
            gender: animal.gender,
            weightKg: animal.weightKg,
            milkDailyLiters: animal.milkDailyLiters,
            vaccinationStatus: animal.vaccinationStatus,
            healthStatus: animal.healthStatus,
            isVerified: animal.isVerified,
            photoUrl: animal.photoUrl,
            locationDistrict: animal.locationDistrict,
            locationTaluk: animal.locationTaluk,
            farmerName: animal.farmer.name,
            farmerFarmName: animal.farmer.farmerProfile?.farmName,
            healthRecords: animal.healthRecords,
            vaccinations: animal.vaccinations
          }}
          compact={false}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trustScore && (
            <TrustScoreCard
              score={trustScore.score}
              breakdown={trustScore.breakdown}
              explanation={trustScore.explanation}
            />
          )}

          {smartPrice && (
            <SmartPriceBadge
              askingPrice={animal.listings[0]?.price || animal.recommendedPrice}
              recommendedPrice={smartPrice.recommendedPrice}
              priceRangeMin={smartPrice.priceRangeMin}
              priceRangeMax={smartPrice.priceRangeMax}
              priceRating={smartPrice.priceRating}
              explanation={smartPrice.explanation}
              isOwner={Boolean(user && (user.id === animal.farmerId || user.id === animal.farmer?.id))}
            />
          )}
        </div>
      </div>
    </div>
  );
};
