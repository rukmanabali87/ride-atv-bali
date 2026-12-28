"use client";

import Image from "next/image";
import Link from "next/link";
import {
    FaWhatsapp,
    FaExternalLinkAlt,
    FaMapMarkerAlt,
    FaEnvelope,
    FaClock,
} from "react-icons/fa";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function Footer() {
    const whatsappNumber = "6282233083081";

    const whatsappMessage = encodeURIComponent(
        "Hello Ride ATV Bali! I'm interested in booking an ATV adventure in Bali."
    );

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full overflow-hidden">
            {/* FOOTER CTA & ATV EXPERIENCE */}
            <section className="bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                        {/* ATV IMAGE */}
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl">
                            <Image
                                src="/images/atv-footer.jpg"
                                alt="Guests enjoying a guided quad bike ATV adventure in Bali"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-center transition-transform duration-700 hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                                <p className="text-[10px] font-bold tracking-[2px] text-white/80 sm:text-xs">
                                    THE BALI ATV EXPERIENCE
                                </p>

                                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                                    Explore. Ride. Make Memories.
                                </h3>
                            </div>
                        </div>

                        {/* CTA CONTENT */}
                        <div className="lg:pl-4">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2">
                                <span className="h-2 w-2 rounded-full bg-[#34734c]" />
                                <span className="text-[10px] font-bold tracking-[2px] text-[#34734c]">
                                    READY FOR YOUR ADVENTURE?
                                </span>
                            </div>

                            <h2 className="max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-[#201f19] sm:text-5xl lg:text-6xl">
                                Make Your Bali Trip
                                <span className="mt-1 block font-semibold italic text-[#34734c]">
                                    Unforgettable.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-sm leading-7 text-[#514940] sm:text-base">
                                Book online in minutes with instant price calculation or chat
                                directly with our local Bali team on WhatsApp for group deals and
                                private hotel transfers.
                            </p>

                            {/* BOOKING CARD */}
                            <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#285c3c] p-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                                        <FaWhatsapp size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">Need Fast Assistance?</h3>
                                        <p className="mt-1 text-xs text-white/75">
                                            Chat with our Bali booking support team.
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackWhatsAppClick("footer_cta")}
                                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#285c3c] transition hover:bg-[#e8eee8]"
                                >
                                    <FaWhatsapp size={17} />
                                    Chat on WhatsApp
                                    <FaExternalLinkAlt size={12} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN FOOTER */}
            <section className="bg-[#285c3c] px-5 pb-7 pt-12 text-white sm:pt-14">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.1fr] lg:gap-12">
                        {/* BRAND */}
                        <div>
                            <Link href="/" className="inline-block">
                                <Image
                                    src="/images/logo-ride-atv-bali.png"
                                    alt="Ride ATV Bali"
                                    width={160}
                                    height={70}
                                    className="h-12 w-auto object-contain brightness-0 invert"
                                />
                            </Link>

                            <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
                                Curated Bali ATV &amp; Quad Bike adventures across Ubud,
                                Silakarang, Payangan, and Bongkasa—featuring Gorilla Cave, Dragon
                                Cave, waterfalls, and lush jungle trails.
                            </p>
                        </div>

                        {/* QUICK LINKS */}
                        <div>
                            <h4 className="mb-5 text-xs font-bold tracking-[2px]">
                                EXPLORE
                            </h4>

                            <ul className="space-y-3 text-sm text-white/75">
                                <li>
                                    <Link href="/" className="transition hover:text-white">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/packages" className="transition hover:text-white">
                                        ATV Packages
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about" className="transition hover:text-white">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#faq" className="transition hover:text-white">
                                        FAQs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact" className="transition hover:text-white">
                                        Contact Us
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* POLICIES */}
                        <div>
                            <h4 className="mb-5 text-xs font-bold tracking-[2px]">
                                POLICIES
                            </h4>

                            <ul className="space-y-3 text-sm text-white/75">
                                <li>
                                    <Link
                                        href="/privacy-policy"
                                        className="transition hover:text-white"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/terms-and-conditions"
                                        className="transition hover:text-white"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/refund-policy"
                                        className="transition hover:text-white"
                                    >
                                        Refund &amp; Cancellation
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* CONTACT */}
                        <div>
                            <h4 className="mb-5 text-xs font-bold tracking-[2px]">
                                GET IN TOUCH
                            </h4>

                            <div className="space-y-3.5 text-sm text-white/75">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackWhatsAppClick("footer_contact")}
                                    className="flex items-center gap-3 transition hover:text-white"
                                >
                                    <FaWhatsapp size={17} className="shrink-0" />
                                    <span>+62 822-3308-3081</span>
                                </a>

                                <a
                                    href="mailto:info@rideatvbali.com"
                                    className="flex items-center gap-3 transition hover:text-white"
                                >
                                    <FaEnvelope size={15} className="shrink-0" />
                                    <span>info@rideatvbali.com</span>
                                </a>

                                <div className="flex items-start gap-3">
                                    <FaMapMarkerAlt size={16} className="mt-0.5 shrink-0" />
                                    <span>Ubud &amp; Gianyar Regency, Bali, Indonesia</span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <FaClock size={15} className="shrink-0" />
                                    <span>Daily: 08:00 AM – 05:00 PM WITA</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* COPYRIGHT */}
                    <div className="mt-12 border-t border-white/15 pt-6 text-center sm:mt-14 sm:flex sm:items-center sm:justify-between sm:text-left">
                        <p className="text-[11px] text-white/60">
                            © {currentYear} Ride ATV Bali. All rights reserved.
                        </p>

                        <p className="mt-2 text-[10px] tracking-wider text-white/50 sm:mt-0">
                            BALI QUAD BIKE &amp; OFF-ROAD ADVENTURES
                        </p>
                    </div>
                </div>
            </section>
        </footer>
    );
}
