
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    FaChevronLeft,
    FaChevronRight,
    FaTimes,
} from "react-icons/fa";

export default function ProductGallery({ images = [], title = "" }) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const photos = images.filter(Boolean);

    const openGallery = (index) => {
        setActiveIndex(index);
        setIsOpen(true);
    };

    const nextImage = () => {
        setActiveIndex((current) => (current + 1) % photos.length);
    };

    const prevImage = () => {
        setActiveIndex(
        (current) => (current - 1 + photos.length) % photos.length
        );
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
        if (event.key === "Escape") setIsOpen(false);
        if (event.key === "ArrowRight") nextImage();
        if (event.key === "ArrowLeft") prevImage();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        };
    }, [isOpen, photos.length]);

    if (photos.length === 0) return null;

    const visiblePhotos = photos.slice(0, 4);

    return (
        <>
        {/* Gallery Grid */}
        <div className="grid grid-cols-3 gap-2 content-start self-start">
            {/* Main Photo */}
            <button
            type="button"
            onClick={() => openGallery(0)}
            className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-2xl group"
            >
            <Image
                src={photos[0]}
                alt={title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            </button>

            {/* Three Small Photos */}
            {visiblePhotos.slice(1).map((photo, index) => {
            const actualIndex = index + 1;
            const remaining = photos.length - 4;

            return (
                <button
                key={photo}
                type="button"
                onClick={() => openGallery(actualIndex)}
                className="relative aspect-[4/3] overflow-hidden rounded-xl group"
                >
                <Image
                    src={photo}
                    alt={`${title} photo ${actualIndex + 1}`}
                    fill
                    sizes="(max-width: 768px) 33vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {actualIndex === 3 && remaining > 0 && (
                    <div className="absolute inset-0 bg-black/55 flex items-center justify-center text-white font-semibold">
                    +{remaining} Photos
                    </div>
                )}
                </button>
            );
            })}
        </div>

        {/* Fullscreen Carousel */}
        {isOpen && (
            <div
            className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
            >
            <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 z-20 text-white text-2xl p-3"
                aria-label="Close gallery"
            >
                <FaTimes />
            </button>

            <div className="absolute top-6 left-6 text-white text-sm">
                {activeIndex + 1} / {photos.length}
            </div>

            <button
                type="button"
                onClick={(event) => {
                event.stopPropagation();
                prevImage();
                }}
                className="absolute left-3 md:left-8 z-20 text-white text-2xl p-3"
                aria-label="Previous photo"
            >
                <FaChevronLeft />
            </button>

            <div
                className="relative w-full max-w-5xl h-[75vh]"
                onClick={(event) => event.stopPropagation()}
            >
                <Image
                src={photos[activeIndex]}
                alt={`${title} photo ${activeIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
                />
            </div>

            <button
                type="button"
                onClick={(event) => {
                event.stopPropagation();
                nextImage();
                }}
                className="absolute right-3 md:right-8 z-20 text-white text-2xl p-3"
                aria-label="Next photo"
            >
                <FaChevronRight />
            </button>
            </div>
        )}
        </>
    );
}
