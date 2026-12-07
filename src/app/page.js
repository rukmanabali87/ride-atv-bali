import ATVGallery from "./components/ATVGallery";
import CustomerReviews from "./components/CustomerReviews";
import FAQ from "./components/FAQ";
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
            <CustomerReviews/>
            <FAQ/>
        </>
    );
}
