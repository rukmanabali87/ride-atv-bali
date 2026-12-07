
import Image from "next/image";

const galleryImages = [
    {
        src: "/images/gallery/atv-water-splash.jpg",
        alt: "ATV riding through water at sunset in Bali",
        title: "Splash Through Adventure",
        className: "col-span-12 lg:col-span-7 lg:row-span-2",
    },
    {
        src: "/images/gallery/atv-rice-field.jpg",
        alt: "Guests enjoying an ATV ride in Bali rice fields",
        title: "Explore the Rice Fields",
        className: "col-span-6 lg:col-span-5",
    },
    {
        src: "/images/gallery/atv-stone-cave.jpg",
        alt: "Guests posing with ATVs at a stone cave attraction",
        title: "Discover Hidden Spots",
        className: "col-span-6 lg:col-span-5",
    },
    {
        src: "/images/gallery/atv-muddy-trail.jpg",
        alt: "ATV adventure through a muddy jungle trail",
        title: "Take on the Muddy Trails",
        className: "col-span-6 lg:col-span-6",
    },
    {
        src: "/images/gallery/atv-jungle-ride.jpg",
        alt: "Couple enjoying a tandem ATV ride in the jungle",
        title: "Ride Together",
        className: "col-span-6 lg:col-span-6",
    },
    ];

    export default function ATVGallery() {
    return (
        <section
        id="gallery"
        className="w-full bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24"
        >
        <div className="mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
                <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#34734c]">
                Our ATV Experience
                </span>

                <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[#201f19] sm:text-4xl lg:text-5xl">
                Moments Worth
                <span className="text-[#34734c]"> the Ride.</span>
                </h2>
            </div>

            <p className="max-w-md text-base leading-relaxed text-[#514940]">
                From muddy jungle trails to refreshing water splashes,
                discover unforgettable moments on your Bali ATV adventure.
            </p>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-12 gap-3 sm:gap-4 lg:auto-rows-[210px] lg:gap-5">
            {galleryImages.map((item, index) => (
                <div
                key={item.src}
                className={`group relative min-h-[180px] overflow-hidden rounded-2xl sm:min-h-[230px] lg:min-h-0 ${item.className}`}
                >
                <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                    index === 0
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 50vw, 40vw"
                    }
                    className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                        index === 3 ? "object-[center_30%]" : "object-center"
                    }`}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Image Caption */}
                <div className="absolute bottom-0 left-0 z-10 p-4 sm:p-5 lg:p-6">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                    {item.title}
                    </h3>
                </div>
                </div>
            ))}
            </div>

            {/* Bottom Text */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e7e2d9] pt-6 sm:flex-row">
            <p className="text-sm text-[#514940]">
                Every ride is a new story. Make yours in Bali.
            </p>

            <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full bg-[#34734c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#285c3c]"
            >
                Explore Our Packages
                <span aria-hidden="true">→</span>
            </a>
            </div>

        </div>
        </section>
    );
}
