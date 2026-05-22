"use client";

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        {/* Replace src with your actual video path */}
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/img/apropos_hero.png" // fallback image
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          {/* Fallback image if video not supported */}
          <img
            src="/img/apropos_hero.png"
            alt="Mountain landscape at sunset"
            className="w-full h-full object-cover"
          />
        </video>

        {/* Dark overlay gradient — mirrors the deep blue tones in the screenshot */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/20 to-transparent" />
      </div>

      {/* Play button overlay (shown when video is paused / as decoration) */}
      <PlayButton />

      {/* Optional: hero text content */}
      {/* Uncomment and customise as needed
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-thin tracking-[0.2em] text-white/90 uppercase mb-4">
          Above the Clouds
        </h1>
        <p className="text-sm md:text-base tracking-widest text-white/50 uppercase">
          Explore the peaks
        </p>
      </div>
      */}
    </section>
  );
}

/* ─── Play / Pause button ──────────────────────────────────────────────────── */

function PlayButton() {
  const handleClick = () => {
    const video = document.querySelector("video");
    if (!video) return;
    video.paused ? video.play() : video.pause();
    // Toggle visibility of the overlay icon via a class
    const btn = document.getElementById("play-overlay");
    if (btn) btn.classList.toggle("opacity-0", !video.paused);
  };

  return (
    <button
      id="play-overlay"
      onClick={handleClick}
      aria-label="Play video"
      className="
        absolute inset-0 flex items-center justify-center
        group transition-opacity duration-500
      "
    >
      {/* Frosted-glass circle */}
      <span
        className="
          flex items-center justify-center
          w-16 h-16 rounded-full
          bg-white/20 backdrop-blur-sm border border-white/30
          group-hover:bg-white/30 group-hover:scale-110
          transition-all duration-300 ease-out
          shadow-[0_0_40px_rgba(255,255,255,0.15)]
        "
      >
        {/* Triangle */}
        <svg
          className="w-6 h-6 text-white translate-x-0.5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}