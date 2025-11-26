// app/hero.tsx  (or components/Hero.tsx)

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-sky-400 via-sky-500 to-cyan-600 -top-15">
      {/* Background Image - Wind turbines under clear sky */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/wind-turbines-hero.jpg" // Fallback to your original image
          className="object-cover object-center w-full h-full opacity-60"
        >
          <source
            src="/turbine.mp4" // Local file in /public/videos
            type="video/mp4"
          />
          <source
            src="https://videos.pexels.com/video-files/12653246/12653246-hd_1920_1080_30fps.mp4" // CDN fallback (Pexels royalty-free)
            type="video/mp4"
          />
          {/* Fallback text if video fails */}
          Your browser does not support the video tag.
          <a href="/wind-turbines-hero.jpg">View static image</a>.
        </video>
        {/* Dark linear overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Optional subtle top light overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-white/10 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-2xl">
          WELCOME TO THE <span className="text-cyan-200">REC REGISTRY</span>{" "}
          SYSTEM
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-lg md:text-xl lg:text-2xl font-light text-cyan-50 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
          This system facilitates the registration and creation of Renewable
          Energy Certificates
          <br className="hidden sm:block" />
          for Small-Scale Energy Producers.
        </p>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link
            href="/about-rec"
            className="px-10 py-5 bg-white text-sky-600 font-bold text-lg rounded-full shadow-2xl hover:shadow-3xl hover:bg-cyan-50 transform hover:scale-105 transition-all duration-300"
          >
            About REC
          </Link>

          <Link
            href="/apply"
            className="px-10 py-5 bg-sky-700/90 backdrop-blur-md border-2 border-white/40 text-white font-bold text-lg rounded-full shadow-2xl hover:bg-sky-600 hover:border-white transform hover:scale-105 transition-all duration-300"
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-10 h-10 text-white/80"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
