"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";

// ─── Document slides data ─────────────────────────────────────────────────────
const documents = [
  { id: 1, src: "/img/document1.png", alt: "Ordonnance médicale 1" },
  { id: 2, src: "/img/document1.png", alt: "Ordonnance médicale 2" },
  { id: 3, src: "/img/document3.png", alt: "Ordonnance médicale 3" },
  { id: 4, src: "/img/document4.png", alt: "Ordonnance médicale 4" },
];

// ─── Play Icon ────────────────────────────────────────────────────────────────
const PlayIcon = () => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
    <circle cx="32" cy="32" r="30" fill="rgba(180,180,180,0.55)" stroke="rgba(160,160,160,0.4)" strokeWidth="1.5" />
    <path d="M26 20l22 12-22 12V20z" fill="rgba(130,130,130,0.9)" />
  </svg>
);

// ─── Document Card ────────────────────────────────────────────────────────────
function DocCard({ doc }: { doc: (typeof documents)[0] }) {
  return (
    <div className="flex-shrink-0 w-[220px] md:w-[240px] rounded-sm overflow-hidden shadow-sm border border-gray-100 bg-gray-50">
      <img
        src={doc.src}
        alt={doc.alt}
        className="w-full h-[300px] object-cover object-top grayscale"
        onError={(e) => {
          const el = e.currentTarget as HTMLImageElement;
          el.style.display = "none";
          const parent = el.parentElement!;
          parent.style.background = "#e8e8e8";
          parent.style.minHeight = "300px";
        }} 
      />
    </div>
  );
}

// ─── Chevron Button ───────────────────────────────────────────────────────────
function ChevronBtn({
  dir,
  onClick,
  disabled,
}: {
  dir: "left" | "right";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center transition-colors duration-200 bg-white
        ${disabled ? "opacity-30 cursor-default" : "hover:border-[#be4e50] hover:text-[#be4e50] cursor-pointer"}`}
      aria-label={dir === "left" ? "Précédent" : "Suivant"}
    >
      {dir === "left" ? (
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function MagicClearExperts() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // Calculate card width including gap
  const getCardWidth = () => {
    if (!carouselRef.current) return 260; // Default width
    const firstCard = carouselRef.current.querySelector('.doc-card') as HTMLElement;
    if (!firstCard) return 260;
    const cardWidth = firstCard.offsetWidth;
    const gap = 16; // gap-4 = 16px
    return cardWidth + gap;
  };

  const totalCards = documents.length;
  const visibleCount = 2;
  const maxIndex = Math.max(0, totalCards - visibleCount);

  const goToPrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  // Handle mouse/touch drag start
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragStartX(clientX);
    setDragOffset(0);
  };

  // Handle drag move
  const handleDragMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - dragStartX;
    
    // Limit drag resistance
    const maxDrag = getCardWidth() * 0.5;
    const limitedDelta = Math.min(Math.max(deltaX, -maxDrag), maxDrag);
    setDragOffset(limitedDelta);
  }, [isDragging, dragStartX]);

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    
    // Determine if we should change slide based on drag distance
    const cardWidth = getCardWidth();
    const threshold = cardWidth * 0.25; // 25% of card width
    
    if (dragOffset < -threshold) {
      // Swiped left - go next
      goToNext();
    } else if (dragOffset > threshold) {
      // Swiped right - go prev
      goToPrev();
    }
    
    // Reset drag state
    setIsDragging(false);
    setDragOffset(0);
  }, [isDragging, dragOffset]);

  // Add/remove event listeners
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('touchend', handleDragEnd);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  // Calculate transform
  const getTransform = () => {
    const cardWidth = getCardWidth();
    const baseOffset = currentIndex * cardWidth;
    const dragTranslation = dragOffset;
    return `translateX(calc(-${baseOffset}px + ${dragTranslation}px))`;
  };

  return (
    <section className="w-full bg-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

        {/* ── Left: Video placeholder ── */}
        <div className="w-full aspect-[3/4] bg-[#ebebeb] rounded-sm flex items-center justify-center">
          <button
            className="group flex items-center justify-center focus:outline-none"
            aria-label="Lire la vidéo"
          >
            <span className="transition-transform duration-200 group-hover:scale-110">
              <PlayIcon />
            </span>
          </button>
        </div>

        {/* ── Right: Text + document carousel ── */}
        <div className="flex flex-col gap-6">

          {/* Title */}
          <h2
            className="font-extrabold font-quicksand text-2xl md:text-4xl leading-tight tracking-wide uppercase"
            style={{ color: "#be4e50" }}
          >
            APPROUVÉ PAR LES EXPERTS<br />DE LA PEAU
          </h2>

          {/* Body text */}
          <p className="text-gray-800 font-quicksand text-md md:text-lg leading text-justify">
            Chaque soin magiclear est recommandé par des dermatologues et specialistes de santé
            pour répondre aux besoins spécifiques de votre peau nos formules sont conçues pour
            illuminer, unifier et raffermir, avec une efficacité visible et rapide.
            les ordonnances prescrites par les médecins témoignent de la confiance et de la
            sécurité de nos produits pour tous types de peau
          </p>

          {/* Document carousel */}
          <div className="relative mt-2">
            {/* Carousel container */}
            <div 
              ref={carouselRef}
              className="overflow-hidden"
            >
              <div
                className="flex gap-4"
                style={{
                  transform: getTransform(),
                  transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: isDragging ? 'grabbing' : 'grab'
                }}
                onMouseDown={handleDragStart}
                onTouchStart={handleDragStart}
              >
                {documents.map((doc, index) => (
                  <div 
                    key={doc.id} 
                    className="doc-card flex-shrink-0 w-[220px] md:w-[240px]"
                  >
                    <DocCard doc={doc} />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation arrows */}
            <div className="flex items-center justify-between mt-6">
              <ChevronBtn dir="left" onClick={goToPrev} disabled={currentIndex === 0} />
              <ChevronBtn dir="right" onClick={goToNext} disabled={currentIndex >= maxIndex} />
            </div>

            {/* Optional: Dots indicator for mobile */}
            <div className="flex justify-center gap-2 mt-4 md:hidden">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === idx
                      ? 'w-6 h-2 bg-[#be4e50]'
                      : 'w-2 h-2 bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}