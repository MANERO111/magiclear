"use client";
import { useState } from "react";
import { Heart } from "lucide-react";

const categories = ["Hygiène", "Éclat", "Anti-âge", "Protection"];

const mockProducts = {
  "Hygiène": [
    { id: 10, name: "Mousse Nettoyante Clarifiante", price: "250.00 DH", image: "/img/hygiene1.png" },
    { id: 11, name: "Lotion Tonique Clarifiante", price: "220.00 DH", image: "/img/hygiene2.png" },
    { id: 12, name: "Gommage Doux Purifiant", price: "280.00 DH", image: "/img/hygiene3.png" },
  ],
  "Éclat": [
    { id: 1, name: "Sérum clarifiant à action rapide", price: "355.00 DH", image: "/img/eclat1.png" },
    { id: 2, name: "Crème clarifiante à action rapide", price: "325.00 DH", image: "/img/eclat2.png" },
    { id: 3, name: "Gel clarifiant à action rapide", price: "320.00 DH", image: "/img/eclat3.png" },
  ],
  "Anti-âge": [
    { id: 4, name: "Crème anti-âge jour", price: "450.00 DH", image: "/img/antiage1.png" },
    { id: 5, name: "Sérum raffermissant", price: "480.00 DH", image: "/img/antiage2.png" },
    { id: 6, name: "Contour des yeux", price: "390.00 DH", image: "/img/antiage3.png" },
  ],
  "Protection": [
    { id: 7, name: "Écran Solaire SPF 50+", price: "290.00 DH", image: "/img/protection1.png" },
    { id: 8, name: "Crème hydratante protectrice", price: "310.00 DH", image: "/img/protection2.png" },
    { id: 9, name: "Brume protectrice", price: "240.00 DH", image: "/img/protection3.png" },
  ]
};

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("Éclat");

  const products = mockProducts[activeTab as keyof typeof mockProducts] || [];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[28px] font-medium text-[#c04b4b] mb-3 tracking-wide uppercase">
            Prêts à révéler la magie de votre peau ?
          </h2>
          <p className="text-gray-500 text-[13px] md:text-sm tracking-[0.15em] uppercase font-medium">
            Soins experts pour illuminer, unifier et raffermir votre peau
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-2 text-sm font-medium transition-colors rounded-sm ${
                activeTab === cat
                  ? "bg-[#b7413d] text-white"
                  : "bg-[#fcfaf9] text-gray-700 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {products.map((product) => (
            <div key={product.id} className="flex flex-col group">
              {/* Image Container */}
              <div className="relative bg-[#fdfbf9] rounded-2xl p-8 mb-6 aspect-[4/5] flex items-center justify-center overflow-hidden">
                <button className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors z-10">
                  <Heart className="w-4 h-4 text-gray-300" />
                </button>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-auto h-full max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    (e.target as HTMLImageElement).src = "https://placehold.co/300x400/fdfbf9/a0a0a0?text=" + encodeURIComponent(product.name);
                  }}
                />
              </div>

              {/* Product Info */}
              <div className="text-center flex flex-col flex-grow">
                <h3 className="text-gray-900 font-semibold text-[15px] mb-2 px-2 leading-snug">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-5">{product.price}</p>
                <div className="mt-auto">
                  <button className="w-full py-3 border border-gray-300 text-gray-800 text-[13px] font-medium hover:bg-gray-50 hover:text-black transition-colors uppercase tracking-wide">
                    Ajouter au panier
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
