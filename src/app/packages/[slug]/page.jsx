import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaStar, FaCheckCircle, FaRegClock } from "react-icons/fa";
import { packages } from "../../data/packages";
import CustomerReviews from "@/app/components/CustomerReviews";
import FAQ from "@/app/components/FAQ";
import ProductGallery from "@/app/components/ProductGallery";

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

                        
                        {/* Price */}
                        <div className="mt-7 p-5 bg-white border border-[#eae6e0] rounded-xl">
                        <h2 className="font-bold text-[#201f19] mb-3">
                            Package Price
                        </h2>

                        {item.singlePrice != null && item.tandemPrice != null ? (
                            <>
                            <p className="text-[#514940]">
                                Single ATV:
                                <strong className="ml-2">
                                IDR {item.singlePrice}
                                </strong>
                            </p>

                            <p className="text-[#514940] mt-2">
                                Tandem ATV:
                                <strong className="ml-2">
                                IDR {item.tandemPrice}
                                </strong>
                            </p>
                            </>
                        ) : (
                            <>
                            <p className="text-lg font-bold text-[#34734c]">
                                {item.priceLabel || "Price on Request"}
                            </p>

                            <p className="text-sm text-[#777168] mt-1">
                                Contact our team for the latest price and availability.
                            </p>
                            </>
                        )}

                        {item.transfer && (
                            <div className="mt-4 border-t border-[#eae6e0] pt-4">
                            <h3 className="font-semibold text-sm text-[#201f19]">
                                Hotel Transfer
                            </h3>
                            <p className="text-sm text-[#625e55] mt-1">
                                {item.transfer}
                            </p>
                            </div>
                        )}
                        </div>

                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center mt-6 w-full bg-[#34734c] hover:bg-[#285c3c] text-white font-semibold py-4 rounded-full transition-colors"
                        >
                            Book This Adventure
                        </Link>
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

            <CustomerReviews/>

            <FAQ/>
        </main>
    );
}
