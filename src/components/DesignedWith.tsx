import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Collaboration {
  id: number;
  title: string;
  description: string;
  image: string;
  badgeColor: string;
}

const DesignedWith: React.FC = () => {
  const collaborations: Collaboration[] = [
    {
      id: 1,
      title: 'Global Designers',
      description: 'International designers contributing contemporary perspectives and refined aesthetics',
      image: '/d1.png',
      badgeColor: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Saudi Designers',
      description: 'Local designers translating culture, material, and place into modern forms',
      image: '/d2.jpg',
      badgeColor: 'bg-warm-beige-600'
    },
    {
      id: 3,
      title: 'Cultural Collaborations',
      description: 'Projects developed with cultural institutions preserving craft and heritage',
      image: '/d3.png',
      badgeColor: 'bg-charcoal-700'
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: '#e1ded9' }}>
      <div className="container-max">
        <div className="text-left mb-16">
          <h2 className="font-display font-bold text-5xl md:text-6xl text-charcoal-900 mb-4 leading-tight">
            Designed With
          </h2>
          <p className="text-xl md:text-2xl text-charcoal-600 max-w-4xl leading-relaxed font-light">
            Collaborations shaped with designers who share<br />
            our <span className="font-medium text-charcoal-900">vision of timeless design.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collaborations.map((collab) => (
            <div
              key={collab.id}
              className="bg-soft-white rounded-2xl overflow-hidden shadow-lg card-hover group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={collab.image}
                  alt={collab.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                
              </div>
              
              <div className="p-6">
                <h3 className="font-display font-semibold text-xl text-charcoal-900 mb-3 group-hover:text-verde-600 transition-colors duration-200">
                  {collab.title}
                </h3>
                <p className="text-charcoal-600 leading-relaxed mb-6">
                  {collab.description}
                </p>
                <button className="flex items-center text-verde-600 font-medium hover:text-verde-700 transition-colors duration-200 group">
                  View Collaborations
                  <ArrowUpRight size={16} className="ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignedWith;