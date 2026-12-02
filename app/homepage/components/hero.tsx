"use client";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { Quicksand } from "next/font/google";

// Initialize Quicksand font
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand", // Create a CSS variable
  display: "swap",
});

const slides = [
  {
    id: 1,
    headline: "La différence\nest claire",
    cta: "L'éclat commence ici",
    bgColor: "bg-white",
    imageSrc: "/img/layer1.png",
    imageAlt: "Magiclear dermatologists with skincare products",
    url : "/about"
  },
  {
    id: 2,
    headline: "La Solution Magic \npour une peau clear",
    cta: "Ose la magie Magiclear",
    bgColor: "bg-[#fdf8f6]",
    imageSrc: "/img/layer2.png",
    imageAlt: "Magiclear skincare products",
    url : "/routine_magic"
  },
  {
    id: 3,
    headline: "SERUM CLARIFIANT",
    subHeadline: "Action rapide, éclat visible \n Le sérum qui agit dès les premiers jours.",
    cta: "L’éclat commence ici",
    bgColor: "bg-[#f9f5f0]",
    imageSrc: "/img/layer3.png",
    imageAlt: "Magiclear results",
    url : "/routine_magic"
  },
  {
    id: 4,
    headline: "La pureté des Eaux Alpines au service de votre peau",
    subHeadline: "Formulée avec des actifs dermatologiques puissants et une \n eau d’origine alpine, Magiclear révèle une peau nette, \n uniforme et éclatante jour après jour.",
    cta: "L’éclat commence ici",
    bgColor: "bg-white",
    imageSrc: "/img/layer4.png",
    imageAlt: "Swiss expertise skincare",
    url : "/expert"
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = slides.length;

  const goTo = useCallback(
    (index: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 600);
    },
    [animating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % total, "right");
  }, [current, total, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + total) % total, "left");
  }, [current, total, goTo]);

  useEffect(() => {
    timerRef.current = setInterval(next, 1000000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 10000);
  }, [next]);

  const handlePrev = () => {
    prev();
    resetTimer();
  };

  const handleNext = () => {
    next();
    resetTimer();
  };

  const handleDot = (i: number) => {
    if (i === current) return;
    goTo(i, i > current ? "right" : "left");
    resetTimer();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setTouchDelta(0);
    setIsDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    setTouchDelta(e.touches[0].clientX - touchStart);
  };

  const onTouchEnd = () => {
    setIsDragging(false);
    if (Math.abs(touchDelta) > 50) {
      if (touchDelta < 0) handleNext();
      else handlePrev();
    }
    setTouchStart(null);
    setTouchDelta(0);
  };

  const slide = slides[current];

  const outgoing =
    direction === "right"
      ? "animate-slide-out-left"
      : "animate-slide-out-right";
  const incoming =
    direction === "right"
      ? "animate-slide-in-right"
      : "animate-slide-in-left";

  return (
    <>
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(60px); opacity: 0; }
          to   { transform: translateX(0);   opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-60px); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        @keyframes slideOutLeft {
          from { transform: translateX(0);    opacity: 1; }
          to   { transform: translateX(-60px); opacity: 0; }
        }
        @keyframes slideOutRight {
          from { transform: translateX(0);   opacity: 1; }
          to   { transform: translateX(60px); opacity: 0; }
        }
        @keyframes fadeUp {
          from { transform: translateY(18px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(1.06); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }

        .animate-slide-in-right  { animation: slideInRight 0.6s cubic-bezier(.22,.68,0,1.2) both; }
        .animate-slide-in-left   { animation: slideInLeft  0.6s cubic-bezier(.22,.68,0,1.2) both; }
        .animate-slide-out-left  { animation: slideOutLeft  0.55s cubic-bezier(.4,0,.6,1) both; }
        .animate-slide-out-right { animation: slideOutRight 0.55s cubic-bezier(.4,0,.6,1) both; }
        .animate-fade-up         { animation: fadeUp 0.7s 0.35s cubic-bezier(.22,.68,0,1.2) both; }
        .animate-fade-up-delay   { animation: fadeUp 0.7s 0.5s cubic-bezier(.22,.68,0,1.2) both; }
        .animate-scale-in        { animation: scaleIn 0.7s 0.2s cubic-bezier(.22,.68,0,1.2) both; }
        .animate-progress        { animation: progressBar 10s linear both; }
      `}</style>

      <section
        className={`relative w-full overflow-hidden bg-white select-none ${quicksand.variable}`}
        style={{ height: "clamp(300px, 65vw, 800px)" }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Slide image layer */}
        <div
          key={`img-${current}`}
          className={`absolute inset-0 w-full h-full ${animating ? outgoing : "animate-scale-in"}`}
        >
          <div
            className="w-full h-full flex items-center justify-center"
            aria-label={slide.imageAlt}
          >
            <img src={slide.imageSrc} alt={slide.imageAlt} className="h-full w-full object-cover object-center" />
          </div>

          {/* Subtle left vignette for text legibility */}
          <div
            className="absolute inset-0 to-transparent pointer-events-none"
            style={{
              background: 'linear-gradient(40deg,rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 50%)'
            }}
          />
        </div>

        {/* Text content */}
        <div
          key={`text-${current}`}
          className={`absolute bottom-10 left-10 flex flex-col justify-end pb-12 pl-10 md:pl-16 z-10 max-w-md md:max-w-5xl ${animating ? outgoing : ""}`}
        >
          <h1
            className="leading-[1.05] mb-6 animate-fade-up whitespace-pre-line"
            style={{ 
              fontSize: "clamp(1.3rem, 4vw, 4.4rem)", 
              fontWeight: 500,
              fontFamily: "var(--font-quicksand), sans-serif",
              color: "#be4e50"
            }}
          >
            {slide.headline}
          </h1>
            {slide.subHeadline ? 
              <h3
              className="leading-[1.05] mb-6 animate-fade-up whitespace-pre-line"
              style={{
                fontSize: "clamp(0.2rem, 4vw, 1rem)",
                fontWeight: 500,
                fontFamily: "var(--font-quicksand), sans-serif",
                color: "black"
              }}
            >
              {slide.subHeadline}
            </h3> :
              null
            }
          <a
            href={slide.url}
            className="animate-fade-up-delay inline-flex items-center gap-2 border bg-[#be4e50] text-white md:text-md text-xs tracking-[0.18em] uppercase px-4 py-3 w-fit hover:bg-white hover:text-[#be4e50] transition-all duration-300 group"
            style={{ fontFamily: "var(--font-quicksand), sans-serif" }}
          >
            {slide.cta}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Arrow buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full border border-gray-300 bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:border-[#c0392b] hover:text-[#c0392b] transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          aria-label="Précédent"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-11 md:h-11 rounded-full border border-gray-300 bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:border-[#c0392b] hover:text-[#c0392b] transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
          aria-label="Suivant"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => handleDot(i)}
              aria-label={`Slide ${i + 1}`}
              className={`transition-all duration-300 ${
                i === current
                  ? "w-6 h-6 bg-gray-300/10 border border-[#be4e50]"
                  : "w-2 h-2 bg-[#be4e50] hover:bg-gray-500"
              }`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gray-100 z-20">
          <div
            key={`progress-${current}`}
            className="h-full bg-[#c0392b] animate-progress"
          />
        </div>
      </section>
    </>
  );
}