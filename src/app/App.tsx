import { LandingSection } from "./components/LandingSection";
import { PosterGrid } from "./components/PosterGrid";
import { FooterSection } from "./components/FooterSection";

export default function App() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden bg-[var(--ink-black)]">
      <LandingSection />
      <PosterGrid />
      <FooterSection />
    </div>
  );
}