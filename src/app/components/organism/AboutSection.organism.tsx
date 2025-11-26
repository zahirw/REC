// components/AboutSection.tsx

import Image from "next/image";
// import { ArrowRight } from "lucide-react"; // only keeping ArrowRight for CTA (optional)

export default function AboutSection() {
  return (
    <section
      id="about-rec"
      className="py-24 lg:py-32 bg-linear-to-b from-white to-sky-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-2 bg-sky-100 text-sky-700 font-semibold rounded-full text-sm tracking-wider mb-6">
            ABOUT RENEWABLE ENERGY CERTIFICATES
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
            Powering a Cleaner
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-cyan-600">
              Greener Tomorrow
            </span>
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The REC Registry System enables small-scale renewable energy
            producers to register, verify, and trade Renewable Energy
            Certificates — turning clean energy into real value.
          </p>
        </div>

        {/* Feature Cards with Inline SVGs */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            {
              title: "100% Renewable",
              desc: "Every certificate represents verified clean energy from solar, wind, hydro & more",
              svg: (
                <svg viewBox="0 0 64 64" className="w-10 h-10">
                  <path
                    d="M32 8 L40 24 L56 24 L44 36 L48 52 L32 44 L16 52 L20 36 L8 24 L24 24 Z"
                    fill="#f0fdfa"
                  />
                  <path
                    d="M32 12 L38 26 L52 26 L40 38 L44 52 L32 44 L20 52 L24 38 L12 26 L26 26 Z"
                    fill="#14b8a6"
                  />
                  <circle cx="32" cy="32" r="10" fill="#f0fdfa" />
                </svg>
              ),
            },
            {
              title: "Instant Verification",
              desc: "Blockchain-backed transparency ensures every REC is authentic and unique",
              svg: (
                <svg viewBox="0 0 64 64" className="w-10 h-10">
                  <rect
                    x="16"
                    y="16"
                    width="32"
                    height="32"
                    rx="8"
                    fill="#ecfeff"
                    stroke="#06b6d4"
                    strokeWidth="3"
                  />
                  <path
                    d="M24 32 L28 36 L36 28"
                    stroke="#0891b2"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="44" cy="20" r="6" fill="#06b6d4" />
                  <circle cx="20" cy="44" r="6" fill="#06b6d4" />
                </svg>
              ),
            },
            {
              title: "Global Compliance",
              desc: "Meet international renewable standards and support carbon-neutral goals",
              svg: (
                <svg viewBox="0 0 64 64" className="w-10 h-10">
                  <circle
                    cx="32"
                    cy="32"
                    r="24"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="4"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="16"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="3"
                  />
                  <path
                    d="M32 8 A24 24 0 0 1 32 56"
                    stroke="#22d3ee"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    d="M8 32 A24 24 0 0 1 56 32"
                    stroke="#22d3ee"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle cx="32" cy="32" r="6" fill="#ecfeff" />
                </svg>
              ),
            },
            {
              title: "Secure & Trusted",
              desc: "Bank-grade security protects your generation data and certificate ownership",
              svg: (
                <svg viewBox="0 0 64 64" className="w-10 h-10">
                  <path
                    d="M32 12 L48 20 L48 32 C48 44 40 52 32 56 C24 52 16 44 16 32 L16 20 Z"
                    fill="#ecfeff"
                    stroke="#0891b2"
                    strokeWidth="3"
                  />
                  <circle cx="32" cy="32" r="8" fill="#06b6d4" />
                  <path
                    d="M28 32 L30 34 L36 28"
                    stroke="#ecfeff"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-sky-100"
            >
              <div className="w-16 h-16 bg-linear-to-br from-sky-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                {item.svg}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition">
                <svg
                  className="w-10 h-10 text-blue/80 -rotate-90"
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
            </div>
          ))}
        </div>

        {/* Final CTA Banner */}
        <div className="bg-linear-to-r from-sky-600 to-cyan-700 rounded-3xl p-12 lg:p-16 text-white text-center relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Small-Scale Producers Are the Future
            </h3>
            <p className="text-xl text-cyan-100 leading-relaxed mb-10">
              From rooftop solar panels to community wind turbines — every
              kilowatt-hour counts.
              <br />
              Join thousands of producers already monetizing their clean energy.
            </p>
            <a
              href="/apply"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-sky-600 font-bold text-lg rounded-full shadow-2xl hover:shadow-3xl hover:bg-cyan-50 transform hover:scale-105 transition-all duration-300"
            >
              Start Earning RECs Today
              {/* <ArrowRight className="w-6 h-6" /> */}
              <svg
                className="w-10 h-10 text-blue/80 -rotate-90"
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
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
