"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
// ─── Types ────────────────────────────────────────────────────────────────────


interface Routine {
  id: number;
  tag: string;
  title: string;
  heroImg: string;
  heroAlt: string;
  type: string;

}

// ─── Data ─────────────────────────────────────────────────────────────────────
// Replace the `heroImg` and `productImg` values with your real image paths.
// Product images should be ~80×160 px transparent PNGs.
const routines: Routine[] = [
  {
    id: 1,
    tag: "ANTI-ÂGE",
    title: "Votre Routine \n magique Anti-âge",
    heroImg: "/img/routine1.png",   // ← replace
    heroAlt: "Femme mature avec une peau lumineuse",
    type: "",
  },
  {
    id: 2,
    tag: "ÉCLAT",
    title: "Votre Routine \n magique Anti-Taches",
    heroImg: "/img/routine2.png",     // ← replace
    heroAlt: "Femme avec un teint éclatant",
    type: "Peau Sèche",
  },
  {
    id: 3,
    tag: "HYDRATATION",
    title: "Votre Routine \n magique Anti-Taches",
    heroImg: "/img/routine3.png",     // ← replace
    heroAlt: "Femme avec une peau hydratée et douce",
    type: "PEAU GRASSE",
  },
];


// ─── Single Slide ─────────────────────────────────────────────────────────────
function RoutineSlide({ routine }: { routine: Routine }) {
  return (
    <div className="relative w-full flex-shrink-0 rounded-2xl overflow-hidden shadow-xl bg-white min-h-[380px] md:min-h-[980px]">
      {/* Hero image — left half */}
      <div className="absolute inset-y-0 left-0 w-full overflow-hidden">
        <img
          src={routine.heroImg}
          alt={routine.heroAlt}
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </div>
      {/* Text */}
      <div className="absolute  left-20 bottom-20 ">
        <h2 className="text-white font-quicksand font-semibold text-3xl md:text-5xl  whitespace-pre-line uppercase">
          {routine.title}
        </h2>
        <p className="mt-2 text-white font-quicksand text-md sm:text-4xl  tracking-[0.2em]  font-medium">
          {routine.type}
        </p>
        <button className="mt-5 font-quicksand text-md sm:text-2xl font-semibold text-white bg-[#be4e50] px-4 py-4 flex items-center gap-2">
          Découvrir la routine
         <ArrowUpRight className="w-6 h-6" />
          
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MagicClearRoutine() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Drag / swipe state
  const dragStart = useRef(0);
  const isDragging = useRef(false);
  const dragDelta = useRef(0);
  const [liveOffset, setLiveOffset] = useState(0);

  const slideCount = routines.length;

  // Go to slide
  const goTo = useCallback(
    (index: number) => setCurrent(Math.max(0, Math.min(index, slideCount - 1))),
    [slideCount]
  );

  // ── Mouse drag ──────────────────────────────────────────────────────────────
  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    dragStart.current = e.clientX;
    dragDelta.current = 0;
  };

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current) return;
    dragDelta.current = e.clientX - dragStart.current;
    setLiveOffset(dragDelta.current);
  }, []);

  const onMouseUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setLiveOffset(0);
    if (dragDelta.current < -60) goTo(current + 1);
    else if (dragDelta.current > 60) goTo(current - 1);
    dragDelta.current = 0;
  }, [current, goTo]);

  // ── Touch swipe ─────────────────────────────────────────────────────────────
  const onTouchStart = (e: React.TouchEvent) => {
    dragStart.current = e.touches[0].clientX;
    dragDelta.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    dragDelta.current = e.touches[0].clientX - dragStart.current;
    setLiveOffset(dragDelta.current);
  };

  const onTouchEnd = () => {
    setLiveOffset(0);
    if (dragDelta.current < -60) goTo(current + 1);
    else if (dragDelta.current > 60) goTo(current - 1);
    dragDelta.current = 0;
  };

  // Attach / detach global mouse events
  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  const translateX = `calc(${-current * 100}% + ${liveOffset}px)`;
  const transition = isDragging.current ? "none" : "transform 0.45s cubic-bezier(0.4,0,0.2,1)";

  return (
    <section className="w-full bg-white py-14 px-4 select-none">
      {/* ── Header ── */}
      <div className="text-center mb-10">
        <h2 className="text-[#b83232] font-quicksand font-extrabold text-2xl md:text-3xl tracking-widest uppercase">
          VOTRE ROUTINE MAGIQUE PERSONNALISÉE
        </h2>
        <p className="mt-2 text-gray-500 font-quicksand text-xs md:text-sm tracking-[0.2em] uppercase font-medium">
          Soins experts pour illuminer, unifier et raffermir votre peau
        </p>
      </div>

      {/* ── Carousel wrapper ── */}
      <div className="max-w-7xl mx-auto relative overflow-hidden">
        {/* Track */}
        <div
          ref={trackRef}
          className="flex"
          style={{ transform: `translateX(${translateX})`, transition }}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {routines.map((routine) => (
            <div key={routine.id} className="w-full flex-shrink-0 px-2">
              <RoutineSlide routine={routine} />
            </div>
          ))}
        </div>

        {/* Arrow buttons */}
        {current > 0 && (
          <button
            onClick={() => goTo(current - 1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#b83232] hover:bg-[#b83232] hover:text-white transition-colors duration-200"
            aria-label="Précédent"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
          </button>
        )}
        {current < slideCount - 1 && (
          <button
            onClick={() => goTo(current + 1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 z-10 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#b83232] hover:bg-[#b83232] hover:text-white transition-colors duration-200"
            aria-label="Suivant"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
            </svg>
          </button>
        )}
      </div>

      {/* ── Dot indicators ── */}
      <div className="flex justify-center gap-2 mt-6">
        {routines.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-6 h-2.5 bg-[#b83232]"
                : "w-2.5 h-2.5 bg-[#e8c0c0] hover:bg-[#c97070]"
            }`}
            aria-label={`Aller à la routine ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Keyframe animation (injected globally once) ── */}
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}