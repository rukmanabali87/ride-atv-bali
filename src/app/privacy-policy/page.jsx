export const metadata = {
    title: "Privacy Policy",
    description:
        "Learn how Ride ATV Bali collects, uses, and protects your personal information when booking Bali ATV adventures online.",
    alternates: {
        canonical: "/privacy-policy",
    },
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-20 pt-32 sm:pt-36">
            <article className="mx-auto max-w-3xl rounded-3xl border border-[#eae6de] bg-white p-7 sm:p-10 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#34734c]">
                    Legal &amp; Privacy
                </p>
                <h1 className="mt-2 text-3xl font-extrabold text-[#201f19] sm:text-4xl">
                    Privacy Policy
                </h1>
                <p className="mt-2 text-xs text-[#8a857b]">
                    Effective Date: December 2026 • Ride ATV Bali (rideatvbali.com)
                </p>

                <div className="mt-8 space-y-6 text-sm leading-7 text-[#514940]">
                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            1. Information We Collect
                        </h2>
                        <p className="mt-2">
                            When you submit a booking request or inquiry on{" "}
                            <strong>rideatvbali.com</strong>, we collect only the
                            details necessary to process and coordinate your ATV
                            tour: your full name, email address, WhatsApp/phone
                            number, nationality, selected tour date, participant
                            count, optional hotel pickup details, and any special
                            notes you provide.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            2. How We Use Your Information
                        </h2>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5">
                            <li>
                                Confirming your ATV reservation, session time, and
                                optional hotel transfer with our partner basecamp.
                            </li>
                            <li>
                                Sending booking confirmation emails, payment
                                receipts, and important tour updates via email or
                                WhatsApp.
                            </li>
                            <li>
                                Processing secure online payments and preventing
                                fraudulent transactions.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            3. Payment Security (Xendit)
                        </h2>
                        <p className="mt-2">
                            Online payments are processed directly through{" "}
                            <strong>Xendit</strong>, a licensed and PCI-DSS
                            compliant payment gateway. Ride ATV Bali does not
                            collect or store your credit/debit card numbers, bank
                            credentials, or e-wallet PINs on our servers.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            4. Cookies, Analytics &amp; Advertising Measurement
                        </h2>
                        <p className="mt-2">
                            We may use cookies and standard web analytics tools
                            (such as Google Analytics and Google Ads conversion
                            tags) to understand website performance, measure
                            advertising effectiveness, and improve the booking
                            experience. You can manage or disable cookies at any
                            time in your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            5. Data Sharing &amp; Retention
                        </h2>
                        <p className="mt-2">
                            We never sell or rent your personal data. Relevant
                            reservation details (guest name, date, rider count,
                            and pickup location if requested) are shared strictly
                            with the assigned Bali ATV operator and driver
                            fulfilling your tour, as well as essential service
                            providers (Xendit for payments, Resend for booking
                            emails).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            6. Your Rights &amp; Contact
                        </h2>
                        <p className="mt-2">
                            To request access, correction, or deletion of your
                            personal booking data, please contact us at{" "}
                            <a
                                href="mailto:info@rideatvbali.com"
                                className="font-semibold text-[#34734c] underline"
                            >
                                info@rideatvbali.com
                            </a>{" "}
                            or WhatsApp{" "}
                            <strong>+62 822-3308-3081</strong>.
                        </p>
                    </section>
                </div>
            </article>
        </main>
    );
}
