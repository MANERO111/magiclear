import React from 'react';
import { Heart } from 'lucide-react'; // Make sure to run: npm i lucide-react

export default function ProtectionSection() {
  // Sample array for product items replication
  const products = Array(4).fill({
    title: "Sérum clarifiant à action rapide",
    price: "355.00 DH",
    image: "/img/eclat1.png" // Replace with your actual product image path
  });

  return (
    <section className="bg-white py-12 px-4 md:px-8 max-w-7xl mx-auto font-sans antialiased">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* --- LEFT SIDEBAR: Vertical Tabs Panel --- */}
        <div className="bg-gray-50 p-4  flex flex-row md:flex-col gap-3 w-full md:w-20 shrink-0 overflow-x-auto md:overflow-x-visible  ">
          
          {/* Active Tab: Hygiène */}
          <button className="bg-[#F3DFDF] text-white font-bold rounded-t-xl py-3 px-4 md:py-8 writing-mode-vertical whitespace-nowrap flex items-center justify-center min-w-[100px] md:min-w-0 md:h-46 transition-colors shadow-sm text-2xl tracking-wide">
            <span className="md:-rotate-180 md:[writing-mode:vertical-lr]">Hygiène</span>
          </button>

          {/* Inactive Tab: Anti-Taches */}
          <button className="bg-[#F3DFDF] text-white font-bold  py-3 px-4 md:py-8 writing-mode-vertical whitespace-nowrap flex items-center justify-center min-w-[100px] md:min-w-0 md:h-46 hover:bg-[#ebd0d0] transition-colors text-2xl tracking-wide">
            <span className="md:-rotate-180 md:[writing-mode:vertical-lr]">Anti-Taches</span>
          </button>

          {/* Inactive Tab: Anti-Age */}
          <button className="bg-[#F3DFDF] text-white font-bold  py-3 px-4 md:py-8 writing-mode-vertical whitespace-nowrap flex items-center justify-center min-w-[100px] md:min-w-0 md:h-46 hover:bg-[#ebd0d0] transition-colors text-2xl tracking-wide">
            <span className="md:-rotate-180 md:[writing-mode:vertical-lr]">Anti-Age</span>
          </button>

          {/* Inactive Tab: SPF50+ */}
          <button className="bg-[#B1464A] text-white font-bold rounded-b-xl py-3 px-4 md:py-8 writing-mode-vertical whitespace-nowrap flex items-center justify-center min-w-[100px] md:min-w-0 md:h-46 hover:bg-[#ebd0d0] transition-colors text-2xl tracking-wide">
            <span className="md:-rotate-180 md:[writing-mode:vertical-lr]">SPF50+</span>
          </button>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 bg-gray-50   p-6 md:p-12 w-full ">
          
          {/* Section Headers */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#B1464A] tracking-[0.15em] uppercase mb-14">
              Protection Solaire SPF50+
            </h2>
            <h3 className="text-xl md:text-4xl font-bold text-gray-800 mb-2">
              Bouclier quotidien pour votre peau.
            </h3>
            <p className="text-gray-800 text-sm md:text-lg font-normal tracking-wide">
                Des formules légères, invisibles ou teintées, qui protègent la peau, préviennent le vieillissement et révèlent un teint lumineux et uniforme.<br className='hidden md:inline' />
                Une peau protégée, jeune et radieuse.
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {products.map((product, index) => (
              <div 
                key={index} 
                className="bg-[#FAFAFA]  p-4 flex flex-col justify-between  hover:shadow-md transition-shadow relative group"
              >
                {/* Wishlist Button */}
                <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10 bg-white p-1.5 rounded-full shadow-sm border border-gray-100">
                  <Heart className="w-4 h-4" strokeWidth={1.5} />
                </button>

                {/* Product Image Area */}
                <div className="aspect-[4/5] w-full flex items-center justify-center mb-4 mix-blend-multiply p-2">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Info & Button Container */}
                <div className="text-center">
                  <h4 className="text-xs md:text-sm font-semibold text-gray-800 line-clamp-2 min-h-[2.5rem] px-2 mb-1">
                    {product.title}
                  </h4>
                  <p className="text-xs font-bold text-gray-600 mb-4">
                    {product.price}
                  </p>
                  
                  {/* Action Button */}
                  <button className="w-full bg-white hover:bg-[#B1464A] hover:text-white text-gray-700 text-xs font-semibold py-2.5 px-4 border border-gray-300  transition-colors uppercase tracking-wider">
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}