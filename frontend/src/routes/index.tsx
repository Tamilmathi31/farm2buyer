import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Pages
import { Home } from '../pages/Home';
import { UserDashboard } from '../pages/UserDashboard';
import { Marketplace } from '../pages/Marketplace';
import { ProductDetail } from '../pages/ProductDetail';
import { DigitalPassport } from '../pages/DigitalPassport';
import { FarmerProfile } from '../pages/FarmerProfile';
import { LoginRegister } from '../pages/LoginRegister';
import { FarmerDashboard } from '../pages/FarmerDashboard';
import { AddListing } from '../pages/AddListing';
import { MyListings } from '../pages/MyListings';
import { BuyerDashboard } from '../pages/BuyerDashboard';
import { Wishlist } from '../pages/Wishlist';
import { Chat } from '../pages/Chat';
import { AdminDashboard } from '../pages/AdminDashboard';
import { HowItWorks } from '../pages/HowItWorks';
import { Pricing } from '../pages/Pricing';
import { About } from '../pages/About';
import { ForFarmers } from '../pages/ForFarmers';
import { ForBuyers } from '../pages/ForBuyers';

export const HomeOrDashboard: React.FC = () => {
  const { user } = useAuth();
  return user ? <UserDashboard /> : <Home />;
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeOrDashboard />} />
      <Route path="/dashboard" element={<UserDashboard />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/passport/:animalId" element={<DigitalPassport />} />
      <Route path="/farmer/:id" element={<FarmerProfile />} />
      <Route path="/login" element={<LoginRegister />} />
      <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
      <Route path="/add-listing" element={<AddListing />} />
      <Route path="/my-listings" element={<MyListings />} />
      <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/messages" element={<Chat />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
      <Route path="/sell" element={<ForFarmers />} />
      <Route path="/buy" element={<ForBuyers />} />
    </Routes>
  );
};

export default AppRoutes;
