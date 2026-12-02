import React from 'react';

export default function Mission() {
  return (
    <section className="relative w-full  min-h-[500px] md:min-h-[700px] flex items-center justify-center  overflow-hidden bg-white text-white px-6 py-16">
      
      {/* Background Image Container */}
      {/* Note: Replace '/images/tennis-player.jpg' with your actual image path */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-t-4xl "
        style={{ backgroundImage: `url('/img/mission.png')` }}
      />
      
      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-linear-to-r from-black/50 via-black/30 to-black/50 rounded-t-4xl " />

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center  ">
        <img src="/img/flag.png" alt="flag" className="w-15 h-15 object-contain mx-auto mb-2" />
        <p className="text-base font-quicksand md:text-xl lg:text-2xl uppercase   tracking-wide text-gray-200 max-w-7xl mx-auto ">
          Depuis, sa mission reste la même :
        </p>
        <h1 className="text-4xl  font-semibold tracking-wider  text-white">
            Offrir à chacun une peau lumineuse <br className="hidden md:inline" /> 
            et radieuse, sans compromis sur la <br className="hidden md:inline" /> 
            douceur et la sécurité.
        </h1>
      </div>

    </section>
  );
}