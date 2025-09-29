import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ServiceCards from './components/ServiceCards';
import InternetPackages from './components/InternetPackages';
import InternetPlans from './components/InternetPlans';
import ComboPackages from './components/ComboPackages';
import AboutSection from './components/AboutSection';
import FloatingButtons from './components/FloatingButtons';
import ProductCategoryPage from './components/ProductCategoryPage';
import ProductDetailPage from './components/ProductDetailPage';

const HomePage = () => (
  <>
    <HeroSlider />
    <ServiceCards />
    <InternetPackages />
    <InternetPlans />
    <ComboPackages />
    <AboutSection />
  </>
);

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:categoryId" element={<ProductCategoryPage />} />
        <Route path="/category/:categoryId/product/:productId" element={<ProductDetailPage />} />
      </Routes>
      <FloatingButtons />
    </div>
  );
}

export default App;