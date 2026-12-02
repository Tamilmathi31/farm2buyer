import React from 'react';
import { ShieldCheck, Award, Calendar, Weight, Activity, Stethoscope, MapPin, User, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface AnimalPassportProps {
  animalId: string;
  name: string;
  breed: string;
  ageYears: number;
  ageMonths?: number;
  gender: string;
  weightKg: number;
  milkDailyLiters?: number;
  vaccinationStatus: string;
  healthStatus: string;
  isVerified: boolean;
  photoUrl: string;
  locationDistrict: string;
  locationTaluk: string;
  farmerName: string;
  farmerFarmName?: string;
  isFarmerVerified?: boolean;
  healthRecords?: Array<{
    id: string;
    recordDate: string;
    condition: string;
    veterinarian: string;
    treatment: string;
    notes?: string;
  }>;
  vaccinations?: Array<{
    id: string;
    vaccineName: string;
    dateAdministered: string;
    nextDueDate?: string;
    administeredBy: string;
  }>;
}

export const DigitalPassportCard: React.FC<{ animal: AnimalPassportProps; compact?: boolean }> = ({ animal, compact = false }) => {
  const { lang } = useLanguage();

  return (
    <div className="bg-white rounded-2xl border-2 border-emerald-600/30 overflow-hidden shadow-lg relative">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 font-black flex items-center justify-center text-lg shadow">
            UL
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold block">
              {lang === 'ta' ? 'தமிழ்நாடு கால்நடை பாஸ்போர்ட்' : 'TN Animal Digital Passport'}
            </span>
            <h3 className="font-mono text-lg font-bold text-amber-300 tracking-wider">
              ID: {animal.animalId}
            </h3>
          </div>
        </div>
        <div className="bg-emerald-700/80 backdrop-blur border border-emerald-500/50 px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold text-emerald-100">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>{animal.isVerified ? (lang === 'ta' ? 'சரிபார்க்கப்பட்டது' : 'VERIFIED ANIMAL') : 'PENDING'}</span>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="p-6 space-y-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Photo */}
          <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden shadow-inner border border-slate-200 shrink-0 relative bg-slate-50 flex items-center justify-center">
            <img src={animal.photoUrl} alt={animal.name} className="w-full h-full object-contain p-1" />
            <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur text-white px-2 py-0.5 rounded text-[10px] font-semibold">
              {animal.gender}
            </div>
          </div>

          {/* Key Specs */}
          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{animal.name}</h2>
              <p className="text-sm font-medium text-emerald-700">{animal.breed}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">{lang === 'ta' ? 'வயது' : 'Age'}</span>
                <span className="font-bold text-slate-800 text-sm">{animal.ageYears} yrs {animal.ageMonths ? `${animal.ageMonths}m` : ''}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">{lang === 'ta' ? 'எடை' : 'Weight'}</span>
                <span className="font-bold text-slate-800 text-sm">{animal.weightKg} kg</span>
              </div>
              {animal.milkDailyLiters !== undefined && animal.milkDailyLiters > 0 && (
                <div>
                  <span className="text-slate-400 block font-medium">{lang === 'ta' ? 'பால்/நாள்' : 'Milk Output'}</span>
                  <span className="font-bold text-emerald-600 text-sm">{animal.milkDailyLiters} L/day</span>
                </div>
              )}
              <div>
                <span className="text-slate-400 block font-medium">{lang === 'ta' ? 'இடம்' : 'Location'}</span>
                <span className="font-bold text-slate-800 text-sm">{animal.locationDistrict}</span>
              </div>
            </div>

            {/* Owner Details */}
            <div className="flex items-center gap-3 text-xs bg-emerald-50 text-emerald-900 p-3 rounded-xl border border-emerald-200">
              <User className="w-4 h-4 text-emerald-700 shrink-0" />
              <div>
                <span className="font-bold">{animal.farmerName}</span>
                {animal.farmerFarmName && <span className="text-emerald-700"> • {animal.farmerFarmName}</span>}
                <span className="ml-2 bg-emerald-600 text-white text-[10px] px-1.5 py-0.5 rounded font-semibold">
                  {lang === 'ta' ? 'அரசு சான்றளிக்கப்பட்ட விவசாயி' : 'Verified Owner'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {!compact && (
          <>
            {/* Vaccination Log */}
            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-3">
                <Stethoscope className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'ta' ? 'தடுப்பூசி சான்றிதழ்கள்' : 'Vaccination & Medical Log'}</span>
              </h4>
              
              <div className="space-y-2">
                {animal.vaccinations && animal.vaccinations.length > 0 ? (
                  animal.vaccinations.map((vac) => (
                    <div key={vac.id} className="bg-slate-50 p-2.5 rounded-lg text-xs flex justify-between items-center border border-slate-200">
                      <div>
                        <span className="font-bold text-slate-800">{vac.vaccineName}</span>
                        <span className="text-slate-500 block text-[11px]">{vac.administeredBy}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-emerald-700 font-semibold bg-emerald-100 px-2 py-0.5 rounded">
                          {new Date(vac.dateAdministered).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 italic">Up to date vaccination recorded at TANUVAS district center.</p>
                )}
              </div>
            </div>

            {/* Health Log */}
            {animal.healthRecords && animal.healthRecords.length > 0 && (
              <div className="border-t border-slate-100 pt-4">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-3">
                  <Activity className="w-4 h-4 text-emerald-600" />
                  <span>{lang === 'ta' ? 'மருத்துவ பரிசோதனை வரலாறு' : 'Veterinary Health History'}</span>
                </h4>
                <div className="space-y-2">
                  {animal.healthRecords.map((hr) => (
                    <div key={hr.id} className="bg-amber-50/60 p-3 rounded-xl border border-amber-200 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>{hr.condition}</span>
                        <span className="text-amber-800 font-mono">{new Date(hr.recordDate).toLocaleDateString()}</span>
                      </div>
                      <p className="text-slate-600">{hr.treatment}</p>
                      <p className="text-emerald-800 font-medium text-[11px]">Vet: {hr.veterinarian}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
