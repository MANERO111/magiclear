import HeroSection from "./components/hero";
import BrandHero from "./components/naissance";
import BrandStoryHero from "./components/years";
import Culture from "./components/culture";
import Mission from "./components/mission";
import Philosophie from "./components/philosophie";
export default function AproposPage() {
    return (
        <main className="bg-white">
            <HeroSection />
            <BrandHero />
            <BrandStoryHero />
            <Culture />
            <Mission />
            <Philosophie />
        </main>
    );
}