"use client";

import { FaWhatsapp, FaArrowUp } from "react-icons/fa6";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function FloatingButtons() {
    const whatsappNumber = "6282233083081";
    const message = encodeURIComponent(
        "Hello Ride ATV Bali! I'm interested in booking an ATV adventure in Bali."
    );

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            <button
                onClick={scrollToTop}
                aria-label="Back to top"
                className="fixed bottom-24 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#201f19] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#34734c] hover:text-white"
            >
                <FaArrowUp size={17} />
            </button>

            <a
                href={`https://wa.me/${whatsappNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("floating_button")}
                aria-label="Chat with us on WhatsApp"
                className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#34734c] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#285c3c]"
            >
                <FaWhatsapp size={24} />
                <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#34734c] opacity-20" />
            </a>
        </>
    );
}
