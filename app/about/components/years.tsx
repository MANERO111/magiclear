import React from 'react';

export default function BrandStoryHero() {
  return (
    <section className="relative w-full   min-h-[500px] md:min-h-[800px] flex items-center justify-center overflow-hidden bg-white text-white px-6 py-16">
      
      {/* Background Image Container */}
      {/* Note: Replace '/images/tennis-player.jpg' with your actual image path */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-t-4xl  "
        style={{ backgroundImage: `url('/img/years.png')` }}
      />
      
      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-linear-to-r from-black/20 via-black/10 to-black/20 rounded-4xl " />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center  ">
        <p className="text-base font-quicksand md:text-xl lg:text-2xl font-light leading-relaxed tracking-wide text-gray-100 max-w-3xl mx-auto ">
          <span className='font-semibold'>Il y a près de vingt ans</span>, <br />
          au cœur de la Suisse, <span className="font-semibold text-white">une femme Libanaise, Leila Schick</span>, <br />
          passionnée de tennis, portait sur son visage une tache <br />
          pigmentaire, comme une ombre sur sa confiance.
        </p>
      </div>

    </section>
  );
}