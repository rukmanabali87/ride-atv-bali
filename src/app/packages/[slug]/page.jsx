import Link from "next/link";
import { notFound } from "next/navigation";
import { FaStar, FaCheckCircle, FaRegClock } from "react-icons/fa";
import { packages } from "../../data/packages";
import { productPricing } from "../../data/pricing";
import CustomerReviews from "@/app/components/CustomerReviews";
import FAQ from "@/app/components/FAQ";
import ProductGallery from "@/app/components/ProductGallery";
import BookingWidget from "@/app/components/BookingWidget";

// Membuat halaman statis untuk setiap paket
export function generateStaticParams() {
    return packages.map((item) => ({
        slug: item.slug,
    }));
}

// SEO metadata untuk masing-masing paket
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const item = packages.find((pkg) => pkg.slug === slug);

    if (!item) {
        return {
            title: "Package Not Found",
        };
    }

    return {
        title: `${item.title} | Quad ATV Bali`,
        description: item.description,
        openGraph: {
            title: `${item.title} | Quad ATV Bali`,
            description: item.description,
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

    return (
        <main className="min-h-screen bg-[#fbf9f6] pt-[120px] pb-16 lg:pt-[140px] lg:pb-16">
            <div className="max-w-[1150px] mx-auto px-6 lg:px-10">

                {/* Breadcrumb */}
                <div className="text-sm text-[#777168] mb-8">
                    <Link href="/" className="hover:text-[#34734c]">
                        Home
                    </Link>
                    {" / "}
                    <Link href="/packages" className="hover:text-[#34734c]">
                        Packages
                    </Link>
                    {" / "}
                    <span className="text-[#34734c]">
                        {item.title}
                    </span>
                </div>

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

                        <div className="flex items-center gap-2 mt-4 text-sm">
                            <FaStar className="text-[#e5a52e]" />
                            <strong>{item.rating}</strong>
                            <span className="text-[#777168]">
                                ({item.reviews} reviews)
                            </span>
                        </div>

                        <p className="text-[#625e55] leading-relaxed mt-6">
                            {item.longDescription}
                        </p>

                        {/* Hotel Transfer Information */}
                        {item.transfer && (
                            <div className="mt-6 rounded-xl border border-[#eae6e0] bg-white p-4">
                                <h3 className="font-semibold text-sm text-[#201f19]">
                                    Hotel Transfer
                                </h3>

                                <p className="mt-1 text-sm text-[#625e55]">
                                    {item.transfer}
                                </p>
                            </div>
                        )}

                        {/* Booking Widget */}
                        <BookingWidget product={item} pricing={pricing} />
                    </div>
                </div>

                {/* Session Times */}
                <section className="mt-14">
                    <h2 className="text-2xl font-bold text-[#201f19] mb-5">
                        Session Times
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

                {/* What's Included */}
                <section className="mt-12">
                    <h2 className="text-2xl font-bold text-[#201f19] mb-5">
                        What's Included
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {item.includes.map((feature) => (
                            <div
                                key={feature}
                                className="flex items-center gap-3 text-[#514940]"
                            >
                                <FaCheckCircle className="text-[#34734c] shrink-0" />
                                {feature}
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
                                className="bg-[#e8efe6] text-[#34734c] px-4 py-2 rounded-full text-sm"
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
