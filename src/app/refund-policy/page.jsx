import Link from "next/link";

export const metadata = {
    title: "Refund & Cancellation Policy",
    description:
        "Transparent cancellation, rescheduling, weather, and refund policy for ATV bookings on Ride ATV Bali.",
    alternates: {
        canonical: "/refund-policy",
    },
};

export default function RefundPolicyPage() {
    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-20 pt-32 sm:pt-36">
            <article className="mx-auto max-w-3xl rounded-3xl border border-[#eae6de] bg-white p-7 sm:p-10 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#34734c]">
                    Customer Protection
                </p>
                <h1 className="mt-2 text-3xl font-extrabold text-[#201f19] sm:text-4xl">
                    Refund &amp; Cancellation Policy
                </h1>
                <p className="mt-2 text-xs text-[#8a857b]">
                    Effective Date: December 2026 • Ride ATV Bali (rideatvbali.com)
                </p>

                <div className="mt-8 space-y-6 text-sm leading-7 text-[#514940]">
                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            1. Free Cancellation &amp; Rescheduling (24+ Hours Notice)
                        </h2>
                        <p className="mt-2">
                            Plans change on holiday—we keep it simple:
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5">
                            <li>
                                <strong>24 hours or more before your tour date:</strong>{" "}
                                Eligible for a <strong>100% full refund</strong>{" "}
                                (minus any non-refundable third-party bank/FX fees,
                                if applicable) or <strong>free date rescheduling</strong>{" "}
                                subject to slot availability.
                            </li>
                            <li>
                                <strong>Less than 24 hours before tour start:</strong>{" "}
                                Cancellations within 24 hours or no-shows on the
                                activity day are non-refundable, though we will
                                always try our best to assist with same-day time
                                adjustments if slots allow.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            2. Tropical Weather Policy
                        </h2>
                        <p className="mt-2">
                            Quad biking is an all-weather off-road adventure and
                            operates normally during light to moderate tropical
                            rain. However, if the track operator suspends or
                            cancels sessions due to severe weather or unsafe river
                            conditions, you may choose either a{" "}
                            <strong>free reschedule</strong> to another date or a{" "}
                            <strong>full refund</strong>.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            3. How to Request a Cancellation or Refund
                        </h2>
                        <p className="mt-2">
                            Send your <strong>Booking ID</strong> and registered
                            email address via WhatsApp to{" "}
                            <strong>+62 822-3308-3081</strong> or email{" "}
                            <a
                                href="mailto:info@rideatvbali.com"
                                className="font-semibold text-[#34734c] underline"
                            >
                                info@rideatvbali.com
                            </a>
                            . Approved refunds for online Xendit payments are
                            initiated within 2–3 business days and typically
                            appear on your card/account within 5–10 business days
                            depending on your issuing bank.
                        </p>
                    </section>

                    <div className="pt-4">
                        <Link
                            href="/contact"
                            className="inline-flex items-center rounded-full bg-[#34734c] px-6 py-3 text-xs font-bold text-white transition hover:bg-[#285c3c]"
                        >
                            Contact Support Desk
                        </Link>
                    </div>
                </div>
            </article>
        </main>
    );
}
