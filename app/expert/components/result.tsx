import React from 'react'

export default function Result() {
    return (
    <section className='flex w-full flex-col items-center justify-center mt-10 py-15 bg-[#faf2f3]'>
        <div className='flex flex-col   items-center justify-center gap-5'>
            <img src="/img/result.png" alt="result" className=' w-12 h-12' />
            <span className='text-black text-2xl font-semibold'>Resultat</span>
        </div>
        <span className='text-sm md:text-lg text-gray-900 text-center'>
            Des soins puissants, équilibrés et respectueux, qui agissent en profondeur pour <br className='hidden md:inline' />
            transformer visiblement la peau, réduire les taches et raviver l’éclat jour après jour.
        </span>
    </section>
  )
}