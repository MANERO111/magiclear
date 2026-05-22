import React from 'react';

export default function BrandHero() {
  return (
    <section className="bg-white px-6 py-34 md:py-64 flex flex-col items-center justify-center text-center rounded-t-4xl shadow-sm">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Main Heading */}
        <h2 className="text-2xl mb-3 md:text-4xl font-quicksand font-bold tracking-widest text-[#be4e50] uppercase leading-tight">
          La naissance d’une révolution <br className="hidden md:inline" />
          douce pour la peau
        </h2>
        
        {/* Subheading / Description */}
        <p className="text-gray-600 font-quicksand text-lg md:text-xl font-semibold tracking-wide max-w-2xl mx-auto ">
          MAGICLEAR : quand la rigueur suisse et la délicatesse <br className="hidden sm:inline" />
          des actifs de pointe s’unissent pour révéler l’éclat de <br className="hidden sm:inline" />
          la peau
        </p>
        
      </div>
    </section>
  );
}