import Link from "next/link";
import {
    FaWhatsapp,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaArrowRight,
} from "react-icons/fa";

export const metadata = {
    title: "Contact Us – Booking & WhatsApp Support",
    description:
        "Contact Ride ATV Bali via WhatsApp (+62 822-3308-3081) or email (info@rideatvbali.com) for ATV bookings, private hotel pickup quotes, and group rates in Ubud & Gianyar.",
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactPage() {
    const whatsappUrl =
        "https://wa.me/6282233083081?text=" +
        encodeURIComponent(
            "Hello Ride ATV Bali! I have a question about booking a Bali ATV adventure."
        );

    const transferWhatsappUrl =
        "https://wa.me/6282233083081?text=" +
        encodeURIComponent(
            "Hello Ride ATV Bali! Could I get a private hotel pickup & drop-off quote for an ATV tour? My hotel is in: "
        );

    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-20 pt-32 sm:pt-36">
            <div className="mx-auto max-w-5xl px-5 lg:px-10">
                <div className="text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2 text-[11px] font-bold tracking-[2px] text-[#34734c]">
                        GET IN TOUCH
                    </span>

                    <h1 className="text-3xl font-extrabold tracking-tight text-[#201f19] sm:text-5xl">
                        We&apos;re Here to Help Plan
                        <span className="text-[#34734c]"> Your Ride.</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#514940] sm:text-base">
                        Ready to book online right away? Select any track on our{" "}
                        <Link
                            href="/packages"
                            className="font-semibold text-[#34734c] underline"
                        >
                            ATV Packages page
                        </Link>
                        . For custom group deals (16+ riders), private hotel
                        transfer quotes, or same-day availability checks, reach
                        our Bali support desk below.
                    </p>
                </div>

                {/* CONTACT CARDS */}
                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {/* WHATSAPP CARD */}
                    <div className="flex flex-col justify-between rounded-3xl border border-[#dce6dc] bg-white p-7 shadow-sm">
                        <div>
                            <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#edf4ee] text-[#34734c]">
                                <FaWhatsapp size={26} />
                            </div>

                            <h2 className="text-xl font-bold text-[#201f19]">
                                WhatsApp Booking Desk (Fastest)
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-[#625e55]">
                                Direct chat with our English &amp; Indonesian
                                speaking coordinator in Bali for instant slot
                                checks, hotel pickup fees, and existing booking
                                updates.
                            </p>

                            <p className="mt-4 text-base font-extrabold text-[#34734c]">
                                +62 822-3308-3081
                            </p>
                        </div>

                        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#34734c] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#285c3c]"
                            >
                                <FaWhatsapp size={18} />
                                Chat on WhatsApp
                            </a>
                            <a
                                href={transferWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#34734c] px-4 py-3.5 text-xs font-bold text-[#34734c] transition hover:bg-[#f0f4ed]"
                            >
                                Ask Hotel Transfer Quote
                            </a>
                        </div>
                    </div>

                    {/* EMAIL & LOCATION CARD */}
                    <div className="flex flex-col justify-between rounded-3xl border border-[#eae6de] bg-white p-7 shadow-sm">
                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                                    <FaEnvelope size={18} />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[#201f19]">
                                        Email Support
                                    </h2>
                                    <p className="mt-1 text-xs text-[#777168]">
                                        For vouchers, corporate groups, &amp;
                                        refund inquiries:
                                    </p>
                                    <a
                                        href="mailto:info@rideatvbali.com"
                                        className="mt-1 inline-block text-sm font-bold text-[#34734c] hover:underline"
                                    >
                                        info@rideatvbali.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                                    <FaMapMarkerAlt size={18} />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[#201f19]">
                                        ATV Track Zones
                                    </h2>
                                    <p className="mt-1 text-sm leading-relaxed text-[#625e55]">
                                        Silakarang &amp; Singapadu (South Ubud),
                                        Payangan &amp; Bresela (North Ubud), and
                                        Bongkasa Pertiwi — Gianyar &amp; Badung
                                        Regency, Bali, Indonesia.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">
                                    <FaClock size={18} />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[#201f19]">
                                        Operating Hours
                                    </h2>
                                    <p className="mt-1 text-sm text-[#625e55]">
                                        Open Daily: 08:00 AM – 05:00 PM WITA
                                        (Bali Time, GMT+8)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-[#eeeae2] pt-5">
                            <Link
                                href="/packages"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#34734c] hover:underline"
                            >
                                Want instant pricing? Book directly online
                                <FaArrowRight size={12} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
