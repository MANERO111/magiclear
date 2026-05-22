"use client";

import React from "react";
import Image from "next/image";

// ─── Icons ────────────────────────────────────────────────────────────────────
const ScienceIcon = () => (
   <Image src="/img/science.png" alt="Science" width={35} height={35} />
);

const PureteIcon = () => (
 <Image src="/img/purete.png" alt="Beaute" width={35} height={35} />
);

const DouceurIcon = () => (
 <Image src="/img/douceur.png" alt="Douceur" width={35} height={35} />
);

const SecuriteIcon = () => (
 <Image src="/img/security.png" alt="Securite" width={35} height={35} />
);

// ─── Ticker items ─────────────────────────────────────────────────────────────
const tickerItems = [
  { label: "SCIENCE",   Icon: ScienceIcon  },
  { label: "PURETÉ",    Icon: PureteIcon   },
  { label: "DOUCEUR",   Icon: DouceurIcon  },
  { label: "SÉCURITÉ",  Icon: SecuriteIcon },
];

// Duplicate enough times so the loop is seamless
const repeated = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

// ─── Ticker Bar ───────────────────────────────────────────────────────────────
function TickerBar({ direction = "left" }: { direction?: "left" | "right" }) {
  const animClass = direction === "left" ? "ticker-left" : "ticker-right";
  return (
    <div className="bg-[#be4e50] overflow-hidden py-3">
      <div className={`flex gap-0 whitespace-nowrap ${animClass}`}>
        {repeated.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 text-white font-bold tracking-[0.2em] text-sm uppercase px-8"
          >
            <item.Icon />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function MagicClearBrand() {
  return (
    <section className="w-full bg-white mb-40 overflow-hidden">
      {/* Top ticker — scrolls left */}
      <div className="rotate-2 py-7">
        
      <TickerBar direction="left" />
      </div>
        <br />
      {/* Hero content */}
      <div className="relative bg-[#f6e6e6] flex items-stretch min-h-[420px]">

        {/* Left text */}
        <div className="flex-1 flex items-center justify-center px-10 py-12">
          <h2 className="text-[#be4e50] font-quicksand font-bold text-3xl md:text-4xl leading-snug tracking-wide uppercase max-w-md">
            NOUS CROYONS EN<br />
            LA FORCE D'UNE PEAU<br />
            CLAIRE, UNIFORME ET<br />
            LUMINEUSE.
          </h2>
        </div>

        {/* Center image — overlaps both sides */}
        <div className="relative flex-shrink-0 flex items-end justify-center w-[360px] md:w-[420px] z-10">
          {/* Pink soft glow behind image */}
          <div className="absolute inset-x-0 top-0 bottom-0 bg-[#f5d8d8] opacity-40 rounded-full blur-3xl scale-90 pointer-events-none" />
          <img
            src="/img/bar.png"   /* ← replace with your photo */
            alt="Trio de femmes MagicClear"
            className="relative w-full h-full object-cover object-top"
            style={{ maxHeight: 460 }}
          />
        </div>

        {/* Right text */}
        <div className="flex-1 flex items-center justify-center px-10 py-12">
          <p className="text-gray-700 font-quicksand text-sm md:text-xl leading-relaxed max-w-sm">
            Enrichis en <strong className="text-[#be4e50]">antioxydants</strong> et formulés avec des actifs
            dermatologiques et de l'eau alpine,{" "}
            <strong className="text-[#be4e50]">
              les soins MAGICLEAR ciblent les taches, unifient le teint et révèlent un
              éclat lumineux
            </strong>{" "}
            jour après jour.
          </p>
        </div>
      </div>
        <br />
      {/* Bottom ticker — scrolls right */}
      <div className="-rotate-3 py-12">
      <TickerBar direction="right" />
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes scrollLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .ticker-left {
          animation: scrollLeft 18s linear infinite;
          width: max-content;
        }
        .ticker-right {
          animation: scrollRight 18s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  );
}