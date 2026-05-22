import React from 'react'
import HeroSection from './components/hero'
import ScienceSection from './components/science'
import Actifs from './components/actifs'
import Reconue from './components/reconue'
import Result from './components/result'
 export default function Expert() {
    return (
        <main className="bg-white ">
        <HeroSection/>
        <ScienceSection/>
        <Actifs/>   
        <Reconue/>
        <Result/>
        </main>
    )
 }  