import Image from "next/image";
import Link from "next/link";
import {
    FaWhatsapp,
    FaInstagram,
    FaFacebookF,
    FaArrowUpRightFromSquare,
} from "react-icons/fa6";

export default function Footer() {
    const whatsappNumber = "6282233083081";

    const whatsappMessage = encodeURIComponent(
        "Hello! I'm interested in booking an ATV adventure in Bali."
    );

    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full overflow-hidden">

            {/* TOP CTA SECTION */}
            <section className="bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl">

                    {/* ATV EXPERIENCE IMAGE */}
                    <section className="bg-[#fbf9f6] px-5 pb-14 sm:pb-16">
                        <div className="mx-auto max-w-7xl">

                            <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden rounded-2xl sm:rounded-3xl">

                                <Image
                                    src="/images/atv-footer.jpg"
                                    alt="ATV adventure experience in Bali with riders exploring tropical jungle trails"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 1280px"
                                    className="object-cover object-center"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                                <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
                                    <p className="text-xs font-semibold tracking-[2px] text-white/80">
                                        THE BALI ATV EXPERIENCE
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold text-white sm:text-3xl">
                                        Explore. Ride. Make Memories.
                                    </h3>
                                </div>

                            </div>

                        </div>
                    </section>

                    <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_0.6fr]">

                        {/* CTA TEXT */}
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2">
                                <span className="h-2 w-2 rounded-full bg-[#34734c]" />
                                <span className="text-[11px] font-bold tracking-[2px] text-[#34734c]">
                                    LET'S EXPLORE BALI
                                </span>
                            </div>

                            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-[#201f19] sm:text-5xl lg:text-6xl">
                                Your next adventure
                                <span className="block font-semibold italic text-[#34734c]">
                                    starts here.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-sm leading-7 text-[#514940] sm:text-base">
                                Trade ordinary days for extraordinary trails.
                                Discover the wild side of Bali and create
                                unforgettable memories with Ride ATV Bali.
                            </p>
                        </div>

                        {/* CTA CARD */}
                        <div className="rounded-2xl bg-[#285c3c] p-6 text-white shadow-xl sm:p-8">

                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                                    <FaWhatsapp size={23} />
                                </div>

                                <span className="text-xs font-semibold tracking-widest text-white/60">
                                    BOOK IN MINUTES
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold">
                                Ride with us.
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-white/75">
                                Have questions or ready to book?
                                Our team is happy to help you plan
                                your ATV experience.
                            </p>

                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#285c3c] transition duration-300 hover:bg-[#e8eee8] hover:shadow-lg"
                            >
                                <FaWhatsapp size={19} />
                                Book Your Ride
                                <FaArrowUpRightFromSquare size={13} />
                            </a>

                        </div>
                    </div>

                    {/* DECORATIVE LINE */}
                    <div className="mt-16 flex items-center gap-4">
                        <span className="h-px flex-1 bg-[#dedbd4]" />
                        <span className="text-[10px] font-bold tracking-[3px] text-[#34734c]">
                            EXPLORE. RIDE. REPEAT.
                        </span>
                        <span className="h-px flex-1 bg-[#dedbd4]" />
                    </div>

                </div>
            </section>


            {/* MAIN FOOTER */}
            <section className="bg-[#285c3c] px-5 pb-8 pt-14 text-white sm:pt-16">
                <div className="mx-auto max-w-7xl">

                    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                        {/* BRAND */}
                        <div className="sm:col-span-2 lg:col-span-1">

                            <Link href="/" className="inline-block">
                                <img
                                    src="/images/logo-ride-atv-bali.png"
                                    alt="Ride ATV Bali"
                                    className="h-14 w-auto object-contain brightness-0 invert"
                                />
                            </Link>

                            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
                                Experience Bali beyond the ordinary.
                                Discover exciting ATV adventures through
                                tropical trails and beautiful landscapes.
                            </p>

                            <div className="mt-6 flex items-center gap-3">

                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white hover:bg-white hover:text-[#285c3c]"
                                >
                                    <FaInstagram size={17} />
                                </a>

                                <a
                                    href="https://www.facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white hover:bg-white hover:text-[#285c3c]"
                                >
                                    <FaFacebookF size={15} />
                                </a>

                            </div>
                        </div>


                        {/* QUICK LINKS */}
                        <div>
                            <h4 className="mb-6 text-sm font-bold tracking-wider">
                                EXPLORE
                            </h4>

                            <ul className="space-y-4 text-sm text-white/70">
                                <li>
                                    <Link href="/" className="transition hover:pl-1 hover:text-white">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#packages" className="transition hover:pl-1 hover:text-white">
                                        ATV Packages
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#about" className="transition hover:pl-1 hover:text-white">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/blog" className="transition hover:pl-1 hover:text-white">
                                        Travel Blog
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#contact" className="transition hover:pl-1 hover:text-white">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>


                        {/* EXPERIENCES */}
                        <div>
                            <h4 className="mb-6 text-sm font-bold tracking-wider">
                                EXPERIENCES
                            </h4>

                            <ul className="space-y-4 text-sm text-white/70">
                                <li>
                                    <Link href="/#packages" className="transition hover:pl-1 hover:text-white">
                                        ATV Adventure
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#packages" className="transition hover:pl-1 hover:text-white">
                                        Jungle Trails
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#packages" className="transition hover:pl-1 hover:text-white">
                                        River Adventure
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#packages" className="transition hover:pl-1 hover:text-white">
                                        Bali Outdoor Activities
                                    </Link>
                                </li>
                            </ul>
                        </div>


                        {/* CONTACT */}
                        <div>
                            <h4 className="mb-6 text-sm font-bold tracking-wider">
                                GET IN TOUCH
                            </h4>

                            <p className="text-sm leading-7 text-white/70">
                                Planning your Bali adventure?
                                Get in touch with our team and
                                let's make it happen.
                            </p>

                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#c7e2ca]"
                            >
                                <FaWhatsapp size={17} />
                                Chat on WhatsApp
                            </a>
                        </div>

                    </div>


                    {/* BOTTOM COPYRIGHT */}
                    <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">

                        <p>
                            © {currentYear} Ride ATV Bali. All rights reserved.
                        </p>

                        <p className="tracking-wider">
                            MADE FOR ADVENTURE IN BALI
                        </p>

                    </div>

                </div>
            </section>

        </footer>
    );
}
