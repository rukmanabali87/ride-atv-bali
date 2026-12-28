"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiMenu, FiX, FiChevronDown, FiArrowUpRight } from "react-icons/fi";

export default function Navbar() {
    const [isToggle, setToggle] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    const menuItems = [
        { name: "HOME", href: "/" },
        { name: "PACKAGES", href: "/packages" },
        { name: "ABOUT", href: "/about" },
        { name: "FAQ", href: "/#faq" },
        { name: "CONTACT", href: "/contact" },
    ];

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY < 80) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY && !isToggle) {
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY) {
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
                                <Image
                                    src="/images/logo-ride-atv-bali.png"
                                    alt="Ride ATV Bali"
                                    width={150}
                                    height={48}
                                    priority
                                    className="h-[48px] w-auto object-contain"
                                />
                            </Link>
                        </div>

                        {/* DESKTOP MENU */}
                        <div className="hidden lg:flex items-center justify-center">
                            <ul className="flex items-center gap-10 list-none mb-0">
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
                                href="/packages"
                                className="inline-flex items-center gap-2 bg-[#34734c] hover:bg-[#285c3c] text-white px-6 py-3 rounded-full text-[15px] font-semibold transition-all duration-300"
                            >
                                <span>Book Now</span>
                                <FiArrowUpRight className="text-[19px]" />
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
                                        href="/packages"
                                        onClick={() => setToggle(false)}
                                        className="inline-flex items-center justify-center gap-2 bg-[#34734c] text-white px-7 py-3.5 rounded-full font-semibold"
                                    >
                                        Book Now
                                        <FiArrowUpRight className="text-lg" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    )}
                </div>
            </nav>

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
