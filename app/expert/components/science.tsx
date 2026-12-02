import React from 'react';

export default function BrandScienceSection() {
  return (
    <section className="bg-white py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans antialiased">
      {/* --- Header Section --- */}
      <div className="text-center mb-12 md:mb-16">
        <span className="text-lg uppercase tracking-[0.3em] text-gray-900 font-medium mb-2 block">
          Chez Magiclear
        </span>
        <h2 className="text-2xl md:text-4xl font-bold text-[#be4e50] tracking-wide">
          la science est au cœur de chaque formule.
        </h2>
      </div>

      {/* --- Content Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        
        {/* Left Column: Product Collage Image Placeholder */}
        <div className="bg-[#F9F9F9] rounded-2xl overflow-hidden aspect-[4/4] flex items-center justify-center ">
          {/* Replace this placeholder with your exact collage image */}
          <img 
            src="/img/expert_science.png" 
            alt="Magiclear product range" 
            className="w-full h-full object-cover mix-blend-multiply" 
          />
        </div>

        {/* Right Column: Descriptions */}
        <div className="flex flex-col justify-center space-y-6 text-gray-700 text-sm md:text-lg leading-relaxed">
          <p>
            Nos soins sont développés selon une approche dermatologique rigoureuse, alliant recherche avancée, tests de tolérance et performance prouvée.
          </p>
          
          <p>
            Chaque produit est pensé pour agir avec précision, cibler les mécanismes à l’origine des taches et du manque d’éclat, tout en respectant l’équilibre naturel de la peau.
          </p>
          
          <p>
            L’efficacité ne se fait jamais au détriment de la douceur : nos formules sont conçues pour offrir des <span className="font-bold text-gray-800">résultats visibles, durables et parfaitement tolérés.</span>
          </p>

          {/* Subheading / Summary Statement */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-xl md:text-2xl text-gray-700 leading-tight">
              La science suisse au service d’une <br className="hidden md:inline" />
              <span className="font-bold text-gray-900">peau plus claire, plus uniforme <br className="hidden md:inline" /> et lumineuse</span>
            </h3>
          </div>
        </div>

      </div>
      <div className="text-center mt-10">
         <span className='text-gray-900 font-quicksand text-md md:text-3xl leading-relaxed'>
            La science suisse au service d’une
            
         </span>
         <h2 className="text-xl md:text-3xl font-bold text-gray-900 tracking-wide">
            peau plus claire, plus uniforme et lumineuse
         </h2>
      </div>
    </section>
  );
}