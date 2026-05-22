import Image from "next/image";



const cards = [
  {
    Icon: <Image src="/img/why1.png" alt="Face" width={70} height={70} />,
    title: "RÉSULTATS VISIBLES",
    description: "Une peau plus lumineuse et unifiée dès les premiers jours",
  },
  {
    Icon: <Image src="/img/why2.png" alt="Swiss" width={70} height={70} />,
    title: (
      <>
        INNOVATION
        <br />
        SUISSE
      </>
    ),
    description: "Des formules expertes conçues \n pour révéler l'éclat de la peau",
  },
  {
    Icon: <Image src="/img/why3.png" alt="Check" width={70} height={70} />,
    title: (
      <>
        SOINS
        <br />
        PERSONNALISÉS
      </>
    ),
    description:
      "Des solutions testées \n dermatologiquement et adaptées à \n chaque type de peau pour des \n résultats rapides et durables",
  },
];

export default function MagicClearSection() {
  return (
    <section className="w-full bg-white py-14 px-4">
      {/* Title */}
      <h2 className="text-center text-[#c0392b] font-quicksand font-bold text-3xl md:text-4xl tracking-widest uppercase mb-10">
        Pourquoi MagicClear fait la différence&nbsp;?
      </h2>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative bg-[#fff6f6] rounded-xl pt-8 pb-8 px-6  flex flex-col items-center text-center"
          >
            {/* Top red bar */}
            <div className="absolute top-0 left-0 right-0 w-full h-[5px] bg-[#c0392b] rounded-full" />

            {/* Icon circle */}
            <div className="w-30 h-30 rounded-full bg-white flex items-center justify-center mb-16 shadow-sm">
              {card.Icon}
            </div>

            {/* Title */}
            <h3 className="text-[#c0392b] font-quicksand font-bold text-3xl tracking-widest uppercase whitespace-pre-line">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-lg  whitespace-pre-line">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}