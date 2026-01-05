import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedCategories from './components/FeaturedCategories';
import CuratedSpaces from './components/CuratedSpaces';
import DesignedWith from './components/DesignedWith';
import BrandStory from './components/BrandStory';
import Sustainability from './components/Sustainability';
import Partners from './components/Partners';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-soft-white w-full overflow-x-hidden">
      <Header />
      <main className="w-full">
        <HeroSection />
        <FeaturedCategories />
        <CuratedSpaces />
        <DesignedWith />
        <BrandStory />
        <Sustainability />
        <Partners />
      </main>
      <Footer />
    </div>
  );
};

export default App;