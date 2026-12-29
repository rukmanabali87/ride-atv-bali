import Link from "next/link";
import { notFound } from "next/navigation";
import {
    FaStar,
    FaCheckCircle,
    FaRegClock,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { packages } from "../../data/packages";
import { productPricing } from "../../data/pricing";
import CustomerReviews from "@/app/components/CustomerReviews";
import FAQ from "@/app/components/FAQ";
import ProductGallery from "@/app/components/ProductGallery";
import BookingWidget from "@/app/components/BookingWidget";

export function generateStaticParams() {
    return packages.map((item) => ({
        slug: item.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const item = packages.find((pkg) => pkg.slug === slug);

    if (!item) {
        return {
            title: "Package Not Found",
        };
    }

    return {
        title: item.title,
        description: item.description,
        alternates: {
            canonical: `/packages/${item.slug}`,
        },
        openGraph: {
            title: `${item.title} | Ride ATV Bali`,
            description: item.description,
            url: `https://rideatvbali.com/packages/${item.slug}`,
            images: [item.image],
            type: "website",
        },
    };
}

export default async function PackageDetailPage({ params }) {
    const { slug } = await params;

    const item = packages.find((pkg) => pkg.slug === slug);

    if (!item) {
        notFound();
    }

    const pricing = productPricing[item.slug] || {
        currency: "IDR",
        options: [],
    };

    const allPrices = pricing.options.flatMap((opt) =>
        (opt.prices || []).map((p) => p.price)
    );
    const lowPrice = allPrices.length ? Math.min(...allPrices) : item.singlePrice || 500000;

    const productSchema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: item.title,
        description: item.longDescription || item.description,
        image: (item.images || [item.image]).map(
            (img) => `https://rideatvbali.com${img}`
        ),
        brand: {
            "@type": "Brand",
            name: "Ride ATV Bali",
        },
        offers: {
            "@type": "AggregateOffer",
            url: `https://rideatvbali.com/packages/${item.slug}`,
            priceCurrency: pricing.currency || "IDR",
            lowPrice,
            highPrice: item.tandemPrice || 700000,
            offerCount: pricing.options.length || 2,
            availability: "https://schema.org/InStock",
        },
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://rideatvbali.com",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Packages",
                item: "https://rideatvbali.com/packages",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: item.title,
                item: `https://rideatvbali.com/packages/${item.slug}`,
            },
        ],
    };

    return (
        <main className="min-h-screen bg-[#fbf9f6] pt-[120px] pb-16 lg:pt-[140px] lg:pb-16">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify([productSchema, breadcrumbSchema]),
                }}
            />

            <div className="max-w-[1150px] mx-auto px-6 lg:px-10">
                {/* Breadcrumb */}
                <nav
                    aria-label="Breadcrumb"
                    className="text-sm text-[#777168] mb-8"
                >
                    <Link href="/" className="hover:text-[#34734c]">
                        Home
                    </Link>
                    {" / "}
                    <Link href="/packages" className="hover:text-[#34734c]">
                        Packages
                    </Link>
                    {" / "}
                    <span className="text-[#34734c] font-medium">
                        {item.title}
                    </span>
                </nav>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Image */}
                    <ProductGallery images={item.images} title={item.title} />

                    {/* Information */}
                    <div>
                        <span className="inline-block bg-[#e8efe6] text-[#34734c] text-xs font-bold px-4 py-2 rounded-full mb-4">
                            {item.badge}
                        </span>

                        <h1 className="text-[#201f19] text-3xl lg:text-4xl font-extrabold leading-tight">
                            {item.title}
                        </h1>

                        {/* Location, Duration & Optional Rating */}
                        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#514940]">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-white px-3.5 py-1.5">
                                <FaMapMarkerAlt className="text-[#34734c]" />
                                {item.location}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-white px-3.5 py-1.5">
                                <FaRegClock className="text-[#34734c]" />
                                {item.duration}
                            </span>

                            {item.rating && item.reviews ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e2da] bg-white px-3.5 py-1.5">
                                    <FaStar className="text-[#e5a52e]" />
                                    <strong>{item.rating}</strong>
                                    <span className="text-[#777168]">
                                        ({item.reviews} reviews)
                                    </span>
                                </span>
                            ) : null}
                        </div>

                        <p className="text-[#625e55] leading-relaxed mt-6">
                            {item.longDescription}
                        </p>

                        {/* Arrival & Hotel Transfer Options */}
                        <div className="mt-6 rounded-2xl border border-[#e3e8df] bg-white p-4 sm:p-5">
                            <h2 className="font-bold text-sm text-[#201f19]">
                                Arrival &amp; Hotel Pickup Options
                            </h2>

                            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
                                <div className="rounded-xl border border-[#eae6e0] bg-[#fbfaf8] p-3">
                                    <p className="font-bold text-[#201f19]">
                                        1. Self-Arrival (Datang Sendiri)
                                    </p>
                                    <p className="mt-1 text-[#625e55] leading-relaxed">
                                        Meet directly at basecamp —{" "}
                                        <strong className="text-[#34734c]">
                                            Free (IDR 0)
                                        </strong>
                                        . Google Maps pin sent upon booking.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#dce6dc] bg-[#f4f8f3] p-3">
                                    <p className="font-bold text-[#201f19]">
                                        2. With Hotel Pickup &amp; Drop-Off
                                    </p>
                                    <p className="mt-1 text-[#625e55] leading-relaxed">
                                        Private AC car round-trip —{" "}
                                        <strong className="text-[#34734c]">
                                            +IDR 350.000 / car
                                        </strong>{" "}
                                        (fits 1–6 guests).
                                    </p>
                                </div>
                            </div>

                            {item.transfer && (
                                <p className="mt-3 text-xs leading-relaxed text-[#777168]">
                                    {item.transfer}
                                </p>
                            )}
                        </div>

                        {/* Booking Widget */}
                        <BookingWidget product={item} pricing={pricing} />
                    </div>
                </div>

                {/* Session Times */}
                {item.sessions?.length > 0 && (
                    <section className="mt-14">
                        <h2 className="text-2xl font-bold text-[#201f19] mb-5">
                            Daily Session Start Times
                        </h2>

                        <div className="flex flex-wrap gap-3">
                            {item.sessions.map((time) => (
                                <span
                                    key={time}
                                    className="flex items-center gap-2 bg-white border border-[#eae6e0] rounded-full px-4 py-2 text-sm text-[#514940]"
                                >
                                    <FaRegClock className="text-[#34734c]" />
                                    {time}
                                </span>
                            ))}
                        </div>
                    </section>
                )}

                {/* What's Included */}
                <section className="mt-12">
                    <h2 className="text-2xl font-bold text-[#201f19] mb-5">
                        What&apos;s Included in Your Ticket
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {item.includes.map((feature) => (
                            <div
                                key={feature}
                                className="flex items-start gap-3 rounded-xl border border-[#ebe7df] bg-white p-4 text-sm text-[#514940]"
                            >
                                <FaCheckCircle className="text-[#34734c] mt-0.5 shrink-0" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Track Highlights */}
                <section className="mt-12">
                    <h2 className="text-2xl font-bold text-[#201f19] mb-5">
                        Track Highlights
                    </h2>

                    <div className="flex flex-wrap gap-3">
                        {item.highlights.map((highlight) => (
                            <span
                                key={highlight}
                                className="bg-[#e8efe6] text-[#285c3c] font-medium px-4 py-2 rounded-full text-sm"
                            >
                                {highlight}
                            </span>
                        ))}
                    </div>
                </section>
            </div>

            <CustomerReviews />

            <FAQ />
        </main>
    );
}
