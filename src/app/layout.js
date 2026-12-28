import { DM_Sans, Dancing_Script } from "next/font/google";
import "./assets/css/tailwind.css";
import "./assets/css/materialdesignicons.min.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import GoogleTracking from "./components/GoogleTracking";

const dm_sans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
});

const dancing_script = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing_script",
});

export const metadata = {
    metadataBase: new URL("https://rideatvbali.com"),
    title: {
        default:
            "Ride ATV Bali | Ubud ATV & Quad Bike Adventure Packages (Gorilla Cave & Waterfall)",
        template: "%s | Ride ATV Bali",
    },
    description:
        "Book Bali's best ATV & quad bike adventures in Ubud, Silakarang, Payangan & Bongkasa. Ride through Gorilla Cave, Dragon Cave, waterfalls & rice terraces—gear, guide & lunch included.",
    keywords: [
        "Bali ATV",
        "Ubud ATV ride",
        "Bali quad bike adventure",
        "Gorilla Cave ATV Bali",
        "Silakarang ATV Bali",
        "Dragon Cave ATV Ubud",
        "Payangan ATV Bali",
        "Ride ATV Bali",
    ],
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Ride ATV Bali | Ubud Quad Bike & Gorilla Cave ATV Adventures",
        description:
            "Compare 6 top-rated Bali ATV tracks near Ubud—Single ATV from IDR 500k, Tandem IDR 700k for 2 riders. Safety gear, guide, shower & lunch included.",
        url: "https://rideatvbali.com",
        siteName: "Ride ATV Bali",
        images: [
            {
                url: "/images/atv/atv-jungle-hero.jpg",
                width: 1200,
                height: 800,
                alt: "Ride ATV Bali – Ubud Jungle Quad Bike Adventure",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Ride ATV Bali | Ubud ATV & Quad Bike Adventures",
        description:
            "Explore Bali's iconic Gorilla Cave, Dragon Cave, waterfalls & rice terraces by ATV. Instant online booking or Pay on the Spot.",
        images: ["/images/atv/atv-jungle-hero.jpg"],
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="light scroll-smooth" dir="ltr">
            <body
                className={`${dm_sans.variable} ${dancing_script.variable} bg-white dark:bg-slate-900`}
            >
                <GoogleTracking />

                <Navbar />

                <main>{children}</main>

                <Footer />

                <FloatingButtons />
            </body>
        </html>
    );
}
