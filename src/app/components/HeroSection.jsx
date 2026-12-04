"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative w-full bg-[#fbf9f6] overflow-hidden pt-[120px] pb-20 lg:pt-[140px] lg:pb-28"
        >
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">

                <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">

                    {/* LEFT CONTENT */}
                    <div className="relative z-10 order-2 lg:order-1 flex flex-col items-start">

                        {/* EYEBROW */}
                        <div className="inline-flex items-center gap-2 border border-[#dce5dc] bg-[#f0f4ed] rounded-full px-4 py-2 mb-2">

                            <span className="w-2 h-2 rounded-full bg-[#34734c]"></span>

                            <span className="text-[#34734c] text-xs font-bold tracking-[1.5px] uppercase">
                                Off-Road Experience
                            </span>

                        </div>

                        {/* HEADLINE */}
                        <h1 className="text-left text-[#201f19] text-[40px] sm:text-[58px] lg:text-[64px] xl:text-[72px] font-extrabold leading-none tracking-[-2.5px] mb-7">

                            Explore Bali's

                            <span className="block text-[#34734c] italic -mt-3">
                                Wild Side.
                            </span>

                            <span className="block -mt-2 whitespace-normal sm:whitespace-nowrap text-[0.78em] sm:text-[0.82em] lg:text-[0.78em] xl:text-[0.78em] leading-tight">
                                One Ride at a Time.
                            </span>

                        </h1>

                        {/* DESCRIPTION */}
                        <p className="text-justify text-[#625e55] text-base md:text-lg leading-[1.8] max-w-[540px] mb-8">

                            Discover Bali beyond the ordinary.
                            Explore tropical jungle trails, cross rivers,
                            and experience the thrill of riding a quad bike
                            through Bali's beautiful landscapes.

                        </p>

                        {/* FEATURES */}
                        <div className="flex flex-wrap gap-x-5 gap-y-3 mb-9">

                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg" />
                                Beginner Friendly
                            </div>

                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg" />
                                Safety First
                            </div>

                            <div className="flex items-center gap-2 text-sm text-[#514940]">
                                <FiCheckCircle className="text-[#34734c] text-lg" />
                                Tropical Trails
                            </div>

                        </div>

                        {/* CTA BUTTONS */}
                        <div className="flex flex-wrap items-center gap-4">

                            <Link
                                href="#packages"
                                className="inline-flex items-center gap-3 bg-[#34734c] hover:bg-[#285c3c] text-white px-7 py-4 rounded-full font-semibold transition-all duration-300"
                            >
                                Explore Packages
                                <FiArrowUpRight className="text-xl" />
                            </Link>

                            <Link
                                href="#contact"
                                className="inline-flex items-center gap-2 text-[#201f19] font-semibold hover:text-[#34734c] transition-colors duration-300"
                            >
                                Book Your Adventure
                                <FiArrowUpRight className="text-lg" />
                            </Link>

                        </div>

                        {/* SMALL BRAND TEXT */}
                        <div className="mt-12 pt-6 border-t border-[#e7e2d9] w-full max-w-[460px]">

                            <p className="text-xs tracking-[2px] font-semibold text-[#8a857b] uppercase">
                                Discover • Explore • Experience
                            </p>

                        </div>

                    </div>


                    {/* RIGHT IMAGE */}
                    <div className="relative order-1 lg:order-2">

                        {/* DECORATIVE BACKGROUND */}
                        <div className="absolute -top-5 -right-5 w-32 h-32 rounded-full bg-[#e6eddf] -z-0"></div>

                        {/* MAIN IMAGE */}
                        <div className="relative z-10 w-full aspect-[5/4] lg:aspect-[4/5] max-h-[620px] overflow-hidden rounded-[28px]">

                            <Image
                                src="/images/atv/atv-jungle-hero.jpg"
                                alt="Quad ATV adventure in Bali jungle"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                className="object-cover"
                            />

                            {/* IMAGE OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>

                            {/* IMAGE CAPTION */}
                            <div className="absolute bottom-7 left-7 right-7 z-10 lg:left-[42%] lg:right-7 lg:text-right">
                                <p className="text-white/80 text-xs font-semibold tracking-[2px] uppercase mb-2">
                                    Your Next Adventure
                                </p>
                                <h2 className="text-white text-2xl md:text-3xl font-bold">
                                    Feel the Wild.
                                </h2>
                            </div>

                        </div>

                        {/* FLOATING CARD */}
                        <div className="relative z-20 mt-4 ml-0 bg-white shadow-xl rounded-2xl p-5 w-full max-w-[230px] lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0">
                            <p className="text-[#34734c] text-xs font-bold tracking-wider uppercase mb-2">
                                The Bali Experience
                            </p>
                            <p className="text-[#201f19] font-bold text-lg leading-snug">
                                More than just a ride.
                            </p>
                            <p className="text-[#777168] text-sm mt-2">
                                Explore the island from a different perspective.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
