import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
    title: "Payment Not Completed",
    description: "Your online payment was not completed.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function BookingCancelPage({ searchParams }) {
    const params = await searchParams;
    const bookingId = params?.bookingId || "-";

    const whatsappUrl =
        "https://wa.me/6282233083081?text=" +
        encodeURIComponent(
            `Hello Ride ATV Bali! My online payment was interrupted (Booking ID: ${bookingId}). Could you help me complete or switch my booking?`
        );

    return (
        <main className="min-h-screen bg-[#fbf9f6] px-5 pb-20 pt-36">
            <div className="mx-auto max-w-lg rounded-3xl border border-[#e9e6df] bg-white p-8 text-center shadow-sm">
                <span className="inline-block rounded-full bg-[#fdf3e7] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#b36b1e]">
                    Payment Incomplete
                </span>

                <h1 className="mt-4 text-2xl font-extrabold text-[#201f19] sm:text-3xl">
                    Payment Not Completed
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-[#777168]">
                    No worries—your payment session was cancelled or expired before
                    completion. You can choose a package again (or reserve with Pay
                    on the Spot) or message our team on WhatsApp for assistance.
                </p>

                <div className="mt-6 rounded-xl border border-dashed border-[#dcd8cf] bg-[#fbfaf7] px-4 py-3">
                    <p className="text-xs text-[#8a857b]">Booking Reference</p>
                    <p className="mt-1 text-sm font-bold text-[#201f19]">
                        {bookingId}
                    </p>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Link
                        href="/packages"
                        className="flex flex-1 items-center justify-center rounded-xl bg-[#34734c] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#285c3c]"
                    >
                        Browse ATV Packages
                    </Link>

                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#34734c] px-5 py-3.5 text-sm font-bold text-[#34734c] transition hover:bg-[#f0f4ed]"
                    >
                        <FaWhatsapp className="text-lg" />
                        Help via WhatsApp
                    </a>
                </div>
            </div>
        </main>
    );
}
