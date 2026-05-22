import HeroSection from "./components/hero";
import Expertise from "./components/expertise";  
import Excelence from "./components/excelence";  
import Ensemble from "./components/ensemble";

export default function PartenairePage() {
    return (
        <main className="bg-white">    
            <HeroSection />
            <Expertise />
            <Excelence />
            <Ensemble />
        </main>
    );
}