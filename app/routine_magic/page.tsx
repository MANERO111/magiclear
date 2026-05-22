import Hero from "./components/hero";
import ProductsSection from "./components/hygiene";
import AntiTacheSection from "./components/anti_tache";
import AntiAgeSection from "./components/anti_age";
import ProtectionSection from "./components/protection";

export default function RoutineMagicPage() {
    return (
        <main className="bg-white">    
            <Hero />
            <ProductsSection />
            <AntiTacheSection />
            <AntiAgeSection />
            <ProtectionSection />
        </main>
    );
}