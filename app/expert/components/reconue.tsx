import React from 'react'

export default function Reconue() {
    return (
        <section className="bg-white py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans antialiased">
      {/* --- Header Section --- */}
      <div className="text-center mb-12 md:mb-16">
        <span className="text-3xl text-gray-900 font-semibold mb-2 ">
          Magiclear sélectionne des actifs dermatologiques de
        </span>
        <h2 className="text-2xl md:text-4xl font-bold text-[#be4e50] tracking-wide">
          haute qualité, reconnus pour leur efficacité et leur sécurité.
        </h2>
      </div>

      {/* --- Content Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
        
        {/* Left Column: Product Collage Image Placeholder */}
        <div className="bg-[#F9F9F9] rounded-2xl overflow-hidden aspect-[4/4] flex items-center justify-center ">
          {/* Replace this placeholder with your exact collage image */}
          <img 
            src="/img/expert_science.png" 
            alt="Magiclear product range" 
            className="w-full h-full object-cover mix-blend-multiply" 
          />
        </div>

        {/* Right Column: Descriptions */}
        <div className="flex flex-col justify-center space-y-10 text-gray-900 font-light text-sm md:text-lg leading-relaxed text-justify">
          <p>
            Chaque ingrédient est choisi pour sa capacité à corriger les tâches, unifier le teint et révéler l’éclat de la peau
          </p>
          
          <p>
            Nos formules sont particulièrement riches en antioxydants, de véritables boucliers face aux agressions quotidiennes. Ils aident à prévenir le vieillissement cutané, à améliorer la texture de la peau et à préserver sa luminosité au fil du temps
          </p>
          
          <p>
Associés à une eau d’origine alpine, réputée pour sa pureté, ces actifs optimisent la pénétration et l’efficacité des soins tout en garantissant un confort optimal.
          </p>
        </div>
      </div>



    </section>
    )
 }