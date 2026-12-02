import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { PlusCircle, Award, Sparkles, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { BackButton } from '../components/BackButton';
import { getCategoryFieldConfig, CategoryFieldConfig } from '../utils/categoryFields';

export const AddListing: React.FC = () => {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [categorySlug, setCategorySlug] = useState('');
  const [fieldConfig, setFieldConfig] = useState<CategoryFieldConfig>({});

  // Form Fields
  const [title, setTitle] = useState('');
  const [titleTa, setTitleTa] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [locationDistrict, setLocationDistrict] = useState(user?.district || 'Erode');
  const [locationTaluk, setLocationTaluk] = useState('Perundurai');
  const [photoUrl, setPhotoUrl] = useState('');

  // Livestock Specific Fields for Passport
  const [breed, setBreed] = useState('Native');
  const [ageYears, setAgeYears] = useState('3');
  const [gender, setGender] = useState('Female');
  const [weightKg, setWeightKg] = useState('350');
  const [milkDailyLiters, setMilkDailyLiters] = useState('0');
  const [vaccinationStatus, setVaccinationStatus] = useState('Up to Date');
  const [healthStatus, setHealthStatus] = useState('Healthy');

  // Custom Category-Specific Fields
  const [customFieldValues, setCustomFieldValues] = useState<Record<string, any>>({});

  // ML Price Estimation Live State
  const [aiEstimate, setAiEstimate] = useState<any>(null);
  const [estimating, setEstimating] = useState(false);

  const [loading, setLoading] = useState(false);

  // Live ML Estimation trigger
  useEffect(() => {
    if (!price || Number(price) <= 0) {
      setAiEstimate(null);
      return;
    }

    const timer = setTimeout(() => {
      setEstimating(true);
      api.post('/price-estimator/predict', {
        categorySlug,
        animalType: categories.find(c => c.id === selectedCategoryId)?.name || categorySlug,
        breed,
        gender,
        ageYears: Number(ageYears) || 3,
        weightKg: Number(weightKg) || 300,
        milkDailyLiters: fieldConfig.hasMilkYield ? Number(milkDailyLiters) : 0,
        askingPrice: Number(price),
        district: locationDistrict,
        healthStatus,
        vaccinationStatus
      }).then((res) => {
        if (res.data && res.data.success) {
          setAiEstimate(res.data);
        }
      }).catch((err) => {
        console.warn("Live ML Estimation error:", err);
      }).finally(() => {
        setEstimating(false);
      });
    }, 450);

    return () => clearTimeout(timer);
  }, [categorySlug, selectedCategoryId, breed, gender, ageYears, weightKg, milkDailyLiters, price, locationDistrict, healthStatus, vaccinationStatus, fieldConfig, categories]);

  useEffect(() => {
    api.get('/categories').then((res) => {
      const cats = res.data.categories || [];
      setCategories(cats);
      if (cats.length > 0) {
        setSelectedCategoryId(cats[0].id);
        setCategorySlug(cats[0].slug);
        setFieldConfig(getCategoryFieldConfig(cats[0].slug));
      }
    });
  }, []);

  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    const cat = categories.find((c) => c.id === catId);
    if (cat) {
      setCategorySlug(cat.slug);
      const config = getCategoryFieldConfig(cat.slug);
      setFieldConfig(config);

      // Reset milk daily liters if not cow/buffalo
      if (!config.hasMilkYield) {
        setMilkDailyLiters('0');
      } else if (milkDailyLiters === '0') {
        setMilkDailyLiters('8');
      }

      // Clear previous custom fields
      setCustomFieldValues({});
    }
  };

  const handleCustomFieldChange = (fieldName: string, value: any) => {
    setCustomFieldValues((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const images = photoUrl.trim() ? [photoUrl.trim()] : [
        fieldConfig.isLivestock 
          ? "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80"
          : "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
      ];

      const payload = {
        title,
        titleTa,
        description,
        price: Number(price),
        categoryId: selectedCategoryId,
        locationDistrict,
        locationTaluk,
        images,
        breed,
        ageYears: Number(ageYears) || 0,
        gender,
        weightKg: Number(weightKg) || 0,
        milkDailyLiters: fieldConfig.hasMilkYield ? Number(milkDailyLiters) : 0,
        vaccinationStatus,
        healthStatus,
        photoUrl: images[0],
        attributes: customFieldValues
      };

      const res = await api.post('/listings/create', payload);
      alert("Listing published successfully!");
      navigate(`/product/${res.data.listing.id}`);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <BackButton fallbackPath="/marketplace" />
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        <div className="space-y-2 border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Category-Specific Customization</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Post New Listing / Animal</h1>
          <p className="text-xs text-slate-500">
            Select category to customize required attributes and details.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Select Category *</label>
            <select
              value={selectedCategoryId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {lang === 'ta' ? cat.nameTa : cat.name} {cat.isLivestock ? '(Digital Passport Animal)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Titles & Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Title (English) *</label>
              <input
                type="text"
                required
                placeholder="e.g. Kangayam Dairy Cow / Fresh Paddy Straw"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Title (Tamil - தமிழ்)</label>
              <input
                type="text"
                placeholder="e.g. காங்கேயம் கரவை பசு"
                value={titleTa}
                onChange={(e) => setTitleTa(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Asking Price (₹) *</label>
              <input
                type="number"
                required
                placeholder="68000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-emerald-700 focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">District *</label>
              <input
                type="text"
                required
                value={locationDistrict}
                onChange={(e) => setLocationDistrict(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Taluk / Village</label>
              <input
                type="text"
                value={locationTaluk}
                onChange={(e) => setLocationTaluk(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Live Random Forest ML Price Insight Card for Seller */}
          {(estimating || aiEstimate) && (
            <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span className="font-extrabold text-xs text-emerald-950">AI-Powered Price Estimator</span>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">
                    Powered by Random Forest
                  </span>
                </div>
                {estimating && (
                  <span className="text-xs font-semibold text-emerald-700 animate-pulse">
                    Estimating market price...
                  </span>
                )}
              </div>

              {aiEstimate && !estimating && (
                <div className="space-y-2 text-xs">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-white p-3 rounded-xl border border-emerald-200/80">
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">Estimated Market Price</span>
                      <span className="font-mono font-bold text-emerald-700 text-sm">₹{aiEstimate.predictedPrice?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">Estimated Range</span>
                      <span className="font-mono font-bold text-slate-800 text-xs">₹{aiEstimate.priceRangeMin?.toLocaleString()} – ₹{aiEstimate.priceRangeMax?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-semibold block uppercase">Evaluation Accuracy</span>
                      <span className="font-mono font-bold text-slate-800 text-xs">R² {aiEstimate.metrics?.r2 || '0.98'}</span>
                    </div>
                  </div>

                  {aiEstimate.sellerInsight && (
                    <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 text-[11px] font-medium leading-relaxed">
                      💡 <strong>Price Insight:</strong> {aiEstimate.sellerInsight}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Dynamic Livestock Section */}
          {fieldConfig.isLivestock && (
            <div className="bg-amber-50/70 p-6 rounded-2xl border border-amber-200 space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Award className="w-5 h-5 text-amber-600" />
                <span>Animal Digital Passport Profile Data</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                {fieldConfig.hasBreed && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Breed *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kangayam / Murrah / Jamnapari"
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                )}

                {fieldConfig.hasAge && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Age (Years / Months) *</label>
                    <input
                      type="number"
                      required
                      placeholder="3"
                      value={ageYears}
                      onChange={(e) => setAgeYears(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                )}

                {fieldConfig.hasWeight && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Weight (Kg) *</label>
                    <input
                      type="number"
                      required
                      placeholder="350"
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                )}

                {/* SHOW MILK PRODUCTION ONLY FOR COW & BUFFALO */}
                {fieldConfig.hasMilkYield && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 text-emerald-800">Daily Milk (Liters/day) *</label>
                    <input
                      type="number"
                      step="0.5"
                      placeholder="8.5"
                      value={milkDailyLiters}
                      onChange={(e) => setMilkDailyLiters(e.target.value)}
                      className="w-full bg-emerald-50 border border-emerald-300 font-bold text-emerald-900 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                )}

                {fieldConfig.hasGender && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </div>
                )}

                {fieldConfig.hasVaccinationStatus && (
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Vaccination Status</label>
                    <select
                      value={vaccinationStatus}
                      onChange={(e) => setVaccinationStatus(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="Up to Date">Up to Date</option>
                      <option value="Partial">Partial</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Dynamic Farm & Agriculture Custom Fields */}
          {!fieldConfig.isLivestock && fieldConfig.customFields && fieldConfig.customFields.length > 0 && (
            <div className="bg-emerald-50/60 p-6 rounded-2xl border border-emerald-200 space-y-4">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span>Category Specific Product Specifications</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                {fieldConfig.customFields.map((field) => (
                  <div key={field.name}>
                    <label className="font-bold text-slate-700 block mb-1">
                      {lang === 'ta' && field.labelTa ? field.labelTa : field.label}
                      {field.required ? ' *' : ''}
                    </label>

                    {field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={customFieldValues[field.name] || ''}
                        onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500 font-medium"
                      >
                        <option value="">Select {field.label}</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : field.type === 'date' ? (
                      <input
                        type="date"
                        required={field.required}
                        value={customFieldValues[field.name] || ''}
                        onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500"
                      />
                    ) : (
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder || ''}
                        value={customFieldValues[field.name] || ''}
                        onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-emerald-500"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Description & File Upload */}
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wider">
                Upload Image from Device
              </label>
              <div className="mt-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl bg-slate-50 transition cursor-pointer relative group">
                {photoUrl ? (
                  <div className="relative w-full max-w-xs text-center space-y-2">
                    <img
                      src={photoUrl}
                      alt="Uploaded preview"
                      className="w-full h-44 object-cover rounded-xl border border-slate-200 shadow-sm mx-auto"
                    />
                    <div className="flex items-center justify-center gap-2">
                      <label className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition">
                        Change Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileChange}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setPhotoUrl('')}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="w-full flex flex-col items-center justify-center cursor-pointer">
                    <div className="p-3 bg-emerald-100 text-emerald-700 rounded-full mb-2 group-hover:scale-110 transition">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">Click to choose image file from device</span>
                    <span className="text-[11px] text-slate-400 mt-0.5">PNG, JPG, JPEG or WEBP supported</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Description *</label>
              <textarea
                required
                rows={4}
                placeholder="Describe product details, condition, terms or special notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl text-sm shadow-md transition"
          >
            {loading ? 'Publishing Listing...' : 'Publish Listing'}
          </button>
        </form>
      </div>
    </div>
  );
};
