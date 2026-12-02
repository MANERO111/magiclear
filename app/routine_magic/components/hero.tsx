import React from 'react'

export default function Hero() {
  return (
    <main className='flex w-full flex-col items-center justify-center md:min-h-[500px] '>
        <div className='w-7xl mx-auto flex flex-col items-center justify-center p-8'>
            <h1 className='text-[#be4e50] text-4xl md:text-5xl font-bold leading-tight tracking-wide text-center uppercase'>DÉCOUVREZ LA ROUTINE</h1>
            <p className='text-gray-700 text-md md:text-2xl font-light leading-relaxed tracking-wide text-center '>Révélez la beauté naturelle de votre peau avec la routine Magiclear, un rituel quotidien qui allie expertise cosmétique et plaisir du soin. Du nettoyage doux aux soins anti-taches et éclaircissants, en passant par les soins anti-âge et la protection solaire SPF50+, chaque étape est pensée pour répondre aux besoins de votre peau, unifier votre teint et préserver sa jeunesse.</p>
        </div>
    </main>
  )
}