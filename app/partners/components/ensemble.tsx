import React from 'react'

export default function Ensemble() {
    return (
        <section className="bg-white py-16 px-4 md:px-8 max-w-full  w-full mx-auto font-sans antialiased">
            <div className="w-5xl mx-auto flex flex-col items-center justify-center p-8">
                <h2 className="text-2xl md:text-4xl font-open-sans font-bold text-[#be4e50] leading-tight mb-6">
                    Ensemble, révéler la magie de chaque peau
                </h2>
                <p className="text-gray-900 font-open-sans font-bold space-y-6 tracking-wider text-lg md:text-2xl leading-normal text-center">
                    Parce qu’une peau lumineuse et confiante est le fruit d’un travail collectif, <br className='hidden md:inline' />
                    Magiclear continue de construire des partenariats durables, guidés par la <br className='hidden md:inline' />
                    science, l’humain et la passion du soin.
                </p>
            </div>
            <div className='flex w-full flex-col items-center justify-center mt-10 py-15 bg-[#faf2f3]'>
                <div className='flex flex-col   items-center justify-center gap-5'>
                    <img src="/img/magic.png" alt="magic" className=' w-12 h-17' />
                    <span className='text-black text-xl font-semibold mb-5'>NOTRE PROMESSE</span>
                </div>
                <span className='text-sm md:text-xl text-gray-900 text-center'>
                    La Magie d’une Peau Lumineuse et Unifiée Retrouvée
                </span>
            </div>

        </section>
    );
}