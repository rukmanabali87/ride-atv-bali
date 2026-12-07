"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaStar,
    FaCheckCircle,
    FaRegClock,
    FaFilter,
} from "react-icons/fa";

import { packages } from "../data/packages";
import CustomerReviews from "../components/CustomerReviews";
import FAQ from "../components/FAQ";

const filters = [
    { id: "all", label: "All Packages" },
    { id: "gorilla", label: "Gorilla Cave" },
    { id: "dragon", label: "Dragon Cave" },
    { id: "waterfall", label: "Tunnel & Waterfall" },
];

const packageCategories = {
    1: ["gorilla"],
    2: ["dragon"],
    3: ["waterfall"],
};

export default function PackagesPage() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [expandedPackages, setExpandedPackages] = useState([]);

    const togglePackage = (id) => {
        setExpandedPackages((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const filteredPackages = useMemo(() => {
        if (activeFilter === "all") return packages;

        return packages.filter((item) =>
            (packageCategories[item.id] || []).includes(activeFilter)
        );
    }, [activeFilter]);

    return (
        <main className="min-h-screen bg-[#fbf9f6]">

            {/* PAGE HERO */}
            <section className="px-5 pb-12 pt-36 sm:pt-40 lg:pb-16">
                <div className="mx-auto max-w-7xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2 text-[11px] font-bold tracking-[2px] text-[#34734c]">
                        EXPLORE OUR PACKAGES
                    </span>

                    <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#201f19] sm:text-5xl lg:text-6xl">
                        Find Your Perfect
                        <span className="text-[#34734c]"> ATV Adventure.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#514940] sm:text-base">
                        Discover exciting ATV experiences in Bali.
                        Explore caves, jungle trails, tunnels, and waterfalls
                        with adventures designed for every traveler.
                    </p>
                </div>
            </section>

            {/* PACKAGE CATALOG */}
            <section className="px-5 pb-20 lg:pb-24">
                <div className="mx-auto max-w-[1280px]">

                    {/* FILTER */}
                    <div className="mb-9">
                        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#201f19]">
                            <FaFilter className="text-[#34734c]" />
                            Explore by Experience
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {filters.map((filter) => (
                                <button
                                    key={filter.id}
                                    type="button"
                                    onClick={() => setActiveFilter(filter.id)}
                                    aria-pressed={activeFilter === filter.id}
                                    className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                                        activeFilter === filter.id
                                            ? "border-[#34734c] bg-[#34734c] text-white shadow-sm"
                                            : "border-[#e3ded5] bg-white text-[#514940] hover:border-[#34734c] hover:text-[#34734c]"
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* RESULTS COUNT */}
                    <div className="mb-5 flex items-center justify-between">
                        <p className="text-sm text-[#777168]">
                            Showing{" "}
                            <span className="font-bold text-[#201f19]">
                                {filteredPackages.length}
                            </span>{" "}
                            ATV packages
                        </p>

                        <span className="text-xs text-[#8a857b]">
                            Bali, Indonesia
                        </span>
                    </div>

                    {/* PACKAGE GRID */}
                    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {filteredPackages.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-col self-start overflow-hidden rounded-2xl border border-[#eae6e0] bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
                            >

                                {/* IMAGE */}
                                <div className="relative h-[230px] p-2">
                                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                            className="object-cover"
                                        />

                                        {item.badge && (
                                            <span className="absolute left-3 top-3 rounded-full bg-[#34734c] px-3 py-1.5 text-[10px] font-bold tracking-wide text-white">
                                                {item.badge}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col px-4 pb-4">

                                    {/* TITLE */}
                                    <h2 className="min-h-[48px] text-base font-bold leading-snug text-[#285c3c]">
                                        {item.title}
                                    </h2>

                                    {/* RATING */}
                                    <div className="mt-3 flex items-center gap-2 text-xs">
                                        <div className="flex items-center gap-1 text-[#e5a52e]">
                                            <FaStar />
                                            <span className="font-bold text-[#201f19]">
                                                {item.rating}
                                            </span>
                                        </div>

                                        <span className="text-[#8a857b]">
                                            ({item.reviews} reviews)
                                        </span>
                                    </div>

                                    {/* TOGGLE DETAILS */}
                                    <button
                                        type="button"
                                        onClick={() => togglePackage(item.id)}
                                        aria-expanded={expandedPackages.includes(item.id)}
                                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#dce5dc] py-2.5 text-xs font-bold text-[#34734c] transition-colors hover:bg-[#f0f4ed]"
                                    >
                                        {expandedPackages.includes(item.id)
                                            ? "Show Less"
                                            : "What's Included"}

                                        <span
                                            className={`transition-transform duration-300 ${
                                                expandedPackages.includes(item.id)
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {/* EXPANDABLE INFORMATION */}
                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            expandedPackages.includes(item.id)
                                                ? "mt-5 grid-rows-[1fr] opacity-100"
                                                : "mt-0 grid-rows-[0fr] opacity-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">

                                            {/* SESSION TIMES */}
                                            <div>
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                    Session Times
                                                </p>

                                                <div className="flex flex-wrap gap-2">
                                                    {item.sessions.map((time) => (
                                                        <span
                                                            key={time}
                                                            className="inline-flex items-center gap-1 rounded-full border border-[#eae6e0] bg-[#fbf9f6] px-2 py-1 text-[10px] text-[#514940]"
                                                        >
                                                            <FaRegClock className="text-[#34734c]" />
                                                            {time}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* WHAT'S INCLUDED */}
                                            <div className="mt-5">
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                    What's Included
                                                </p>

                                                <ul className="space-y-1">
                                                    {item.includes.map((feature) => (
                                                        <li
                                                            key={feature}
                                                            className="flex items-center gap-2 text-[11px] text-[#514940]"
                                                        >
                                                            <FaCheckCircle className="shrink-0 text-[10px] text-[#34734c]" />
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* TRACK HIGHLIGHTS */}
                                            <div className="mt-5">
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                    Track Highlights
                                                </p>

                                                <div className="flex flex-wrap gap-1.5">
                                                    {item.highlights.map((highlight) => (
                                                        <span
                                                            key={highlight}
                                                            className="rounded-full bg-[#f0f4ed] px-2.5 py-1 text-[10px] text-[#514940]"
                                                        >
                                                            {highlight}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                    {/* PRICE */}
                                    <div className="mt-5 border-t border-[#eae6e0] pt-4">
                                        <p className="mb-2 text-[10px] uppercase tracking-widest text-[#777168]">
                                            Price
                                        </p>

                                        <p className="text-sm font-bold text-[#201f19]">
                                            IDR {item.singlePrice}
                                            <span className="text-[10px] font-normal text-[#8a857b]">
                                                {" "}/ Single ATV
                                            </span>
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-[#201f19]">
                                            IDR {item.tandemPrice}
                                            <span className="text-[10px] font-normal text-[#8a857b]">
                                                {" "}/ Tandem ATV
                                            </span>
                                        </p>
                                    </div>

                                    {/* SINGLE CTA */}
                                    <div className="mt-4">
                                        <Link
                                            href={`/packages/${item.slug}`}
                                            className="flex items-center justify-center rounded-full border border-[#514940] py-2 text-xs font-semibold text-[#514940] transition-colors hover:bg-[#514940] hover:text-white"
                                        >
                                            View Full Details
                                        </Link>
                                    </div>

                                </div>
                            </article>
                        ))}

                    </div>

                    {/* EMPTY STATE */}
                    {filteredPackages.length === 0 && (
                        <div className="rounded-2xl border border-[#eae6e0] bg-white px-5 py-16 text-center">
                            <h3 className="text-xl font-bold text-[#201f19]">
                                No packages found
                            </h3>

                            <p className="mt-2 text-sm text-[#777168]">
                                Please try another experience category.
                            </p>

                            <button
                                type="button"
                                onClick={() => setActiveFilter("all")}
                                className="mt-5 rounded-full bg-[#34734c] px-6 py-3 text-sm font-semibold text-white"
                            >
                                View All Packages
                            </button>
                        </div>
                    )}

                </div>
            </section>

            <CustomerReviews/>

            <FAQ/>
            
        </main>
    );
}
