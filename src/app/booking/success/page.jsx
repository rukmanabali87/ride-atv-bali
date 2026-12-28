import Link from "next/link";
import BookingConversionTracker from "@/app/components/BookingConversionTracker";

export const metadata = {
    title: "Booking Received",
    description: "Thank you for booking your Bali ATV adventure with Ride ATV Bali.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function BookingSuccessPage({ searchParams }) {
    const params = await searchParams;
    const bookingId = params?.bookingId || "-";

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#fbf9f6] px-5 pb-20 pt-32">
            <BookingConversionTracker bookingId={bookingId} />

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-[#34734c]/5 blur-3xl" />
            <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#c9ad7b]/10 blur-3xl" />

            <div className="relative mx-auto max-w-5xl">

                {/* Page Header */}
                <div className="mb-10 text-center">

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#34734c]">
                        Ride ATV Bali
                    </p>

                    <h1 className="text-3xl font-extrabold tracking-tight text-[#201f19] sm:text-4xl">
                        Your Adventure Awaits!
                    </h1>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#777168] sm:text-base">
                        Thank you for choosing Ride ATV Bali.
                        Your booking has been received and we are checking
                        your payment.
                    </p>

                </div>

                {/* Main Card */}
                <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#e9e6df] bg-white shadow-[0_15px_60px_rgba(40,35,25,0.08)]">

                    {/* Green Header */}
                    <div className="relative overflow-hidden bg-[#285c3c] px-6 py-10 text-center sm:px-10">

                        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/10" />
                        <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-white/10" />

                        <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-10 w-10 text-white"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                            </svg>

                        </div>

                        <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                            Payment Status
                        </p>

                        <h2 className="relative mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                            Thank You!
                        </h2>

                        <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/80">
                            We have received your return from the payment
                            page. Your transaction is currently being verified.
                        </p>

                    </div>

                    {/* Card Content */}
                    <div className="px-6 py-8 sm:px-10">

                        {/* Verification Status */}
                        <div className="flex items-center justify-center">

                            <span className="inline-flex items-center gap-2 rounded-full border border-[#e8d9b8] bg-[#fbf6e9] px-4 py-2 text-xs font-bold text-[#99712f]">

                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c49a4a] opacity-50" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c49a4a]" />
                                </span>

                                Payment Verification in Progress

                            </span>

                        </div>

                        <div className="mt-8 text-center">

                            <p className="text-xs font-semibold uppercase tracking-wider text-[#918b82]">
                                Your Booking Reference
                            </p>

                            <div className="mt-3 rounded-2xl border border-dashed border-[#34734c]/40 bg-[#f3f7f2] px-4 py-5">

                                <p className="break-all text-base font-extrabold tracking-wide text-[#285c3c] sm:text-lg">
                                    {bookingId}
                                </p>

                            </div>

                            <p className="mt-3 text-xs leading-relaxed text-[#89847b]">
                                Please keep your Booking ID for future reference
                                and communication with our team.
                            </p>

                        </div>

                        {/* Information Box */}
                        <div className="mt-8 rounded-2xl border border-[#e9e6df] bg-[#fbfaf8] p-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4ee] text-[#34734c]">

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="h-5 w-5"
                                    >
                                        <path d="M12 8v4" />
                                        <path d="M12 16h.01" />
                                        <circle cx="12" cy="12" r="9" />
                                    </svg>

                                </div>

                                <div>

                                    <h3 className="text-sm font-bold text-[#201f19]">
                                        What happens next?
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-[#777168] sm:text-sm">
                                        Our system is verifying your payment.
                                        Once the transaction is successfully
                                        confirmed, you will receive a payment
                                        confirmation email.
                                    </p>

                                    <p className="mt-2 text-xs leading-relaxed text-[#777168] sm:text-sm">
                                        Your booking will only be confirmed
                                        after payment verification.
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                            <Link
                                href="/"
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#34734c] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#34734c]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#285c3c]"
                            >
                                Back to Homepage

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="h-4 w-4"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>

                            </Link>

                            <a
                                href={`https://wa.me/6282233083081?text=${encodeURIComponent(
`Hello Ride ATV Bali Team!

I have just completed the payment process and would like to check my booking payment status.

My Booking ID: ${bookingId}

Could you please help me verify my payment?

Thank you!`
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#dedbd4] bg-white px-6 py-3.5 text-sm font-bold text-[#34734c] transition hover:border-[#34734c] hover:bg-[#f3f7f2]"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="h-5 w-5"
                                    >
                                        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.93 0-3.19-1.24-6.18-3.48-8.42ZM12.08 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7.01c0 5.47-4.45 9.92-9.93 9.92Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                                    </svg>

                                    Contact Our Team
                            </a>

                        </div>

                    </div>

                </div>

                {/* Footer Note */}
                <p className="mt-8 text-center text-xs leading-relaxed text-[#99938a]">
                    Need assistance with your booking?
                    Our Ride ATV Bali team is here to help.
                </p>

            </div>

        </main>
    );
}
