import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
export default function Footer() {
  return (
    <footer className="w-full bg-white text-[#212529] font-sans antialiased text-sm">
        <div className="text-center mt-16 pb-24 space-y-4 border-b border-gray-300">
        <h3 className="text-[#be4e50] font-quicksand text-xl md:text-4xl font-bold uppercase tracking-wider">
          Où nous trouver ?
        </h3>
        <p className="text-gray-600 font-quicksand text-[18px] md:text-[24px] tracking-widest uppercase font-semibold">
          La magie Magiclear accessible partout
        </p>
        <div className="pt-2">
          <a
            href="#points-de-vente"
            className="inline-flex items-center font-quicksand gap-2 border border-[#be4e50] text-[#be4e50] px-6 py-2.5 text-md font-bold uppercase tracking-wider rounded-sm hover:bg-[#a64c4c] hover:text-white transition-all duration-300"
          >
            Découvrir les points de vente
            <ArrowUpRight className='size-6 transition-all duration-300' />
          </a>
        </div>
      </div>
      {/* --- Top Features Bar --- */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-300">
        {/* Feature 1 */}
        <div className="flex flex-col items-start space-y-2">
          <div className="flex items-center space-x-2">
            <Image src="/img/livraison.png" alt="livraison" width={40} height={40} />
            <h4 className="font-bold uppercase tracking-wider text-xs md:text-sm">Livraison Rapide</h4>
          </div>
          <p className="text-gray-800 text-sm leading-relaxed">
            recevez vos soins magiclear rapidement en 24 à 48h
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-start space-y-2">
          <div className="flex items-center space-x-2">
            <Image src="/img/aprouve.png" alt="labo" width={20} height={20} />
            <h4 className="font-bold uppercase tracking-wider text-xs md:text-sm">Approuvée par les experts</h4>
          </div>
          <p className="text-gray-800 text-sm leading-relaxed">
            des soins sûrs et efficaces, validés par des professionnels de santé pour votre peau
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-start space-y-2">
          <div className="flex items-center space-x-2">
            <Image src="/img/routine.png" alt="routine" width={20} height={20} />
            <h4 className="font-bold uppercase tracking-wider text-xs md:text-sm">Routine Simplifiée</h4>
          </div>
          <p className="text-gray-800 text-sm leading-relaxed">
            des soins pratiques au quotidien, pour des résultats visibles
          </p>
        </div>

        {/* Feature 4 */}
        <div className="flex flex-col items-start space-y-2">
          <div className="flex items-center space-x-2">
            <Image src="/img/client.png" alt=" service client" width={40} height={40} />
            <h4 className="font-bold uppercase tracking-wider text-xs md:text-sm">Service Client</h4>
          </div>
          <p className="text-gray-800 text-sm leading-relaxed">
            assistance rapide et personnalisée pour vous accompagner
          </p>
        </div>
      </div>

      {/* --- Main Links Section --- */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 mb-10 md:grid-cols-4 gap-8 border-b border-gray-300">
        {/* Brand Description */}
        <div className="space-y-4">
          <div className="flex items-baseline space-x-1">
          <img src="/img/logo.png" alt="livraison" width={200} height={200} />
          </div>
          <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
            Une science précise, une douceur essentielle, et la magie d'une peau qui retrouve sa lumière.
          </p>
        </div>

        {/* Ressources Links */}
        <div className="space-y-4 font-quicksand">
          <h3 className="text-[#be4e50] text-3xl font-medium">Ressources</h3>
          <ul className="space-y-2 text-gray-800 text-lg">
            <li><a href="/about" className="hover:text-black transition">La Marque</a></li>
            <li><a href="/routine_magic" className="hover:text-black transition">Routine Magic</a></li>
            <li><a href="#" className="hover:text-black transition">Temoignages</a></li>
            <li><a href="#" className="hover:text-black transition">Nos Offres</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 font-quicksand">
          <h3 className="text-[#be4e50] text-3xl font-medium">Contactez Nous</h3>
          <ul className="space-y-2 text-gray-800 text-lg">
            <li><a href="tel:+212665440024" className="hover:underline">+212 665 440 024</a></li>
            <li><a href="tel:+212665429496" className="hover:underline">+212 665 429 496</a></li>
            <li><a href="mailto:contact@icgroupe.ma" className="hover:underline">contact@icgroupe.ma</a></li>
          </ul>
        </div>

        {/* Skin Diagnosis Call to Action */}
        <div className="space-y-4 font-quicksand">
          <h3 className="text-[#be4e50] text-3xl font-medium">Diagnostic Peau</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Faites le test en moins de 4 min pour découvrir votre prescription sur-mesure.
          </p>
          <button className="w-full bg-[#be4e50] text-white py-3 px-4 font-semibold text-xs tracking-wider uppercase rounded-sm hover:bg-[#a94343] transition-colors shadow-sm">
            Mon Diagnostic Visage
          </button>
        </div>
      </div>

      {/* --- Community & Socials Bar --- */}
      <div className="max-w-7xl mx-auto px-4 pb-8 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Community Button */}
        <div>
        <a 
          href="#" 
          className="flex-1 md:flex-initial mb-15  border-2 border-[#be4e50] text-[#be4e50] py-4 px-8 flex justify-between items-center group hover:bg-[#C25454] hover:text-white transition-all font-semibold tracking-widest text-md md:text-lg uppercase"
        >
          <span>Mcl Lovers – Une Communauté Unie Par L'éclat</span>&nbsp;&nbsp;
            <ArrowUpRight className='w-5 h-5'/>
        </a>    
        <span className="text-[#be4e50] text-lg font-light mr-5">© 2026 MAGICLEAR MAROC – Tous droits réservés. </span>
        <span className="hidden sm:inline text-lg font-light text-[#be4e50]  mr-5">|| </span>
        <a href="#" className="hover:underline text-lg font-light text-[#be4e50] mb-10 "> Mentions légales</a>        
        </div>


        {/* Social Media Links */}
        <div className="flex flex-col space-y-2 justify-center md:items-start">
          <span className="text-gray-900 font-medium text-lg tracking-wide">Suivez-Nous</span>
          <div className="flex space-x-4 text-gray-700">
            {/* Instagram */}
            <a href="#" className="hover:text-[#be4e50] transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"/></svg>
            </a>
            {/* Facebook */}
            <a href="#" className="hover:text-[#be4e50] transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z"/></svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="hover:text-[#be4e50] transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            {/* YouTube */}
            <a href="#" className="hover:text-[#be4e50] transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

      </div>
        {/* <div className=" max-w-7xl mx-auto space-y-2">
        <span>© 2026 MAGICLEAR MAROC – Tous droits réservés. </span>
        <span className="hidden sm:inline text-gray-300">|| </span>
        <a href="#" className="hover:underline mb-10 ">Mentions légales </a>
        </div> */}

      {/* --- Legal Bottom Bar & Watermark --- */}
      <div className="relative w-full mx-auto px-4 pt-4  border-t border-gray-100 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-xs text-[#C25454] opacity-80">


        {/* Massive Background Brand Watermark */}
        <div className="w-[90%] py-4  mx-auto  overflow-hidden pointer-events-none select-none flex justify-center ">
            <img src="/img/magiclear_footer.png" alt="magiclear" className='w-[90%]'  />
        </div>
      </div>
    </footer>
  );
}