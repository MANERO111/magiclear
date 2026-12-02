"use client";
import { Hexagon, Search, Truck, User, Heart, ShoppingCart, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  return (
    <header className="w-full font-sans relative z-50">
      {/* Top announcement bar */}
      <div className="bg-[#1a1a1a] text-white text-xs tracking-widest uppercase text-center py-2 px-4 flex items-center justify-center gap-2">
        <Truck className="w-4 h-4" />
        <span>Livraison gratuite sur Casablanca à partir de 200 DH</span>
      </div>

      {/* Secondary bar */}
      <div className="bg-[#c0392b] text-white text-xs tracking-widest uppercase text-center py-2 px-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-[#a93226] transition-colors">
        <svg
          className="w-3.5 h-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
        <span>Points de vente</span>
      </div>

      {/* Main navbar */}
      <nav className="bg-white border-b border-gray-100 px-4 lg:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo with Desktop Mega-Menu Hover Wrapper */}
          <div className="relative group py-2">
            <a href="/" className="flex-shrink-0 block">
              <img src="/img/logo.png" alt="nav_icon" className="h-7 md:h-8 w-auto object-contain" />
            </a>

            {/* Desktop Dropdown (Hidden entirely below large viewports) */}
            <div className="hidden lg:block absolute left-0 top-full pt-4 w-[900px] xl:w-[960px] max-w-[960px] pointer-events-none opacity-0 translate-y-2 scale-[0.98] group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 ease-out origin-top-left z-50">
              <div className="bg-white/90 backdrop-blur-md shadow-xl border border-gray-100 p-8 relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-[url('/img/dropdown-bg-face.jpg')] bg-cover bg-right opacity-5 pointer-events-none z-0" />

                <div className="relative z-10 w-full">
                  <h2 className="text-3xl font-medium tracking-wide text-gray-800 mb-6 text-left">
                    La solution <span className="text-[#c0392b] font-semibold">Magic</span> pour une peau <span className="text-[#c0392b] font-semibold">Clear</span>
                  </h2> 

                  <div className="flex gap-8 justify-between items-stretch">
                    <div className="flex gap-6 flex-1">
                      {/* Column 1 */}
                      <a href="/about" className="flex-1 group/item text-center">
                        <div className="overflow-hidden rounded-lg aspect-square mb-3 border border-gray-100 shadow-sm">
                          <img src="/img/apropos.jpg" alt="À propos de nous" className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500" />
                        </div>
                        <span className="text-gray-900 font-light text-md border-b border-transparent group-hover/item:border-gray-800 transition-all pb-0.5">À propos de nous</span>
                      </a>

                      {/* Column 2 */}
                      <a href="/partners" className="flex-1 group/item text-center">
                        <div className="overflow-hidden rounded-lg aspect-square mb-3 border border-gray-100 shadow-sm">
                          <img src="/img/partenaire.png" alt="Nos partenaires" className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500" />
                        </div>
                        <span className="text-gray-900 font-light text-md border-b border-transparent group-hover/item:border-gray-800 transition-all pb-0.5">Nos partenaires</span>
                      </a>

                      {/* Column 3 */}
                      <a href="/expert" className="flex-1 group/item text-center">
                        <div className="overflow-hidden rounded-lg aspect-square mb-3 border border-gray-100 shadow-sm">
                          <img src="/img/expertise.png" alt="Notre expertise" className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500" />
                        </div>
                        <span className="text-gray-900 font-light text-md border-b border-transparent group-hover/item:border-gray-800 transition-all pb-0.5">Notre expertise</span>
                      </a>
                    </div>

                    {/* Right Link Items */}
                    <div className="w-44 flex flex-col justify-start pt-2 text-left pl-6 border-l border-gray-100">
                      <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3 block">Plus</span>
                      <ul className="space-y-3 text-sm font-medium text-gray-700">
                        <li>
                          <a href="/engagement" className="hover:text-[#c0392b] flex items-center gap-2 transition-colors">
                            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>Nos engagements
                          </a>
                        </li>
                        {/* <li> */}
                          {/* <a href="/promesse" className="hover:text-[#c0392b] flex items-center gap-2 transition-colors">
                            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>Notre promesse
                          </a> */}
                        {/* </li> */}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-gray-700 tracking-wide">
            <a href="/about" className="hover:text-gray-900 transition-colors">La Marque</a>
            <a href="/routine_magic" className="hover:text-gray-900 transition-colors">Routine Magic</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Temoignages</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Nos Offres</a>
            <a href="#" className="flex items-center gap-1.5 hover:text-gray-900 transition-colors">
              <img src="/img/nav_icon.png" alt="nav_icon" />Diagnostic Peau
            </a>
            <a href="#" className="flex items-center gap-1.5 text-[#c0392b] hover:text-[#a93226] transition-colors">
              <Hexagon className="w-4 h-4" />MCL Lovers
            </a>
            <a href="#" className="text-[#c0392b] font-semibold hover:text-[#a93226] transition-colors">Catalogue</a>
          </div>

          {/* Right icons */}
          <div className="hidden lg:flex items-center gap-5 text-gray-600">
            <button className="hover:text-gray-900 transition-colors" aria-label="Search"><Search className="w-5 h-5" /></button>
            <div className="w-0.5 h-4 bg-gray-300"></div>
            <button className="hover:text-gray-900 transition-colors" aria-label="Account"><User className="w-5 h-5" /></button>
            <button className="hover:text-gray-900 transition-colors" aria-label="Wishlist"><Heart className="w-5 h-5" /></button>
            <button className="relative hover:text-gray-900 transition-colors" aria-label="Cart">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-gray-800 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button className="lg:hidden text-gray-700" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile drawer menu */}
        {menuOpen && (
          <div className="lg:hidden mt-3 pb-4 border-t border-gray-100 flex flex-col gap-3 pt-3 text-[14px] font-medium text-gray-700 max-h-[80vh] overflow-y-auto">
            
            {/* Interactive Dropdown trigger replacement for mobile */}
            <div>
              <button 
                onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)} 
                className="w-full flex items-center justify-between text-left font-semibold text-gray-900 py-1"
              >
                <span>Magiclear (Solutions)</span>
                {mobileDropdownOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </button>

              {/* Seamless Mobile Dropdown Container */}
              {mobileDropdownOpen && (
                <div className="mt-3 ml-2 pl-3 border-l-2 border-gray-100 flex flex-col gap-4 bg-gray-50/50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 font-medium">
                    La solution <span className="text-[#c0392b]">Magic</span> pour une peau <span className="text-[#c0392b]">Clear</span>
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    <a href="/about" className="flex flex-col items-center text-center gap-1">
                      <img src="/img/apropos.jpg" alt="" className="w-full aspect-square object-cover rounded border border-gray-200" />
                      <span className="text-[11px] leading-tight text-gray-700">À propos</span>
                    </a>
                    <a href="/partners" className="flex flex-col items-center text-center gap-1">
                      <img src="/img/partenaire.png" alt="" className="w-full aspect-square object-cover rounded border border-gray-200" />
                      <span className="text-[11px] leading-tight text-gray-700">Partenaires</span>
                    </a>
                    <a href="/expertise" className="flex flex-col items-center text-center gap-1">
                      <img src="/img/expertise.png" alt="" className="w-full aspect-square object-cover rounded border border-gray-200" />
                      <span className="text-[11px] leading-tight text-gray-700">Expertise</span>
                    </a>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex flex-col gap-2 text-xs">
                    <a href="/engagements" className="text-gray-600 hover:text-[#c0392b] font-medium flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>Nos engagements
                    </a>
                    <a href="/promesse" className="text-gray-600 hover:text-[#c0392b] font-medium flex items-center gap-1.5">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>Notre promesse
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a href="/about" className="hover:text-gray-900 py-1">La Marque</a>
            <a href="/routine_magic" className="hover:text-gray-900 py-1">Routine Magic</a>
            <a href="#" className="hover:text-gray-900 py-1">Temoignages</a>
            <a href="#" className="hover:text-gray-900 py-1">Nos Offres</a>
            <a href="#" className="hover:text-gray-900 py-1">Diagnostic Peau</a>
            <a href="#" className="text-[#c0392b] py-1">MCL Lovers</a>
            <a href="#" className="text-[#c0392b] font-semibold py-1">Catalogue</a>
          </div>
        )}
      </nav>
    </header>
  );
}