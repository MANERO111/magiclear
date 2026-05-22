import React from 'react'

export default function Hero() {
  return (
    <main className='flex w-full flex-col items-center justify-center md:min-h-[500px] '>
        <div className='w-7xl mx-auto flex flex-col items-center justify-center p-8'>
            <h1 className='text-[#be4e50] text-4xl md:text-5xl font-bold leading-tight tracking-wide text-center uppercase'>DÉCOUVREZ LA ROUTINE</h1>
            <p className='text-gray-700 text-md md:text-2xl font-light leading-relaxed tracking-wide text-center '>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
        </div>
    </main>
  )
}