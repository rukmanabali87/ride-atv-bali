"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";

export default function classNavbar() {
    const [isToggle, setToggle] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const menuItems = [
        { name: "HOME", href: "#home" },
        { name: "PACKAGES", href: "#packages" },
        { name: "ABOUT", href: "#about" },
        { name: "BLOG", href: "#blog" },
        { name: "CONTACT", href: "#contact" },
    ];

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Navbar selalu terlihat di bagian paling atas
            if (currentScrollY < 80) {
                setIsVisible(true);
            }
            // Scroll ke bawah: sembunyikan Navbar
            else if (currentScrollY > lastScrollY && !isToggle) {
                setIsVisible(false);
            }
            // Scroll ke atas: tampilkan Navbar
            else if (currentScrollY < lastScrollY) {
                setIsVisible(true);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isToggle]);

    const showNavbar = () => {
        setIsVisible(true);
    };

    return (
        <>
            {/* NAVBAR */}
            <nav
                className={`
                    fixed top-0 left-0 w-full
                    bg-[#fbf9f6]
                    border-b border-[#eae6e0]
                    z-50
                    transition-transform duration-500 ease-in-out
                    ${isVisible ? "translate-y-0" : "-translate-y-full"}
                `}
            >
                <div className="max-w-[1150px] mx-auto px-6 lg:px-10">

                    <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[80px]">

                        {/* LOGO */}
                        <div className="flex items-center justify-start">
                            <Link href="/" className="inline-flex items-center">
                                <img
                                    src="/images/logo-ride-atv-bali.png"
                                    alt="Quad ATV Bali"
                                    className="h-[48px] w-auto object-contain"
                                />
                            </Link>
                        </div>

                        {/* DESKTOP MENU */}
                        <div className="hidden lg:flex items-center justify-center">
                            <ul className="flex items-center gap-12 xl:gap-10 list-none mb-0">
                                {menuItems.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className="text-[15px] font-semibold tracking-[1.5px] text-[#514940] hover:text-[#34734c] transition-colors duration-300"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* BOOK NOW */}
                        <div className="hidden lg:flex justify-end">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-[#34734c] hover:bg-[#285c3c] text-white px-6 py-3 rounded-full text-[16px] font-semibold transition-all duration-300"
                            >
                                <FaWhatsapp className="text-[22px]" />
                                <span>Book Now</span>
                            </Link>
                        </div>

                        {/* MOBILE TOGGLE */}
                        <div className="flex lg:hidden justify-end col-span-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setToggle(!isToggle);
                                    setIsVisible(true);
                                }}
                                className="text-[#34734c] text-3xl"
                                aria-label="Toggle navigation"
                            >
                                {isToggle ? <FiX /> : <FiMenu />}
                            </button>
                        </div>

                    </div>

                    {/* MOBILE MENU */}
                    {isToggle && (
                        <div className="lg:hidden pb-6 border-t border-[#eae6e0]">
                            <ul className="flex flex-col gap-5 pt-6 list-none mb-0">
                                {menuItems.map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setToggle(false)}
                                            className="block text-[15px] font-semibold tracking-wider text-[#514940] hover:text-[#34734c]"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}

                                <li>
                                    <Link
                                        href="/contact"
                                        onClick={() => setToggle(false)}
                                        className="inline-flex items-center justify-center gap-3 bg-[#34734c] text-white px-7 py-4 rounded-full font-semibold"
                                    >
                                        <FaWhatsapp className="text-xl" />
                                        Book Now
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    )}

                </div>
            </nav>

            {/* SHOW NAVBAR BUTTON */}
            {!isVisible && (
                <button
                    type="button"
                    onClick={showNavbar}
                    aria-label="Show navigation"
                    className="
                        fixed top-0 right-8 z-[60]
                        flex items-center justify-center
                        w-12 h-8
                        bg-[#34734c]
                        text-white
                        rounded-b-xl
                        shadow-lg
                        hover:bg-[#285c3c]
                        transition-all duration-300
                    "
                >
                    <FiChevronDown className="text-xl" />
                </button>
            )}
        </>
    );
}
