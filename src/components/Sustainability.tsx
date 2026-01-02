import React from 'react';

interface Metric {
  number: string;
  label: string;
  color: string;
}

const Sustainability: React.FC = () => {
  const metrics: Metric[] = [
    {
      number: '7000+',
      label: 'Curated green elements integrated into living and outdoor spaces',
      color: 'text-verde-500'
    },
    {
      number: '57.2K',
      label: 'Sustainable design solutions delivered worldwide',
      color: 'text-verde-500'
    },
    {
      number: '8.7K+',
      label: 'Projects contributing to a healthier environment',
      color: 'text-verde-500'
    }
  ];

  return (
    <section className="section-padding bg-soft-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/s1.jpg"
                alt="Green Innovation"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-verde-900/80 via-verde-700/40 to-transparent"></div>
              
              {/* Overlay Content */}
              <div className="absolute top-8 left-8">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg">
                  <h3 className="font-display font-bold text-xl mb-2 text-soft-white">Green Innovation</h3>
                  <p className="text-sm text-white/90 max-w-48 leading-relaxed">
                    What is it Building Tomorrow's Balance For Planet Earth
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-charcoal-900 mb-6 leading-tight">
                Pioneering green tech for{' '}
                <span className="text-verde-600">eco-conscious living</span>
              </h2>
              
              <div className="space-y-4 mb-8">
                <p className="text-charcoal-600 leading-relaxed">
                  We believe sustainability is not a feature{' '}
                  <span className="font-semibold text-charcoal-900">it's a responsibility.</span>
                </p>
                <p className="text-charcoal-600 leading-relaxed">
                  Through thoughtful design & curated solutions,{' '}
                  <span className="font-semibold text-charcoal-900">Verdi</span> bridges nature and modern living with purpose and clarity.
                </p>
              </div>

              <h3 className="font-display font-bold text-2xl md:text-3xl text-charcoal-900 mb-4">
                Nature for a sustainable future
              </h3>
              
              <p className="text-charcoal-600 leading-relaxed mb-8">
                With features like group discussions, business matchmaking, and expert-led forums, you'll have access to a community dedicated to sustainable innovation.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className={`font-display font-bold text-3xl md:text-4xl ${metric.color} mb-2`}>
                    {metric.number}
                  </div>
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;