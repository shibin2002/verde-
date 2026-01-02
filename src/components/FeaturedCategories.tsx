import React from 'react';

interface Category {
  id: number;
  title: string;
  description: string;
  image: string;
}

const FeaturedCategories: React.FC = () => {
  const categories: Category[] = [
    {
      id: 1,
      title: 'Planters',
      description: 'Sculpted forms crafted in stone, clay & concrete',
      image: '/f1.jpg'
    },
    {
      id: 2,
      title: 'Artificial Trees',
      description: 'Life like greenery that stays vibrant all year long',
      image: '/f2.jpg'
    },
    {
      id: 3,
      title: 'Fountains',
      description: 'Calm sound & modern form for outdoor spaces',
      image: '/f3.jpg'
    },
    {
      id: 4,
      title: 'Fire Features',
      description: 'Warm, refined & designed for evening ambience',
      image: '/f4.jpg'
    },
    {
      id: 5,
      title: 'Natural Plants',
      description: 'Carefully selected greenery for balance & natural beauty',
      image: '/f5.jpg'
    },
    {
      id: 6,
      title: 'Accessories',
      description: 'Thoughtful add-ons for planting & styling',
      image: '/f6.jpg'
    }
  ];

  return (
    <section 
      className="section-padding bg-warm-beige-50 relative"
      style={{
        backgroundImage: 'url(/pattern.png)',
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto',
        backgroundPosition: 'center'
      }}
    >
      {/* Optional overlay to adjust pattern opacity */}
      <div className="absolute inset-0 bg-warm-beige-50/80"></div>
      
      <div className="container-max relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-charcoal-900 mb-6">
            Featured Categories
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group bg-soft-white rounded-2xl overflow-hidden card-hover cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6 text-center">
                <h3 className="font-display font-semibold text-xl text-charcoal-900 mb-3 group-hover:text-verde-600 transition-colors duration-200">
                  {category.title}
                </h3>
                <p className="text-charcoal-600 leading-relaxed mb-4">
                  {category.description}
                </p>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;