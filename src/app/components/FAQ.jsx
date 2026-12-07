"use client";

import { useState } from "react";
import { FaPlus, FaMinus, FaWhatsapp } from "react-icons/fa";

import faqs from "../data/faqs";

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section
        id="faq"
        className="w-full bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24"
        >
        <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="mb-12 text-center lg:mb-14">
            <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#34734c]">
                Got Questions?
            </span>

            <h2 className="text-3xl font-bold leading-tight text-[#201f19] sm:text-4xl lg:text-5xl">
                Frequently Asked
                <span className="text-[#34734c]"> Questions.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#514940]">
                Everything you need to know before starting
                your Bali ATV adventure.
            </p>
            </div>

            {/* FAQ List */}
            <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((faq, index) => {
                const isOpen = activeIndex === index;

                return (
                <div
                    key={faq.id}
                    className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                        ? "border-[#34734c]/40 shadow-sm"
                        : "border-[#e9e5dc]"
                    }`}
                >
                    <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                    <span className="text-sm font-semibold leading-relaxed text-[#201f19] sm:text-base">
                        {faq.question}
                    </span>

                    <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                            ? "bg-[#34734c] text-white"
                            : "bg-[#edf3ee] text-[#34734c]"
                        }`}
                    >
                        {isOpen ? (
                        <FaMinus size={11} />
                        ) : (
                        <FaPlus size={11} />
                        )}
                    </span>
                    </button>

                    <div
                    id={`faq-answer-${faq.id}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                    >
                    <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#514940] sm:px-6 sm:pb-6">
                        {faq.answer}
                        </p>
                    </div>
                    </div>
                </div>
                );
            })}
            </div>

            {/* Bottom Contact CTA */}
            <div className="mt-12 text-center">
            <h3 className="text-lg font-bold text-[#201f19] sm:text-xl">
                Still Have Questions?
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#514940]">
                Our team is happy to help you plan your ATV adventure in Bali.
            </p>

            <a
                href="https://wa.me/6282233083081"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#34734c] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#285c3c]"
            >
                <FaWhatsapp size={17} />
                Ask Us on WhatsApp
            </a>
            </div>

        </div>
        </section>
    );
}
