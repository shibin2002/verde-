import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  
  const slides: Slide[] = [
    {
      id: 1,
      title: "Where Outdoor Living Meets Modern Elegance",
      subtitle: "Premium planters, lifelike greenery & refined outdoor essentials designed for timeless spaces.",
      image: "/1.jpg"
    },
    {
      id: 2,
      title: "Sustainable Design for Modern Living",
      subtitle: "Thoughtfully curated pieces that bring nature into your space with purpose and clarity.",
      image: "/2.jpg"
    },
    {
      id: 3,
      title: "Crafted for Timeless Spaces",
      subtitle: "Premium materials and clean modern forms built to withstand climate and elevate any environment.",
      image: "/3.jpg"
    },
    {
      id: 4,
      title: "Natural Beauty Redefined",
      subtitle: "Discover our collection of premium outdoor furniture and accessories that blend seamlessly with nature.",
      image: "/4.jpg"
    },
    {
      id: 5,
      title: "Elevate Your Outdoor Experience",
      subtitle: "Transform any space into a sanctuary with our carefully selected range of modern outdoor essentials.",
      image: "/5.jpg"
    },
    {
      id: 6,
      title: "Designed for Every Season",
      subtitle: "Weather-resistant materials and timeless designs that maintain their beauty year-round.",
      image: "/6.jpg"
    },
    {
      id: 7,
      title: "Create Your Perfect Retreat",
      subtitle: "From intimate balconies to expansive gardens, find everything you need for your ideal outdoor space.",
      image: "/7.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (): void => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden w-full">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover min-w-full"
            style={{ minWidth: '100vw', width: '100vw' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/60 via-charcoal-900/40 to-transparent"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container-max px-4 md:px-8 text-center md:text-left">
        <div className="max-w-4xl mx-auto md:mx-0">
          <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-soft-white mb-6 leading-tight animate-slide-up">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg md:text-xl text-warm-beige-100 mb-8 max-w-2xl leading-relaxed animate-slide-up">
            {slides[currentSlide].subtitle}
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-slide-up">
            <a 
              href="#collections"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg border-2 border-soft-white text-soft-white bg-soft-white/10 hover:bg-soft-white hover:text-charcoal-900 backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Categories
            </a>
            <a 
              href="#shop"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg bg-verde-600 text-white hover:bg-verde-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m0 0h8m-8 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              Shop Now
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-soft-white/20 backdrop-blur-sm text-soft-white hover:bg-soft-white/30 transition-all duration-200"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-soft-white/20 backdrop-blur-sm text-soft-white hover:bg-soft-white/30 transition-all duration-200"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-soft-white scale-125' 
                : 'bg-soft-white/50 hover:bg-soft-white/75'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-float">
        <div className="flex flex-col items-center text-soft-white/80">
          <span className="text-sm mb-2 rotate-90 origin-center">Scroll</span>
          <div className="w-px h-12 bg-soft-white/50"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;