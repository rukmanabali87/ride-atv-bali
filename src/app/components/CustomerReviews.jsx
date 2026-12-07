
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaGlobeAsia } from "react-icons/fa";

import reviews from "../data/reviews";

export default function CustomerReviews() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);
    const [isPaused, setIsPaused] = useState(false);
    const [direction, setDirection] = useState(1);

    // Responsive slides
    useEffect(() => {
        const updateLayout = () => {
        if (window.innerWidth < 640) {
            setItemsPerPage(1);
        } else if (window.innerWidth < 1024) {
            setItemsPerPage(2);
        } else {
            setItemsPerPage(3);
        }
        };

        updateLayout();
        window.addEventListener("resize", updateLayout);

        return () => window.removeEventListener("resize", updateLayout);
    }, []);

    const maxIndex = Math.max(0, reviews.length - itemsPerPage);

    const goToSlide = useCallback((index, newDirection) => {
        setDirection(newDirection);
        setActiveIndex(Math.max(0, Math.min(index, maxIndex)));
    }, [maxIndex]);

    const nextSlide = useCallback(() => {
        if (maxIndex === 0) return;

        const next = activeIndex >= maxIndex ? 0 : activeIndex + 1;
        goToSlide(next, 1);
    }, [activeIndex, maxIndex, goToSlide]);

    // Auto slide
    useEffect(() => {
        if (isPaused || maxIndex === 0) return;

        const timer = setInterval(() => {
        setDirection(1);
        setActiveIndex((current) =>
            current >= maxIndex ? 0 : current + 1
        );
        }, 3000);

        return () => clearInterval(timer);
    }, [isPaused, maxIndex]);

    // Visible reviews
    const visibleReviews = reviews.slice(
        activeIndex,
        activeIndex + itemsPerPage
    );

    const variants = {
        enter: (direction) => ({
        x: direction > 0 ? 45 : -45,
        opacity: 0,
        }),
        center: {
        x: 0,
        opacity: 1,
        },
        exit: (direction) => ({
        x: direction > 0 ? -45 : 45,
        opacity: 0,
        }),
    };

    if (!reviews.length) return null;

    return (
        <section
        id="customer-reviews"
        className="w-full bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24"
        >
        <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="mb-12 text-center">
            <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#34734c]">
                Guest Experiences
            </span>

            <h2 className="text-3xl font-bold leading-tight text-[#201f19] sm:text-4xl lg:text-5xl">
                What Our Guests
                <span className="text-[#34734c]"> Say.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#514940]">
                Every adventure creates a story. Discover experiences
                shared by travelers who explored Bali with us.
            </p>
            </div>

            {/* Carousel */}
            <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsPaused(false);
                }
            }}
            >
            <div className="relative overflow-hidden">
                <AnimatePresence
                initial={false}
                custom={direction}
                mode="wait"
                >
                <motion.div
                    key={`${activeIndex}-${itemsPerPage}`}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                    x: {
                        type: "spring",
                        stiffness: 180,
                        damping: 25,
                        mass: 0.8,
                    },
                    opacity: { duration: 0.35 },
                    }}
                    drag={maxIndex > 0 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    onDragEnd={(event, info) => {
                    if (info.offset.x < -60) nextSlide();
                    if (info.offset.x > 60) {
                        goToSlide(
                        activeIndex >= maxIndex ? 0 : activeIndex + 1,
                        -1
                        );
                    }
                    }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {visibleReviews.map((review) => (
                    <article
                        key={review.id}
                        className="flex min-w-0 flex-col rounded-2xl border border-[#e9e5dc] bg-white p-6 transition-shadow duration-300 hover:shadow-lg sm:p-7"
                    >
                        {/* Quote */}
                        <div className="mb-6 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf3ee] text-[#34734c]">
                            <FaQuoteLeft size={18} />
                        </div>

                        <span className="text-xs font-medium text-[#8a9189]">
                            {review.date}
                        </span>
                        </div>

                        {/* Review */}
                        <p className="mb-8 flex-1 text-base leading-relaxed text-[#514940]">
                        “{review.review}”
                        </p>

                        {/* Customer */}
                        <div className="flex items-center gap-3 border-t border-[#eeeae3] pt-5">
                        {review.image ? (
                            <Image
                            src={review.image}
                            alt={review.name}
                            width={44}
                            height={44}
                            className="h-11 w-11 shrink-0 rounded-full object-cover"
                            />
                        ) : (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#34734c] text-sm font-bold text-white">
                            {review.initial}
                            </div>
                        )}

                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-[#201f19]">
                            {review.name}
                            </h3>

                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#77736c]">
                            <FaGlobeAsia size={11} />
                            {review.country}
                            </p>
                        </div>
                        </div>
                    </article>
                    ))}
                </motion.div>
                </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                    key={index}
                    type="button"
                    onClick={() =>
                    goToSlide(index, index > activeIndex ? 1 : -1)
                    }
                    aria-label={`Go to review group ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                        ? "w-7 bg-[#34734c]"
                        : "w-2.5 bg-[#c9d5cb] hover:bg-[#34734c]/60"
                    }`}
                />
                ))}
            </div>
            </div>

            {/* CTA */}
            <div className="mt-10 text-center">
            <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full bg-[#34734c] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#285c3c]"
            >
                Start Your Adventure
                <span aria-hidden="true">→</span>
            </a>
            </div>

        </div>
        </section>
    );
}
