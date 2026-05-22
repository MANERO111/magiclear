import React from 'react';

export default function BrandMissionSection() {
  return (
    <section className="bg-white py-16 px-4 md:px-8 max-w-full  md:max-w-[70%] mx-auto font-sans antialiased">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        
        {/* --- BLOCK 1: Top Left Image Placeholder --- */}
        <div className="bg-[#D9D9D9] rounded-2xl min-h-[300px] md:min-h-[500px] w-full">
          {/* <img src="/path-to-your-image-1.jpg" alt="Magiclear skin care" className="w-full h-full object-cover rounded-2xl" /> */}
        </div>

        {/* --- BLOCK 2: Top Right Text --- */}
        <div className="flex flex-col justify-center bg-white p-6 md:p-12 rounded-2xl shadow-sm">
          <span className="text-lg font-quicksand tracking-wider text-gray-800 mb-3 block">
            Révéler La Magie De Chaque Peau
          </span>
          <h2 className="text-2xl md:text-4xl font-quicksand font-bold text-[#be4e50] leading-tight mb-6">
            Chez Magiclear, notre <br className="hidden md:inline" />mission va au-delà des soins :
          </h2>
          <div className="text-gray-900 space-y-4 font-quicksand text-md md:text-lg leading-normal text-justify">
            <p>
              chaque produit est pensé pour illuminer, protéger et sublimer la peau. Offrir des soins dermatologiques innovants, sûrs et efficaces pour aider chaque personne à retrouver un teint uniforme et éclatant.
            </p>
            <p>
              Avec Magiclear, chaque geste de soin devient un moment doux et protecteur où la peau retrouve uniformité, éclat et douceur, tout en respectant sa sensibilité naturelle.
            </p>
          </div>
        </div>

        {/* --- BLOCK 3: Middle Left Text --- */}
        <div className="flex flex-col justify-center bg-white p-8 md:p-12 rounded-2xl shadow-sm order-3 md:order-none ">
          <span className="text-lg font-quicksand tracking-wider text-gray-900 mb-3 block">
            Transformer Le Quotidien En Expérience Magique
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#be4e50] leading-tight mb-6">
            Nous rêvons d’un monde où prendre soin de sa peau est un moment simple
          </h2>
          <p className="text-gray-800 font-quicksand text-md md:text-lg leading-normal text-justify">
            Nous rêvons d’un monde où prendre soin de sa peau est un moment simple, efficace et sensoriel. Magiclear aspire à devenir la marque de référence pour tous ceux qui souhaitent des résultats visibles, sans compromis sur la sécurité ou la douceur, et pour transformer la routine quotidienne en véritable rituel magique.
          </p>
        </div>

        {/* --- BLOCK 4: Middle Right Image Placeholder --- */}
        <div className="bg-[#D9D9D9] rounded-2xl min-h-[300px] md:min-h-[500px] w-full order-2 md:order-none">
          {/* <img src="/path-to-your-image-2.jpg" alt="Magiclear vision" className="w-full h-full object-cover rounded-2xl" /> */}
        </div>

        {/* --- BLOCK 5: Bottom Left Image Placeholder --- */}
        <div className="bg-[#D9D9D9] rounded-2xl min-h-[300px] md:min-h-[500px] w-full">
          {/* <img src="/path-to-your-image-3.jpg" alt="Magiclear objectives" className="w-full h-full object-cover rounded-2xl" /> */}
        </div>

        {/* --- BLOCK 6: Bottom Right Bullet List --- */}
        <div className="flex flex-col justify-center bg-white p-8 md:p-12 rounded-2xl shadow-sm">
          <span className="text-lg font-quicksand tracking-wider text-gray-800 mb-3 block">
            Objectifs
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#be4e50] leading-tight mb-8">
            Des actions concrètes au service de votre peau
          </h2>
          <ul className="space-y-4 text-gray-800 font-quicksand text-md md:text-lg list-disc pl-5 marker:text-gray-700">
            <li>
              Proposer des solutions complètes, adaptées à chaque type de peau et à chaque besoin.
            </li>
            <li>
              Inspirer confiance aux professionnels de santé et aux utilisateurs grâce à des produits sûrs, performants et accessibles.
            </li>
            <li>
              Innover en continu pour offrir des soins efficaces, agréables et respectueux de la peau.
            </li>
            <li>
              Transformer le soin quotidien en un rituel simple, efficace et plaisant pour tous.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}