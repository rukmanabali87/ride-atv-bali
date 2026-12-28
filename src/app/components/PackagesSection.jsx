"use client";

import Image from "next/image";
import Link from "next/link";
import {
    FaStar,
    FaCheckCircle,
    FaRegClock,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { useState } from "react";
import { packages } from "../data/packages";

function formatIDR(amount) {
    if (typeof amount !== "number") return "-";
    return new Intl.NumberFormat("id-ID").format(amount);
}

export default function PackagesSection() {
    const [expandedPackages, setExpandedPackages] = useState([]);

    const togglePackage = (id) => {
        setExpandedPackages((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    return (
        <section
            id="packages"
            className="w-full bg-[#fbf9f6] py-14 lg:py-16"
        >
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
                {/* SECTION HEADER */}
                <div className="text-center mb-12">
                    <p className="text-[#34734c] text-sm font-bold tracking-[2px] uppercase mb-3">
                        Our Bali ATV Packages
                    </p>

                    <h2 className="text-[#201f19] text-3xl md:text-4xl font-extrabold">
                        Choose Your Ubud Quad Bike Track
                    </h2>

                    <p className="text-[#777168] mt-3 max-w-2xl mx-auto">
                        Compare 6 handpicked off-road ATV tracks across Silakarang,
                        Singapadu, Payangan, and Bongkasa—all inclusive of safety gear,
                        professional guide, shower, and lunch.
                    </p>
                </div>

                {/* PACKAGE GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
                    {packages.map((item) => (
                        <article
                            key={item.id}
                            className="bg-white self-start rounded-2xl border border-[#eae6e0] shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300"
                        >
                            {/* IMAGE */}
                            <Link
                                href={`/packages/${item.slug}`}
                                className="relative block h-[230px] p-2"
                            >
                                <div className="relative w-full h-full rounded-xl overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 hover:scale-105"
                                    />

                                    <span className="absolute top-3 left-3 bg-[#34734c] text-white text-[10px] font-bold tracking-wide px-3 py-1.5 rounded-full shadow-sm">
                                        {item.badge}
                                    </span>
                                </div>
                            </Link>

                            <div className="px-4 pb-5 flex flex-col flex-1">
                                {/* TITLE */}
                                <h3 className="text-[#285c3c] text-base font-bold leading-snug min-h-[44px]">
                                    <Link
                                        href={`/packages/${item.slug}`}
                                        className="hover:underline"
                                    >
                                        {item.title}
                                    </Link>
                                </h3>

                                {/* META: LOCATION & DURATION (plus rating if available) */}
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

                                {/* SHORT DESCRIPTION */}
                                <p className="mt-3 text-xs leading-relaxed text-[#625e55] line-clamp-3">
                                    {item.description}
                                </p>

                                {/* TOGGLE DETAILS */}
                                <button
                                    type="button"
                                    onClick={() => togglePackage(item.id)}
                                    aria-expanded={expandedPackages.includes(item.id)}
                                    className="w-full mt-4 py-2.5 flex items-center justify-center gap-2 border border-[#dce5dc] rounded-lg text-[#34734c] text-xs font-bold hover:bg-[#f0f4ed] transition-colors"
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
                                            ? "grid-rows-[1fr] opacity-100 mt-5"
                                            : "grid-rows-[0fr] opacity-0 mt-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        {/* SESSION TIMES */}
                                        {item.sessions?.length > 0 && (
                                            <div>
                                                <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                    Daily Start Times
                                                </p>

                                                <div className="flex flex-wrap gap-1.5">
                                                    {item.sessions.map((time) => (
                                                        <span
                                                            key={time}
                                                            className="inline-flex items-center gap-1 border border-[#eae6e0] bg-[#fbf9f6] rounded-full px-2.5 py-1 text-[10px] text-[#514940]"
                                                        >
                                                            <FaRegClock className="text-[#34734c]" />
                                                            {time}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* WHAT'S INCLUDED */}
                                        <div className="mt-4">
                                            <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                What&apos;s Included
                                            </p>

                                            <ul className="space-y-1.5">
                                                {item.includes.map((feature) => (
                                                    <li
                                                        key={feature}
                                                        className="flex items-start gap-2 text-[11px] text-[#514940]"
                                                    >
                                                        <FaCheckCircle className="text-[#34734c] text-[10px] mt-0.5 shrink-0" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* TRACK HIGHLIGHTS */}
                                        <div className="mt-4">
                                            <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                Track Highlights
                                            </p>

                                            <div className="flex flex-wrap gap-1.5">
                                                {item.highlights.map((highlight) => (
                                                    <span
                                                        key={highlight}
                                                        className="bg-[#f0f4ed] text-[#285c3c] text-[10px] font-medium px-2.5 py-1 rounded-full"
                                                    >
                                                        {highlight}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* PRICE */}
                                <div className="mt-5 pt-4 border-t border-[#eae6e0]">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs text-[#777168]">
                                            Single ATV (1 Rider)
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#201f19]">
                                            IDR {formatIDR(item.singlePrice)}
                                        </strong>
                                    </div>

                                    <div className="flex items-baseline justify-between mt-1.5">
                                        <span className="text-xs text-[#777168]">
                                            Tandem ATV (2 Riders)
                                        </span>
                                        <strong className="text-sm font-extrabold text-[#34734c]">
                                            IDR {formatIDR(item.tandemPrice)}
                                        </strong>
                                    </div>

                                    <p className="mt-1.5 text-[11px] text-[#8a857b]">
                                        Group discounts down to IDR 400.000/rider • IDR 350.000/person on Tandem
                                    </p>
                                </div>

                                {/* BUTTONS */}
                                <div className="grid grid-cols-2 gap-2.5 mt-4">
                                    <Link
                                        href={`/packages/${item.slug}`}
                                        className="flex items-center justify-center border border-[#514940] text-[#514940] hover:bg-[#514940] hover:text-white rounded-full py-2.5 text-xs font-semibold transition-colors"
                                    >
                                        View Details
                                    </Link>

                                    <Link
                                        href={`/packages/${item.slug}#book-now`}
                                        className="flex items-center justify-center bg-[#34734c] hover:bg-[#285c3c] text-white rounded-full py-2.5 text-xs font-semibold transition-colors"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
