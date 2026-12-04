import { DM_Sans, Dancing_Script } from "next/font/google";
import "./assets/css/tailwind.css";
import "./assets/css/materialdesignicons.min.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

const dm_sans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
});

const dancing_script = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing_script",
});

export const metadata = {
    title: "Quad ATV Bali | ATV Adventure Experience",
    description:
        "Discover exciting ATV adventures in Bali. Explore jungle trails, rivers, tunnels, and beautiful tropical landscapes.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="light scroll-smooth" dir="ltr">
            <body
                className={`${dm_sans.variable} ${dancing_script.variable} bg-white dark:bg-slate-900`}
            >
                <Navbar />

                <main>
                    {children}
                </main>

                <Footer />
                
                <FloatingButtons />
            </body>
        </html>
    );
}