import React, { useState } from 'react';
import { Play } from 'lucide-react';

const BrandStory: React.FC = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);

  const features: string[] = [
    'Premium materials built to last',
    'Finishes inspired by natural landscapes',
    'Curated selection for homes and boutique projects',
    'Designs focused on harmony, balance & simplicity'
  ];

  return (
    <section 
      className="section-padding bg-charcoal-900 text-soft-white relative"
      style={{
        backgroundImage: 'url(/pattern2.png)',
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundPosition: 'center'
      }}
    >
      {/* Optional overlay to adjust pattern opacity */}
      <div className="absolute inset-0 bg-charcoal-900/80"></div>
      
      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Video Section */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {!isVideoPlaying ? (
                <>
                  <video
                    className="w-full h-[450px] lg:h-[540px] object-cover"
                    poster="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  >
                    <source src="/v1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute inset-0 bg-charcoal-900/40 flex items-center justify-center">
                    <button
                      onClick={() => setIsVideoPlaying(true)}
                      className="w-20 h-20 bg-soft-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-soft-white/30 transition-all duration-300 transform hover:scale-110"
                    >
                      <Play size={32} className="text-soft-white ml-1" />
                    </button>
                  </div>
                </>
              ) : (
                <video
                  className="w-full h-[450px] lg:h-[540px] object-cover"
                  controls
                  autoPlay
                  muted
                  loop
                >
                  <source src="/v1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div className="space-y-12">
              {/* Section 1 */}
              <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                Crafted through meaningful collaborations, each piece reflects our belief in timeless,{' '}
                <span className="font-semibold text-soft-white">thoughtful design.</span>{' '}
                <span className="font-semibold text-soft-white">Designed to last.</span> Designed to belong.
              </p>
              
              {/* Section 2 */}
              <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                Crafted for those who value quality,{' '}
                <span className="font-semibold text-soft-white">longevity & design.</span>{' '}
                Our pieces combine premium materials with clean modern forms—built to withstand the climate & elevate any space.
              </p>

              {/* Section 3 */}
              <div className="space-y-4">
                <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                  <span className="font-semibold text-soft-white">Premium materials built to last</span>
                </p>
                <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                  Finishes inspired by natural landscapes
                </p>
                <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                  Curated selection for homes and boutique projects
                </p>
                <p className="text-lg md:text-xl lg:text-2xl text-warm-beige-100 leading-relaxed">
                  Designs focused on harmony,{' '}
                  <span className="font-semibold text-soft-white">balance & simplicity</span>
                </p>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;