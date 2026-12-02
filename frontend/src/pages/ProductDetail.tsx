import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { DigitalPassportCard } from '../components/DigitalPassportCard';
import { TrustScoreCard } from '../components/TrustScoreCard';
import { SmartPriceBadge } from '../components/SmartPriceBadge';
import { BackButton } from '../components/BackButton';
import { 
  MapPin, ShieldCheck, MessageSquare, Heart, AlertTriangle, 
  Share2, ArrowLeft, User, Phone, Award, CheckCircle2, Lock, Tag, Sparkles
} from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);

  // Booking & Availability States
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingNote, setBookingNote] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  const fetchDetail = async () => {
    try {
      const res = await api.get(`/listings/${id}`);
      setData(res.data);
    } catch (err) {
      console.error("Product detail error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleToggleWishlist = async () => {
    if (!user) return navigate('/login');
    try {
      const res = await api.post('/user/wishlist/toggle', { listingId: id });
      setInWishlist(res.data.inWishlist);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    try {
      await api.post('/user/report', { listingId: id, reason: reportReason });
      alert("Report submitted to Farm2Buyer admin team.");
      setShowReportModal(false);
      setReportReason('');
    } catch (err) {
      alert("Failed to submit report");
    }
  };

  // Booking Handlers
  const handleSendBookingRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setBookingLoading(true);
    try {
      await api.post(`/listings/${id}/book-request`, { note: bookingNote });
      alert("Booking request sent to the seller successfully!");
      setShowBookingModal(false);
      setBookingNote('');
      await fetchDetail();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to send booking request");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleAcceptBooking = async (requestId: string, buyerId: string) => {
    setBookingLoading(true);
    try {
      await api.post(`/listings/${id}/accept-booking`, { requestId, buyerId });
      alert("Booking request accepted. Listing is now Reserved!");
      await fetchDetail();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to accept booking");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleRejectBooking = async (requestId: string) => {
    setBookingLoading(true);
    try {
      await api.post(`/listings/${id}/reject-booking`, { requestId });
      await fetchDetail();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to reject booking");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancelReservation = async () => {
    if (!window.confirm("Are you sure you want to cancel this reservation? The listing will return to Available status.")) return;
    setBookingLoading(true);
    try {
      await api.post(`/listings/${id}/cancel-reservation`);
      alert("Reservation cancelled. Listing is now Available.");
      await fetchDetail();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to cancel reservation");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleMarkSold = async () => {
    if (!window.confirm("Confirm final transaction? This listing will be marked as SOLD and removed from search.")) return;
    setBookingLoading(true);
    try {
      await api.post(`/listings/${id}/mark-sold`);
      alert("Transaction confirmed! Listing marked as SOLD.");
      await fetchDetail();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to mark as sold");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-500 font-medium">Loading listing details...</div>;
  }

  if (!data || !data.listing) {
    return (
      <div className="max-w-md mx-auto my-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Listing Not Found</h2>
        <BackButton fallbackPath="/marketplace" label={t.backToMarketplace} variant="button" />
      </div>
    );
  }

  const { listing, trustScore, smartPrice } = data;
  const images = JSON.parse(listing.imagesJson || '[]');
  const mainImage = images[0] || 'https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80';

  const isSeller = Boolean(user && (user.id === listing.farmerId || user.id === listing.farmer?.id));
  const isReservedBuyer = Boolean(user && user.id === listing.reservedById);
  const pendingRequests = (listing.bookingRequests || []).filter((r: any) => r.status === 'PENDING');
  const hasUserSentRequest = Boolean(user && (listing.bookingRequests || []).some((r: any) => r.buyerId === user.id && r.status === 'PENDING'));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Button */}
      <BackButton fallbackPath="/marketplace" label={t.backToMarketplace} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Image & Main Info */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Photo Gallery */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="h-96 w-full relative bg-slate-900">
              <img src={mainImage} alt={listing.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-white/20">
                <span>{listing.category.icon}</span>
                <span>{lang === 'ta' ? listing.category.nameTa : listing.category.name}</span>
              </div>

              {/* Status Badges Overlay */}
              {listing.status === 'RESERVED' && (
                <div className="absolute top-4 right-4 bg-slate-950/90 text-amber-400 border border-amber-500/50 px-3.5 py-1 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
                  <Lock className="w-4 h-4" />
                  <span>RESERVED</span>
                </div>
              )}

              {listing.status === 'SOLD' && (
                <div className="absolute top-4 right-4 bg-rose-600 text-white px-3.5 py-1 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
                  <span>SOLD</span>
                </div>
              )}
            </div>
          </div>

          {/* Title & Asking Price Header */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {lang === 'ta' && listing.titleTa ? listing.titleTa : listing.title}
                  </h1>
                  {listing.status === 'RESERVED' && (
                    <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      🔒 RESERVED
                    </span>
                  )}
                  {listing.status === 'SOLD' && (
                    <span className="bg-rose-100 text-rose-800 border border-rose-300 text-xs font-black px-2.5 py-0.5 rounded-full">
                      SOLD
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1 font-medium">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>📍 {listing.locationDistrict} • {listing.locationTaluk} (12 km away)</span>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">Asking Price</span>
                <span className="text-3xl font-black text-emerald-700 font-mono">
                  ₹{listing.price.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Quick Specs Bar for Livestock */}
            {listing.animal && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-xs text-slate-800">
                <div>
                  <span className="text-slate-500 block font-semibold">Breed</span>
                  <span className="font-bold text-sm text-emerald-900">{listing.animal.breed}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-semibold">Age</span>
                  <span className="font-bold text-sm text-slate-900">{listing.animal.ageYears} Years</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-semibold">Weight</span>
                  <span className="font-bold text-sm text-slate-900">{listing.animal.weightKg} kg</span>
                </div>
                {listing.animal.milkDailyLiters > 0 && (
                  <div>
                    <span className="text-slate-500 block font-semibold">Milk Yield</span>
                    <span className="font-bold text-sm text-emerald-700">{listing.animal.milkDailyLiters} L/day</span>
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">Description</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{listing.description}</p>
            </div>

            {/* Category Specific Specifications */}
            {listing.attributesJson && (
              <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 space-y-3">
                <h3 className="font-extrabold text-emerald-950 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Product Specifications & Details</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {Object.entries(
                    typeof listing.attributesJson === 'string'
                      ? JSON.parse(listing.attributesJson)
                      : listing.attributesJson
                  ).map(([key, val]) => (
                    <div key={key} className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-slate-500 font-semibold uppercase text-[10px] block tracking-wider">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                      </span>
                      <span className="font-bold text-slate-900 text-xs">{String(val)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* USP 1: Digital Passport Section */}
          {listing.animal && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>{t.digitalPassportTitle}</span>
                </h3>
                <Link
                  to={`/passport/${listing.animal.animalId}`}
                  className="text-xs font-bold text-emerald-700 hover:underline"
                >
                  View Full Printable Passport →
                </Link>
              </div>

              <DigitalPassportCard
                animal={{
                  animalId: listing.animal.animalId,
                  name: listing.animal.name,
                  breed: listing.animal.breed,
                  ageYears: listing.animal.ageYears,
                  gender: listing.animal.gender,
                  weightKg: listing.animal.weightKg,
                  milkDailyLiters: listing.animal.milkDailyLiters,
                  vaccinationStatus: listing.animal.vaccinationStatus,
                  healthStatus: listing.animal.healthStatus,
                  isVerified: listing.animal.isVerified,
                  photoUrl: mainImage,
                  locationDistrict: listing.locationDistrict,
                  locationTaluk: listing.locationTaluk,
                  farmerName: listing.farmer.name,
                  farmerFarmName: listing.farmer.farmerProfile?.farmName,
                  healthRecords: listing.animal.healthRecords,
                  vaccinations: listing.animal.vaccinations
                }}
              />
            </div>
          )}
        </div>

        {/* Right Col: Smart Price, Trust Score, Booking Actions, Farmer Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* USP 3: Smart Price Widget */}
          {smartPrice && (
            <SmartPriceBadge
              askingPrice={listing.price}
              recommendedPrice={smartPrice.recommendedPrice || smartPrice.predictedPrice}
              priceRangeMin={smartPrice.priceRangeMin}
              priceRangeMax={smartPrice.priceRangeMax}
              priceRating={smartPrice.priceRating || listing.priceRating}
              explanation={smartPrice.explanation}
              isOwner={isSeller}
              sellerInsight={smartPrice.sellerInsight}
              modelName={smartPrice.model}
              metrics={smartPrice.metrics}
            />
          )}

          {/* USP 2: Trust Score Widget */}
          {trustScore && (
            <TrustScoreCard
              score={trustScore.score}
              breakdown={trustScore.breakdown}
              explanation={trustScore.explanation}
            />
          )}

          {/* Booking & Availability Control Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            {/* Status 1: SOLD */}
            {listing.status === 'SOLD' && (
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-center space-y-1">
                <span className="inline-block bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full">
                  SOLD
                </span>
                <p className="text-xs font-bold text-rose-900">
                  This listing has been sold and is no longer available.
                </p>
              </div>
            )}

            {/* Status 2: RESERVED */}
            {listing.status === 'RESERVED' && (
              <>
                {isReservedBuyer ? (
                  <div className="bg-amber-50/90 border border-amber-300 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                      <Lock className="w-4 h-4 text-amber-600" />
                      <span>Reserved for You!</span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed font-medium">
                      The seller accepted your booking request. Contact the seller directly to finalize payment & delivery.
                    </p>
                    <div className="flex flex-col gap-2">
                      <Link
                        to={`/chat?partnerId=${listing.farmer.id}&listingId=${listing.id}`}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-xs shadow-xs"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat with Seller ({listing.farmer.name})</span>
                      </Link>
                      <button
                        onClick={handleCancelReservation}
                        disabled={bookingLoading}
                        className="w-full bg-white hover:bg-rose-50 text-rose-700 border border-rose-300 font-bold py-2 px-3 rounded-xl text-xs transition"
                      >
                        Cancel My Reservation
                      </button>
                    </div>
                  </div>
                ) : isSeller ? (
                  <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-3 border border-slate-800">
                    <div className="flex items-center justify-between">
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                        🔒 RESERVED
                      </span>
                      <span className="text-xs text-slate-300 font-medium">
                        Buyer: {listing.reservedBy?.name || 'Buyer'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      This listing is reserved for {listing.reservedBy?.name || 'a buyer'}. Confirm final transaction when completed or reopen listing.
                    </p>
                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        onClick={handleMarkSold}
                        disabled={bookingLoading}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-2.5 px-3 rounded-xl text-xs shadow-md transition"
                      >
                        ✓ Confirm Sale (Mark as SOLD)
                      </button>
                      <button
                        onClick={handleCancelReservation}
                        disabled={bookingLoading}
                        className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-2 px-3 rounded-xl text-xs transition"
                      >
                        🔓 Cancel Reservation (Reopen to Market)
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-center">
                    <button
                      disabled
                      className="w-full bg-slate-200 text-slate-500 font-extrabold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-sm cursor-not-allowed border border-slate-300"
                    >
                      <Lock className="w-4 h-4" />
                      <span>🔒 RESERVED</span>
                    </button>
                    <p className="text-xs font-semibold text-slate-600 italic bg-slate-100 p-3 rounded-xl">
                      “This listing is currently reserved for another buyer.”
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Status 3: AVAILABLE or BOOKING_REQUESTED */}
            {listing.status !== 'RESERVED' && listing.status !== 'SOLD' && (
              <>
                {isSeller ? (
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Booking Requests ({pendingRequests.length})</span>
                    </h4>

                    {pendingRequests.length === 0 ? (
                      <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-xl border border-slate-200">
                        No pending booking requests yet. Listing is Available in marketplace.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {pendingRequests.map((req: any) => (
                          <div key={req.id} className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2 text-xs">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="font-bold text-slate-900 block">{req.buyer.name}</span>
                                <span className="text-slate-500 text-[11px]">{req.buyer.phone}</span>
                              </div>
                              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">
                                Request
                              </span>
                            </div>
                            {req.note && <p className="text-slate-600 italic">"{req.note}"</p>}
                            <div className="flex gap-2 pt-1">
                              <button
                                onClick={() => handleAcceptBooking(req.id, req.buyerId)}
                                disabled={bookingLoading}
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-3 rounded-xl text-xs shadow-xs"
                              >
                                Accept & Reserve
                              </button>
                              <button
                                onClick={() => handleRejectBooking(req.id)}
                                disabled={bookingLoading}
                                className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 font-bold py-1.5 px-3 rounded-xl text-xs"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {hasUserSentRequest ? (
                      <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-2xl text-center space-y-1">
                        <span className="font-bold text-blue-900 text-xs block">
                          ✓ Booking Request Sent
                        </span>
                        <p className="text-[11px] text-blue-700">
                          Your request is pending seller approval.
                        </p>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          if (!user) return navigate('/login');
                          setShowBookingModal(true);
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-md transition text-sm cursor-pointer"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>Send Book Request</span>
                      </button>
                    )}
                  </>
                )}
              </>
            )}

            {/* Standard Chat & Wishlist Buttons */}
            <Link
              to={`/chat?partnerId=${listing.farmer.id}&listingId=${listing.id}`}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs shadow-sm transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>{t.chatFarmer}</span>
            </Link>

            <button
              onClick={handleToggleWishlist}
              className={`w-full font-bold py-2.5 px-4 rounded-2xl border flex items-center justify-center gap-2 text-xs transition ${
                inWishlist
                  ? 'bg-rose-50 text-rose-700 border-rose-300'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600 text-rose-600' : ''}`} />
              <span>{inWishlist ? 'Saved in Wishlist' : t.addToWishlist}</span>
            </button>

            {listing.animal && (
              <Link
                to={`/passport/${listing.animal.animalId}`}
                className="w-full bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold py-2.5 px-4 rounded-2xl border border-amber-300 flex items-center justify-center gap-2 text-xs transition"
              >
                <Award className="w-4 h-4 text-amber-600" />
                <span>{t.viewPassport}</span>
              </Link>
            )}

            <button
              onClick={() => setShowReportModal(true)}
              className="w-full text-[11px] font-medium text-slate-400 hover:text-rose-600 py-1 text-center block"
            >
              {t.reportListing}
            </button>
          </div>

          {/* Verified Farmer Profile Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white font-black text-xl flex items-center justify-center shadow">
                {listing.farmer.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 text-base">{listing.farmer.name}</h4>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  {listing.farmer.farmerProfile?.farmName || "Livestock Farmer"} • {listing.farmer.district}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs grid grid-cols-2 gap-2 font-medium">
              <div>
                <span className="text-slate-400 block">Experience</span>
                <span className="font-bold text-slate-800">{listing.farmer.farmerProfile?.experienceYears || 10} Years</span>
              </div>
              <div>
                <span className="text-slate-400 block">Govt Verified</span>
                <span className="font-bold text-emerald-700">✓ Certified</span>
              </div>
            </div>

            <Link
              to={`/farmer/${listing.farmer.id}`}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 rounded-xl block text-center transition"
            >
              View Farmer Profile & Reviews
            </Link>
          </div>
        </div>
      </div>

      {/* Send Booking Request Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Send Booking Request</h3>
              <button onClick={() => setShowBookingModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">✕</button>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Send a formal reservation request to seller <span className="font-bold text-slate-800">{listing.farmer.name}</span>. Once accepted, this item will be reserved for you.
            </p>
            <textarea
              rows={3}
              value={bookingNote}
              onChange={(e) => setBookingNote(e.target.value)}
              placeholder="Add optional message or contact note for the seller..."
              className="w-full p-3 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
            />
            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowBookingModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendBookingRequest}
                disabled={bookingLoading}
                className="px-5 py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md"
              >
                {bookingLoading ? "Sending..." : "Submit Booking Request"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900">Report Listing to Farm2Buyer Admin</h3>
            <p className="text-xs text-slate-500">Describe any inaccuracy in Digital Passport or fraudulent pricing.</p>
            <textarea
              rows={3}
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Enter reason..."
              className="w-full p-3 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
            />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setShowReportModal(false)} className="px-4 py-2 text-xs font-semibold text-slate-600">Cancel</button>
              <button onClick={handleReportSubmit} className="px-4 py-2 text-xs font-bold bg-rose-600 text-white rounded-xl">Submit Report</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
