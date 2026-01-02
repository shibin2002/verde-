import React, { useState } from 'react';

interface Space {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

const CuratedSpaces: React.FC = () => {
  const [activeSpace, setActiveSpace] = useState<number>(0);

  const spaces: Space[] = [
    {
      id: 1,
      title: "Architectural Accents",
      subtitle: "Statement pieces that anchor modern spaces with character",
      image: "/c1.jpg"
    },
    {
      id: 2,
      title: "Outdoor Retreats",
      subtitle: "Serene outdoor environments for relaxation",
      image: "/c2.jpg"
    },
    {
      id: 3,
      title: "Living Corners",
      subtitle: "Intimate spaces that bring nature indoors",
      image: "/c3.jpg"
    }
  ];

  return (
    <section className="py-16" style={{ backgroundColor: '#ecede8' }}>
      <div className="container-max">
        <div className="text-left mb-16">
          <h2 className="font-display font-bold text-5xl md:text-6xl text-charcoal-900 mb-4 leading-tight">
            Curated Spaces
          </h2>
          <p className="text-xl md:text-2xl text-charcoal-600 max-w-4xl leading-relaxed font-light">
            Thoughtfully composed environments that show how<br />
            our pieces <span className="font-medium text-charcoal-900">live within real spaces</span>
          </p>
        </div>
      </div>

      <div className="flex mb-12">
          {spaces.map((space, index) => (
            <div
              key={space.id}
              onClick={() => setActiveSpace(index)}
              className={`relative group cursor-pointer overflow-hidden shadow-lg transition-all duration-500 ${
                index === activeSpace 
                  ? 'flex-1' 
                  : 'hover:scale-105 opacity-80 hover:opacity-100'
              }`}
              style={{ 
                width: index === activeSpace ? 'auto' : '200px',
                minWidth: index === activeSpace ? 'auto' : '200px'
              }}
            >
              <div className="relative h-96 lg:h-[400px] overflow-hidden">
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/40 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4 text-soft-white">
                  {index === activeSpace ? (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-4xl mb-4">
                        {space.title}
                      </h3>
                      <p className="text-warm-beige-100 text-lg leading-relaxed max-w-lg">
                        {space.subtitle}
                      </p>
                    </>
                  ) : (
                    <h4 className="font-display font-bold text-lg leading-tight">
                      {space.title.split(' ').map((word, i) => (
                        <span key={i} className="block">{word}</span>
                      ))}
                    </h4>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="container-max">
          <div className="flex justify-center">
            <div className="w-full max-w-4xl flex justify-start pl-8">
              <button className="inline-flex items-center justify-center px-12 py-4 border-2 border-charcoal-900 bg-transparent text-charcoal-900 font-medium text-lg hover:bg-charcoal-900 hover:text-soft-white transition-all duration-300 group">
                <svg className="w-6 h-6 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Explore Spaces
              </button>
            </div>
          </div>
        </div>
    </section>
  );
};

export default CuratedSpaces;