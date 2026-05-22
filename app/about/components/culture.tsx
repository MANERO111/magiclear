import React from 'react';

export default function Culture() {
  return (
    <section className="bg-white px-6 py-34 md:py-64 flex flex-col items-center justify-center text-center rounded-t-4xl shadow-sm">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Main Heading
        <h2 className="text-2xl mb-3 md:text-4xl font-quicksand font-bold tracking-widest text-[#be4e50] uppercase leading-tight">
          La naissance d’une révolution <br className="hidden md:inline" />
          douce pour la peau
        </h2> */}
        
        {/* Subheading / Description */}
        <p className="text-gray-800 font-quicksand text-lg md:text-2xl meduim tracking-wide max-w-3xl mx-auto ">
          Dans sa culture, comme chez tous les Arabes où la beauté et <br className="hidden md:inline" />
          le soin de la peau sont presque un art, chaque détail compte. <br className="hidden md:inline" />
          Pourtant, malgré des recherches incessantes, les produits du <br className="hidden md:inline" />
           marché étaient trop agressifs ou inefficaces.
        </p>
        
      </div>
    </section>
  );
}