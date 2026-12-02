import React from 'react'
export default function HeroSection() {
    return (
    <section className="relative w-full   min-h-[500px] md:min-h-[750px] flex items-center justify-center overflow-hidden bg-white text-white px-6 py-16">
      
      {/* Background Image Container */}
      {/* Note: Replace '/images/tennis-player.jpg' with your actual image path */}
      <div 
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat  flex items-start justify-center"
        style={{ backgroundImage: `url('/img/expert_hero.png')` }}
      >
        <h1 className='text-[#be4e50] text-4xl  font-bold mt-30'>
            Notre approche scientifique
        </h1>
    </div>
      
      {/* Dark Overlay for Text Legibility */}
      {/* <div className="absolute inset-0 bg-linear-to-r from-black/20 via-black/10 to-black/20  " /> */}
    </section>
    )
 }