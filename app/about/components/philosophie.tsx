// PhilosophieSection.jsx
// Drop this into your Next.js pages or components directory.
// Requires Tailwind CSS. Replace the src="" image paths with your actual assets.

export default function PhilosophieSection() {
  return (
    <section className="bg-white py-16 px-4 font-sans">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2
          className="text-5xl font-bold mb-3 text-[#be4e50] font-quicksand"
        >
          Notre Philosophie
        </h2>
        <p className="text-gray-600 text-xl tracking-wider leading-relaxed max-w-2xl mx-auto">
          Chez MAGICLEAR, la beauté naît de l&apos;équilibre parfait entre .
        </p>
        <p className="text-gray-800 font-semibold text-xl tracking-wider">
          science, douceur et respect de la peau
        </p>
      </div>

      {/* 4-column image + text grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-4 min-h-[420px]">
        {/* Col 1 – Product photo */}
        <div className="col-span-1 relative overflow-hidden bg-[#f0e8de]">
          <img
            src="/img/philosophie1.png"
            alt="Magiclear products"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Col 2 – Dark-rose text panel */}
        <div
          className="col-span-1 flex items-center justify-center px-6 py-8"
          style={{ backgroundColor: "#be4e50" }}
        >
          <p className="text-white text-lg font-light leading-relaxed">
            Chaque soin est conçu pour offrir des résultats visibles, sans
            jamais agresser, en privilégiant des formules sûres, efficaces et
            délicates.
          </p>
        </div>

        {/* Col 3 – Model portrait photo */}
        <div className="col-span-1 relative overflow-hidden bg-[#fdf8f3]">
          <img
            src="/img/philosophie2.png"
            alt="Glowing skin"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Col 4 – Dark-rose text panel */}
        <div
          className="col-span-1 flex items-center justify-center px-6 py-8"
          style={{ backgroundColor: "#be4e50" }}
        >
          <p className="text-white text-lg font-light leading-relaxed">
            Nous croyons qu&apos;une peau lumineuse est avant tout une peau
            respectée.
          </p>
        </div>
      </div>

      {/* Bottom CTA block */}
      <div className="text-center mt-14 relative">
        {/* Decorative sparkles */}
        <Sparkle className="absolute left-8 top-0 text-[#be4e50] w-20 h-20" />
        <Sparkle className="absolute right-8 top-0 text-[#be4e50] w-18 h-18" />
        <Sparkle className="absolute left-1/4 bottom-0 text-[#be4e50] w-12 h-12" />
        {/* <Sparkle className="absolute right-1/4 bottom-0 text-[#be4e50] w-12 h-12" /> */}

        {/* Pill label */}
        <div className="inline-block border border-[#be4e50] rounded-full px-6 py-1.5 mb-6">
          <span className="text-lg  tracking-[0.3em] text-gray-900 font-medium uppercase ">
            C&apos;est pourquoi MAGICLEAR
          </span>
        </div>

        {/* Mission statement */}
        <p
          className="text-2xl md:text-3xl font-quicksand font-bold text-gray-800 max-w-4xl mx-auto leading-snug"
        >
          S&apos;engage à révéler l&apos;éclat naturel de chaque peau,
          <br />
          avec exigence, précision et bienveillance.
        </p>

        {/* Bottom row of sparkles */}
        <div className="flex justify-between max-w-3xl mx-auto mt-8 pointer-events-none">
          <Sparkle className="text-[#be4e50] w-7 h-7" />
          <Sparkle className="text-[#be4e50] w-4 h-4" />
          <Sparkle className="text-[#be4e50] w-20 h-20" />
          <Sparkle className="text-[#be4e50] w-12 h-12" />
        </div>
      </div>
    </section>
  );
}

// Inline 4-point star sparkle SVG (no external dep needed)
function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
    </svg>
  );
}
