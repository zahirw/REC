import Hero from "./components/organism/HeroSection.oranism";
import AboutSection from "./components/organism/AboutSection.organism";

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <AboutSection />
    </main>
  );
}
