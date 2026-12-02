import React from 'react'

export default function Expertise() {
    return (
        <section className="bg-white py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans antialiased">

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
                <div className="flex flex-col justify-center space-y-10 text-gray-900 font-light text-sm md:text-xl leading-relaxed text-justify">
                    <p className='font-normal '>
                        Nos partenaires au cœur de l’expertise Magiclear
                    </p>
                    <p>
                        Chez Magiclear, nous croyons que l’excellence ne se construit jamais seule.
                    </p>

                    <p>
                        Elle se développe grâce à un écosystème de confiance, d’expertise et de valeurs partagées, où chaque acteur joue un rôle essentiel dans la transformation et la protection de la peau
                    </p>

                    <p>
Depuis sa création, Magiclear s’est entourée de partenaires engagés, unis par une même exigence : offrir des soins efficaces, sûrs et respectueux, capables de répondre aux besoins réels de la peau
                    </p>
                </div>
            </div>



        </section>
    )
}
