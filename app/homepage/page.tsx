import HeroCarousel from "./components/hero";
import ProductTabs from "./components/product-tabs";
import MagicClearSection from "./components/why";
import RoutineSection from "./components/routine";
import MagicClearBrand from "./components/rubon_section";
import MagicClearExperts from "./components/expert";
import Soleil from "./components/soleil";
import ReviewSection from "./components/experience";

export default function Homepage() {
    return (
        <main className="w-full bg-white">
            <HeroCarousel />
            <ProductTabs />
            <MagicClearSection />
            <RoutineSection />
            <MagicClearBrand />
            <MagicClearExperts />
            <Soleil />
            <ReviewSection />
        </main>
    );
}