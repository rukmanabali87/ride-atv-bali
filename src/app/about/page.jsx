import Image from "next/image";
import Link from "next/link";
import {
    FaShieldAlt,
    FaMapMarkedAlt,
    FaCheckCircle,
    FaUsers,
} from "react-icons/fa";

export const metadata = {
    title: "About Us – Ubud & Gianyar Quad Bike Adventures",
    description:
        "Learn about Ride ATV Bali—your trusted booking platform for authentic Ubud, Silakarang, Payangan, and Bongkasa ATV quad bike adventures in Bali.",
    alternates: {
        canonical: "/about",
    },
};

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-20 pt-32 sm:pt-36">
            <div className="mx-auto max-w-6xl px-5 lg:px-10">
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    <div>
                        <span className="mb-4 inline-block rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2 text-[11px] font-bold tracking-[2px] text-[#34734c]">
                            ABOUT RIDE ATV BALI
                        </span>

                        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#201f19] sm:text-5xl">
                            Authentic Off-Road
                            <span className="block text-[#34734c]">
                                Bali Quad Bike Adventures.
                            </span>
                        </h1>

                        <p className="mt-5 text-base leading-relaxed text-[#514940]">
                            Ride ATV Bali connects travelers with Bali&apos;s best
                            private off-road quad bike tracks across{" "}
                            <strong>
                                Silakarang, Singapadu, Payangan, and Bongkasa
                                (Ubud area)
                            </strong>
                            . Instead of generic middleman listings with hidden
                            fees, we curate verified partner basecamps known for
                            well-maintained automatic ATVs, dramatic cave and
                            waterfall trails, and attentive local guides.
                        </p>

                        <p className="mt-4 text-base leading-relaxed text-[#514940]">
                            Whether you are a first-time rider looking for a
                            scenic countryside cruise or an adventure lover eager
                            to ride through the famous{" "}
                            <strong>Gorilla Face Cave</strong>,{" "}
                            <strong>Dragon Cave</strong>, and muddy jungle
                            trenches, every package includes full safety gear,
                            guided instruction, hot showers, and a post-ride
                            lunch.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/packages"
                                className="inline-flex items-center justify-center rounded-full bg-[#34734c] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#285c3c]"
                            >
                                Explore All 6 ATV Packages
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-full border border-[#514940] px-7 py-3.5 text-sm font-bold text-[#514940] transition hover:bg-[#514940] hover:text-white"
                            >
                                Contact Our Team
                            </Link>
                        </div>
                    </div>

                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
                        <Image
                            src="/images/gallery/atv-stone-cave.jpg"
                            alt="Riders exploring a carved stone cave on a Bali ATV tour"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* VALUE PILLARS */}
                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-2xl border border-[#e9e5dc] bg-white p-7">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                            <FaShieldAlt size={22} />
                        </div>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            Safety &amp; Maintenance First
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#625e55]">
                            All partner basecamps run automatic 250cc–350cc quad
                            bikes, provide sanitized helmets &amp; waterproof
                            boots, conduct pre-ride practice laps, and include
                            basic activity insurance.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#e9e5dc] bg-white p-7">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                            <FaMapMarkedAlt size={22} />
                        </div>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            Transparent Group Pricing
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#625e55]">
                            Calculate exact Single and Tandem prices online for
                            1–16 riders with automatic group discounts—and choose
                            between secure online payment via Xendit or Pay on
                            the Spot.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#e9e5dc] bg-white p-7 sm:col-span-2 lg:col-span-1">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                            <FaUsers size={22} />
                        </div>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            Local Bali Support Team
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#625e55]">
                            Need advice picking between Silakarang and Payangan,
                            or arranging private hotel transfers from Seminyak,
                            Canggu, or Ubud? Our local team responds fast on
                            WhatsApp daily.
                        </p>
                    </div>
                </div>

                {/* STANDARD INCLUSIONS SUMMARY */}
                <div className="mt-12 rounded-3xl border border-[#e6e2d8] bg-white p-8">
                    <h2 className="text-2xl font-bold text-[#201f19]">
                        What Every Ride ATV Bali Ticket Includes
                    </h2>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm text-[#514940]">
                        {[
                            "1 to 2 Hours Guided Off-Road ATV Ride",
                            "Automatic Quad Bike (Single or 2-Person Tandem)",
                            "Safety Helmet & Waterproof Rubber Boots",
                            "Pre-Ride Safety Briefing & Practice Loop",
                            "Welcome Drink & Post-Ride Indonesian Lunch",
                            "Hot Showers, Clean Towels, Lockers & Changing Rooms",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2.5">
                                <FaCheckCircle className="shrink-0 text-[#34734c]" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
