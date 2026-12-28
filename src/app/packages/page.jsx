import { packages } from "../data/packages";
import PackagesCatalog from "../components/PackagesCatalog";
import CustomerReviews from "../components/CustomerReviews";
import FAQ from "../components/FAQ";

export const metadata = {
    title: "Bali ATV Packages & Ubud Quad Bike Prices",
    description:
        "Compare 6 top-rated Bali ATV & Ubud quad bike packages: Gorilla Cave, Dragon Cave, Silakarang, Payangan, and Bongkasa tracks. Single ATV from IDR 500k, Tandem IDR 700k for 2 riders.",
    alternates: {
        canonical: "/packages",
    },
    openGraph: {
        title: "Bali ATV Packages & Ubud Quad Bike Prices | Ride ATV Bali",
        description:
            "Book Bali's best ATV trails near Ubud—Gorilla Cave, Dragon Cave, waterfalls, rice fields & mud tracks. Helmet, boots, guide, shower & lunch included.",
        url: "https://rideatvbali.com/packages",
        images: ["/images/atv/atv-jungle-hero.jpg"],
        type: "website",
    },
};

export default function PackagesPage() {
    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Bali ATV & Ubud Quad Bike Adventure Packages",
        itemListElement: packages.map((pkg, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `https://rideatvbali.com/packages/${pkg.slug}`,
            name: pkg.title,
        })),
    };

    return (
        <main className="min-h-screen bg-[#fbf9f6]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(itemListSchema),
                }}
            />

            {/* PAGE HERO */}
            <section className="px-5 pb-12 pt-36 sm:pt-40 lg:pb-16">
                <div className="mx-auto max-w-7xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2 text-[11px] font-bold tracking-[2px] text-[#34734c]">
                        EXPLORE OUR PACKAGES
                    </span>

                    <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#201f19] sm:text-5xl lg:text-6xl">
                        Find Your Perfect
                        <span className="text-[#34734c]"> Bali ATV Adventure.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#514940] sm:text-base">
                        Compare 6 authentic Ubud &amp; Gianyar quad bike tracks—from the
                        famous Gorilla Face Cave and Dragon Cave to private jungle
                        waterfalls, rice terraces, and infinity pool packages.
                    </p>
                </div>
            </section>

            <PackagesCatalog />

            <CustomerReviews />

            <FAQ />
        </main>
    );
}
