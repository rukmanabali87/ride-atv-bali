import ATVGallery from "./components/ATVGallery";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import PackagesSection from "./components/PackagesSection";
import WhyChooseUs from "./components/WhyChooseUs";

export default function Home() {
    return (
        <>
            <HeroSection />
            <PackagesSection />
            <WhyChooseUs />
            <ATVGallery/>
            <HowItWorks/>
        </>
    );
}
