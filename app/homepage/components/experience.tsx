"use client"

import React, { useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

const REVIEWS = [
  { id: 1, image: '/img/exp1.png', alt: 'Review 1' },
  { id: 2, image: '/img/exp2.png', alt: 'Review 2' },
  { id: 3, image: '/img/exp3.png', alt: 'Review 3' },
  { id: 4, image: '/img/exp4.png', alt: 'Review 4' },
  { id: 5, image: '/img/exp5.png', alt: 'Review 5' },
];

export default function ReviewSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft: currentScrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 2 : clientWidth / 2;
      
      scrollContainerRef.current.scrollTo({
        left: currentScrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    isDragging.current = true;
    // Prevent default to avoid text/image selection
    e.preventDefault();
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    startX.current = pageX - (scrollContainerRef.current?.offsetLeft || 0);
    scrollLeft.current = scrollContainerRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX.current) * 1.5;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft.current - walk;
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Prevent all drag and selection events
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const preventDragEvents = (e: DragEvent) => {
        e.preventDefault();
        return false;
      };
      
      const preventSelect = (e: Event) => {
        e.preventDefault();
      };
      
      container.addEventListener('dragstart', preventDragEvents);
      container.addEventListener('selectstart', preventSelect);
      
      return () => {
        container.removeEventListener('dragstart', preventDragEvents);
        container.removeEventListener('selectstart', preventSelect);
      };
    }
  }, []);

  return (
    <section className="bg-white py-16 px-4 md:px-8 max-w-7xl mx-auto font-sans">
      
      <div className="mb-8">
        <h2 className="text-[#be4e50] font-quicksand text-3xl md:text-4xl font-bold uppercase tracking-wide">
          Ils partagent leur avis et<br />leur expérience
        </h2>
      </div>

      <div className="relative group">
        
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-10 h-10 bg-white/80 border border-gray-200 rounded-full shadow-md hover:bg-white text-gray-700 transition"
          aria-label="Previous videos"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-4 cursor-grab active:cursor-grabbing select-none"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            userSelect: 'none',
            WebkitUserSelect: 'none'
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
        >
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="relative flex-shrink-0 w-[75%] sm:w-[45%] md:w-[23.5%] aspect-[3/4] rounded-xl overflow-hidden snap-start shadow-sm bg-gray-100"
              draggable={false}
            >
              <img
                src={review.image}
                alt={review.alt}
                className="w-full h-full object-cover pointer-events-none select-none"
                draggable={false}
                style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
              />
              
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition cursor-pointer pointer-events-none">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-sm text-white border border-white/20 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 translate-x-[2px]">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center w-10 h-10 bg-white border border-gray-200 rounded-full shadow-md text-[#a64c4c] hover:scale-105 transition"
          aria-label="Next videos"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>


    </section>
  );
}