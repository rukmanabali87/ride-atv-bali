import Link from "next/link";

export default async function BookingSuccessPage({ searchParams }) {
    const params = await searchParams;
    const bookingId = params?.bookingId || "-";

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#fbf9f6] px-5 pb-20 pt-32">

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

                            <Link
                                href="/contact"
                                className="flex flex-1 items-center justify-center rounded-xl border border-[#dedbd4] bg-white px-6 py-3.5 text-sm font-bold text-[#34734c] transition hover:border-[#34734c] hover:bg-[#f3f7f2]"
                            >
                                Contact Our Team
                            </Link>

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
