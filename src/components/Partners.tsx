import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Partner {
  name: string;
  logo: string;
}

const Partners: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const partners: Partner[] = [
    { name: 'Partner 1', logo: '/t1.png' },
    { name: 'Partner 2', logo: '/t2.png' },
    { name: 'Partner 3', logo: '/t3.png' },
    { name: 'Partner 4', logo: '/t4.png' },
    { name: 'Partner 5', logo: '/t5.png' },
    { name: 'Partner 6', logo: '/t6.png' },
    { name: 'Partner 7', logo: '/t7.png' },
    { name: 'Partner 8', logo: '/t8.png' }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % partners.length
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? partners.length - 1 : prevIndex - 1
    );
  };

  const visiblePartners: Partner[] = [];
  for (let i = 0; i < 6; i++) {
    visiblePartners.push(partners[(currentIndex + i) % partners.length]);
  }

  return (
    <section className="py-1" style={{ backgroundColor: '#e1ded9' }}>
      <div className="container-max">
        

        {/* Partners Carousel Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 hover:scale-110 transition-all duration-300"
          >
            <ChevronLeft size={32} className="text-charcoal-600 hover:text-charcoal-900" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 hover:scale-110 transition-all duration-300"
          >
            <ChevronRight size={32} className="text-charcoal-600 hover:text-charcoal-900" />
          </button>

          {/* Partners Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 items-center px-16">
            {visiblePartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer"
              >
                <div className="text-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-150 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Partners;