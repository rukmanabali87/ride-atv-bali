import ATVGallery from "./components/ATVGallery";
import HeroSection from "./components/HeroSection";
import PackagesSection from "./components/PackagesSection";
import WhyChooseUs from "./components/WhyChooseUs";

export default function Home() {
    return (
        <>
            <HeroSection />
            <PackagesSection />
            <WhyChooseUs />
            <ATVGallery/>
        </>
    );
}
