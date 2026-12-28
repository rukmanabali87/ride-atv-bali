import ATVGallery from "./components/ATVGallery";
import CustomerReviews from "./components/CustomerReviews";
import FAQ from "./components/FAQ";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import PackagesSection from "./components/PackagesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import faqs from "./data/faqs";

export default function Home() {
    const travelAgencySchema = {
        "@context": "https://schema.org",
        "@type": "TravelAgency",
        name: "Ride ATV Bali",
        url: "https://rideatvbali.com",
        logo: "https://rideatvbali.com/images/logo-ride-atv-bali.png",
        image: "https://rideatvbali.com/images/atv/atv-jungle-hero.jpg",
        description:
            "Curated Bali ATV and quad bike off-road adventures across Ubud, Silakarang, Singapadu, Payangan, and Bongkasa.",
        telephone: "+62-822-3308-3081",
        email: "info@rideatvbali.com",
        priceRange: "IDR 350,000 - IDR 700,000",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Ubud, Gianyar",
            addressRegion: "Bali",
            addressCountry: "ID",
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                ],
                opens: "08:00",
                closes: "17:00",
            },
        ],
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify([travelAgencySchema, faqSchema]),
                }}
            />
            <HeroSection />
            <PackagesSection />
            <WhyChooseUs />
            <ATVGallery />
            <HowItWorks />
            <CustomerReviews />
            <FAQ />
        </>
    );
}
