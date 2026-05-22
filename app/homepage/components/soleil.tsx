import Image from "next/image";

export default function Soleil() {
  return (
    <div className="relative w-full  mx-auto h-[400px] md:h-[600px] overflow-hidden mt-10">
      {/* Background Image using Next.js Image Component */}
      <Image 
        src="/img/soleil.png" 
        alt="Le Soleil sous Contrôle" 
        fill 
        priority
        className="object-cover object-left md:object-center"
      />
      
      {/* Absolute Overlay Container for Text */}
      <div className="absolute inset-0 flex flex-col mb-10 items-end justify-center px-8 pr-12 md:pr-32 text-white">
        <div className="max-w-3xl text-right">
          {/* Main Title */}
          <h2 className="text-3xl md:text-7xl font-quicksand font-bold uppercase  leading-tight mb-3">
            Le soleil sous <br />
            contrôle
          </h2>
          
          {/* Subtitle */}
          <p className="text-lg md:text-2xl font-quicksand font-semibold tracking-wide opacity-90 leading-relaxed">
            Préserver la jeunesse <br />
            & révéler l’éclat
          </p>
        </div>
      </div>
    </div>
  );
}