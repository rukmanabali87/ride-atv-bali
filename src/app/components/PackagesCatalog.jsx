"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaStar,
    FaCheckCircle,
    FaRegClock,
    FaFilter,
    FaMapMarkerAlt,
} from "react-icons/fa";

import { packages } from "../data/packages";

const filters = [
    { id: "all", label: "All Tracks (6)" },
    { id: "gorilla", label: "Gorilla Cave" },
    { id: "cave_tunnel", label: "Dragon & Cave Tunnels" },
    { id: "silakarang", label: "Silakarang (South Ubud)" },
    { id: "payangan", label: "Payangan Highlands" },
];

function formatIDR(amount) {
    if (typeof amount !== "number") return "-";
    return new Intl.NumberFormat("id-ID").format(amount);
}

export default function PackagesCatalog() {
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
            (item.categories || []).includes(activeFilter)
        );
    }, [activeFilter]);

    return (
        <section className="px-5 pb-20 lg:pb-24">
            <div className="mx-auto max-w-[1280px]">
                {/* FILTER */}
                <div className="mb-9">
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#201f19]">
                        <FaFilter className="text-[#34734c]" />
                        Filter by Track Feature &amp; Area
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
                        Ubud &amp; Gianyar, Bali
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
                            <Link
                                href={`/packages/${item.slug}`}
                                className="relative block h-[230px] p-2"
                            >
                                <div className="relative h-full w-full overflow-hidden rounded-xl">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                    />

                                    {item.badge && (
                                        <span className="absolute left-3 top-3 rounded-full bg-[#34734c] px-3 py-1.5 text-[10px] font-bold tracking-wide text-white shadow-sm">
                                            {item.badge}
                                        </span>
                                    )}
                                </div>
                            </Link>

                            <div className="flex flex-1 flex-col px-4 pb-5">
                                {/* TITLE */}
                                <h2 className="min-h-[44px] text-base font-bold leading-snug text-[#285c3c]">
                                    <Link
                                        href={`/packages/${item.slug}`}
                                        className="hover:underline"
                                    >
                                        {item.title}
                                    </Link>
                                </h2>

                                {/* META */}
                                <div className="mt-2.5 space-y-1.5 text-xs text-[#625e55]">
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-[#34734c] shrink-0" />
                                        <span className="truncate">{item.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaRegClock className="text-[#34734c] shrink-0" />
                                        <span>{item.duration}</span>
                                    </div>
                                    {item.rating && item.reviews ? (
                                        <div className="flex items-center gap-1.5 pt-0.5">
                                            <FaStar className="text-[#e5a52e]" />
                                            <strong className="text-[#201f19]">
                                                {item.rating}
                                            </strong>
                                            <span className="text-[#8a857b]">
                                                ({item.reviews} reviews)
                                            </span>
                                        </div>
                                    ) : null}
                                </div>

                                <p className="mt-3 text-xs leading-relaxed text-[#625e55] line-clamp-3">
                                    {item.description}
                                </p>

                                {/* TOGGLE DETAILS */}
                                <button
                                    type="button"
                                    onClick={() => togglePackage(item.id)}
                                    aria-expanded={expandedPackages.includes(item.id)}
                                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[#dce5dc] py-2.5 text-xs font-bold text-[#34734c] transition-colors hover:bg-[#f0f4ed]"
                                >
                                    {expandedPackages.includes(item.id)
                                        ? "Show Less"
                                        : "Track Highlights & Inclusions"}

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
                                        {item.sessions?.length > 0 && (
                                            <div>
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                    Daily Start Times
                                                </p>

                                                <div className="flex flex-wrap gap-1.5">
                                                    {item.sessions.map((time) => (
                                                        <span
                                                            key={time}
                                                            className="inline-flex items-center gap-1 rounded-full border border-[#eae6e0] bg-[#fbf9f6] px-2.5 py-1 text-[10px] text-[#514940]"
                                                        >
                                                            <FaRegClock className="text-[#34734c]" />
                                                            {time}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <div className="mt-4">
                                            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                What&apos;s Included
                                            </p>

                                            <ul className="space-y-1.5">
                                                {item.includes.map((feature) => (
                                                    <li
                                                        key={feature}
                                                        className="flex items-start gap-2 text-[11px] text-[#514940]"
                                                    >
                                                        <FaCheckCircle className="mt-0.5 shrink-0 text-[10px] text-[#34734c]" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-4">
                                            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#777168]">
                                                Track Highlights
                                            </p>

                                            <div className="flex flex-wrap gap-1.5">
                                                {item.highlights.map((highlight) => (
                                                    <span
                                                        key={highlight}
                                                        className="rounded-full bg-[#f0f4ed] px-2.5 py-1 text-[10px] font-medium text-[#285c3c]"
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
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs text-[#777168]">
                                            Single ATV (1 Rider)
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#201f19]">
                                            IDR {formatIDR(item.singlePrice)}
                                        </strong>
                                    </div>

                                    <div className="mt-1.5 flex items-baseline justify-between">
                                        <span className="text-xs text-[#777168]">
                                            Tandem ATV (2 Riders)
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#34734c]">
                                            IDR {formatIDR(item.tandemPrice)}
                                        </strong>
                                    </div>

                                    <p className="mt-1.5 text-[11px] text-[#8a857b]">
                                        Group rates from IDR 400k/rider • IDR 350k/person Tandem
                                    </p>
                                </div>

                                {/* DUAL CTA */}
                                <div className="mt-4 grid grid-cols-2 gap-2.5">
                                    <Link
                                        href={`/packages/${item.slug}`}
                                        className="flex items-center justify-center rounded-full border border-[#514940] py-2.5 text-xs font-semibold text-[#514940] transition-colors hover:bg-[#514940] hover:text-white"
                                    >
                                        View Details
                                    </Link>
                                    <Link
                                        href={`/packages/${item.slug}#book-now`}
                                        className="flex items-center justify-center rounded-full bg-[#34734c] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#285c3c]"
                                    >
                                        Book Now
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
    );
}
