"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function HeroSection() {
    const whatsappUrl =
        "https://wa.me/6282233083081?text=" +
        encodeURIComponent(
            "Hello Ride ATV Bali! I'd like to check availability for a Bali ATV adventure."
        );

    return (
        <section
            id="home"
            className="relative w-full bg-[#fbf9f6] overflow-hidden pt-[115px] pb-12 lg:pt-[135px] lg:pb-16"
        >
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center">
                    {/* LEFT CONTENT */}
                    <div className="relative z-10 order-2 lg:order-1 flex flex-col items-start">
                        {/* EYEBROW */}
                        <div className="inline-flex items-center gap-2 border border-[#dce5dc] bg-[#f0f4ed] rounded-full px-4 py-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-[#34734c]" />
                            <span className="text-[#34734c] text-xs font-bold tracking-[1.5px] uppercase">
                                Bali ATV Quad Bike • Ubud &amp; Gianyar
                            </span>
                        </div>

                        {/* HEADLINE */}
                        <h1 className="text-left text-[#201f19] text-[40px] sm:text-[56px] lg:text-[62px] xl:text-[70px] font-extrabold leading-none tracking-[-2.5px] mb-6">
                            Explore Bali&apos;s
                            <span className="block text-[#34734c] italic -mt-2">
                                Wild Side.
                            </span>
                            <span className="block -mt-1 whitespace-normal sm:whitespace-nowrap text-[0.76em] sm:text-[0.8em] leading-tight">
                                One Ride at a Time.
                            </span>
                        </h1>

                        {/* DESCRIPTION */}
                        <p className="text-left text-[#625e55] text-base md:text-lg leading-[1.75] max-w-[560px] mb-6">
                            Ride automatic 250cc–350cc quad bikes through Ubud&apos;s iconic{" "}
                            <strong className="text-[#201f19]">Gorilla Cave</strong>,{" "}
                            <strong className="text-[#201f19]">Dragon Cave</strong>, jungle
                            waterfalls, emerald rice terraces, and muddy river trails—complete
                            with safety gear, guide, shower, and lunch.
                        </p>

                        {/* STARTING PRICE PILL */}
                        <div className="mb-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#e3ded4] bg-white px-4 py-2.5 text-sm shadow-sm">
                            <span className="text-[#777168]">Rates from</span>
                            <strong className="text-base font-extrabold text-[#34734c]">
                                IDR 350.000
                            </strong>
                            <span className="text-xs text-[#777168]">
                                / person (Tandem) • Single ATV IDR 500.000
                            </span>
                        </div>

                        {/* FEATURES */}
                        <div className="flex flex-wrap gap-x-5 gap-y-2.5 mb-8">
                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg shrink-0" />
                                Beginner Friendly (No License Needed)
                            </div>

                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg shrink-0" />
                                Helmet, Boots, Guide &amp; Lunch Included
                            </div>

                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg shrink-0" />
                                Online Payment or Pay on the Spot
                            </div>
                        </div>

                        {/* CTA BUTTONS */}
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="#packages"
                                className="inline-flex items-center gap-3 bg-[#34734c] hover:bg-[#285c3c] text-white px-7 py-4 rounded-full font-semibold transition-all duration-300 shadow-md shadow-[#34734c]/15"
                            >
                                Explore 6 ATV Tracks
                                <FiArrowUpRight className="text-xl" />
                            </Link>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackWhatsAppClick("hero_cta")}
                                className="inline-flex items-center gap-2 rounded-full border border-[#d8d3c8] bg-white px-6 py-4 text-[#201f19] font-semibold hover:border-[#34734c] hover:text-[#34734c] transition-colors duration-300"
                            >
                                <FaWhatsapp className="text-lg text-[#34734c]" />
                                Ask on WhatsApp
                            </a>
                        </div>

                        {/* SMALL BRAND TEXT */}
                        <div className="mt-10 pt-5 border-t border-[#e7e2d9] w-full max-w-[480px]">
                            <p className="text-xs tracking-[1.8px] font-semibold text-[#8a857b] uppercase">
                                Silakarang • Singapadu • Payangan • Bongkasa Ubud
                            </p>
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative order-1 lg:order-2">
                        <div className="absolute -top-5 -right-5 w-32 h-32 rounded-full bg-[#e6eddf] -z-0" />

                        <div className="relative z-10 w-full aspect-[5/4] lg:aspect-[4/5] max-h-[620px] overflow-hidden rounded-[28px]">
                            <Image
                                src="/images/atv/atv-jungle-hero.jpg"
                                alt="Bali ATV quad bike adventure through Ubud jungle waterfall and caves"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            <div className="absolute bottom-7 left-7 right-7 z-10 lg:left-[42%] lg:right-7 lg:text-right">
                                <p className="text-white/85 text-xs font-semibold tracking-[2px] uppercase mb-2">
                                    6 Top-Rated Ubud Tracks
                                </p>
                                <h2 className="text-white text-2xl md:text-3xl font-bold">
                                    Feel the Wild.
                                </h2>
                            </div>
                        </div>

                        {/* FLOATING CARD */}
                        <div className="relative z-20 mt-4 ml-0 bg-white shadow-xl rounded-2xl p-5 w-full max-w-[245px] lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0">
                            <p className="text-[#34734c] text-xs font-bold tracking-wider uppercase mb-1.5">
                                All-Inclusive Value
                            </p>
                            <p className="text-[#201f19] font-bold text-lg leading-snug">
                                1.5-Hour Guided Ride
                            </p>
                            <p className="text-[#777168] text-xs mt-1.5 leading-relaxed">
                                Gear, safety briefing, shower, towel, lunch &amp; insurance included.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
