"use client";

import Image from "next/image";
import Link from "next/link";
import {
    FaStar,
    FaCheckCircle,
    FaRegClock,
} from "react-icons/fa";
import { useState } from "react";
import { packages } from "../data/packages";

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
            className="w-full bg-[#fbf9f6] py-20 lg:py-24"
        >
            <div className="max-w-[1280px] mx-auto px-6 lg:px-10">

                {/* SECTION HEADER */}
                <div className="text-center mb-12">
                    <p className="text-[#34734c] text-sm font-bold tracking-[2px] uppercase mb-3">
                        Our Packages
                    </p>

                    <h2 className="text-[#201f19] text-3xl md:text-4xl font-extrabold">
                        Select Your Journey
                    </h2>

                    <p className="text-[#777168] mt-3 max-w-xl mx-auto">
                        Choose your ATV adventure and discover the
                        exciting side of Bali.
                    </p>
                </div>

                {/* PACKAGE GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">

                    {packages.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white self-start rounded-2xl border border-[#eae6e0] shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300"
                        >

                            {/* IMAGE */}
                            <div className="relative h-[230px] p-2">
                                <div className="relative w-full h-full rounded-xl overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-cover"
                                    />

                                    <span className="absolute top-3 left-3 bg-[#34734c] text-white text-[10px] font-bold tracking-wide px-3 py-1.5 rounded-full">
                                        {item.badge}
                                    </span>
                                </div>
                            </div>

                            <div className="px-4 pb-4 flex flex-col flex-1">

                                {/* TITLE */}
                                <h3 className="text-[#285c3c] text-base font-bold leading-snug min-h-[48px]">
                                    {item.title}
                                </h3>

                                {/* RATING */}
                                <div className="flex items-center gap-2 mt-3 text-xs">
                                    <div className="flex items-center gap-1 text-[#e5a52e]">
                                        <FaStar />
                                        <span className="text-[#201f19] font-bold">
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
                                    className="w-full mt-4 py-2.5 flex items-center justify-center gap-2 border border-[#dce5dc] rounded-lg text-[#34734c] text-xs font-bold hover:bg-[#f0f4ed] transition-colors"
                                >
                                    {expandedPackages.includes(item.id)
                                        ? "Show Less"
                                        : "What's Included"}

                                    <span className={`transition-transform duration-300 ${
                                        expandedPackages.includes(item.id) ? "rotate-180" : ""
                                    }`}>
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
                                        <div>
                                            <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                Session Times
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {item.sessions.map((time) => (
                                                    <span
                                                        key={time}
                                                        className="inline-flex items-center gap-1 border border-[#eae6e0] bg-[#fbf9f6] rounded-full px-2 py-1 text-[10px] text-[#514940]"
                                                    >
                                                        <FaRegClock className="text-[#34734c]" />
                                                        {time}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* WHAT'S INCLUDED */}
                                        <div className="mt-5">
                                            <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                What's Included
                                            </p>

                                            <ul className="space-y-1">
                                                {item.includes.map((feature) => (
                                                    <li
                                                        key={feature}
                                                        className="flex items-center gap-2 text-[11px] text-[#514940]"
                                                    >
                                                        <FaCheckCircle className="text-[#34734c] text-[10px] shrink-0" />
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* TRACK HIGHLIGHTS */}
                                        <div className="mt-5">
                                            <p className="text-[10px] font-bold tracking-widest text-[#777168] uppercase mb-2">
                                                Track Highlights
                                            </p>

                                            <div className="flex flex-wrap gap-1.5">
                                                {item.highlights.map((highlight) => (
                                                    <span
                                                        key={highlight}
                                                        className="bg-[#f0f4ed] text-[#514940] text-[10px] px-2.5 py-1 rounded-full"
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
                                    <p className="text-[10px] tracking-widest uppercase text-[#777168] mb-2">
                                        Price
                                    </p>

                                    <p className="text-sm font-bold text-[#201f19]">
                                        IDR {item.singlePrice}
                                        <span className="text-[10px] font-normal text-[#8a857b]">
                                            {" "}/ Single ATV
                                        </span>
                                    </p>

                                    <p className="text-sm font-bold text-[#201f19] mt-1">
                                        IDR {item.tandemPrice}
                                        <span className="text-[10px] font-normal text-[#8a857b]">
                                            {" "}/ Tandem ATV
                                        </span>
                                    </p>
                                </div>

                                {/* BUTTONS */}
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    <Link
                                        href={`/packages/${item.slug}`}
                                        className="flex items-center justify-center border border-[#514940] text-[#514940] hover:bg-[#514940] hover:text-white rounded-full py-2 text-xs font-semibold transition-colors"
                                    >
                                        View Full Details
                                    </Link>

                                    <Link
                                        href="/contact"
                                        className="flex items-center justify-center bg-[#34734c] hover:bg-[#285c3c] text-white rounded-full py-2 text-xs font-semibold transition-colors"
                                    >
                                        Book Now
                                    </Link>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
