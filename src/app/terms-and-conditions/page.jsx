export const metadata = {
    title: "Terms & Conditions",
    description:
        "Booking terms, rider age requirements, safety rules, and liability guidelines for Bali ATV quad bike tours booked on Ride ATV Bali.",
    alternates: {
        canonical: "/terms-and-conditions",
    },
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-20 pt-32 sm:pt-36">
            <article className="mx-auto max-w-3xl rounded-3xl border border-[#eae6de] bg-white p-7 sm:p-10 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#34734c]">
                    Legal &amp; Safety
                </p>
                <h1 className="mt-2 text-3xl font-extrabold text-[#201f19] sm:text-4xl">
                    Terms &amp; Conditions
                </h1>
                <p className="mt-2 text-xs text-[#8a857b]">
                    Effective Date: December 2026 • Ride ATV Bali (rideatvbali.com)
                </p>

                <div className="mt-8 space-y-6 text-sm leading-7 text-[#514940]">
                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            1. Booking &amp; Payment
                        </h2>
                        <p className="mt-2">
                            All rates listed on <strong>rideatvbali.com</strong>{" "}
                            are quoted in Indonesian Rupiah (IDR) and include the
                            facilities stated on the respective package page.
                            Bookings paid via <strong>Online Payment</strong> are
                            confirmed once payment verification is completed by
                            Xendit. Bookings submitted under{" "}
                            <strong>Pay on the Spot</strong> are subject to slot
                            confirmation with our team via WhatsApp/email prior to
                            arrival.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            2. Rider Age &amp; Health Requirements
                        </h2>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5">
                            <li>
                                <strong>Single ATV Driver:</strong> Minimum age 16
                                years old (up to 60–65 years old in good physical
                                health).
                            </li>
                            <li>
                                <strong>Tandem ATV Passenger:</strong> Children
                                aged 6+ may ride as a passenger behind an adult
                                driver or instructor.
                            </li>
                            <li>
                                ATV off-roading is{" "}
                                <strong>not recommended</strong> for pregnant
                                travelers, guests with severe back/neck injuries,
                                heart conditions, or epilepsy.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            3. Mandatory Safety Rules
                        </h2>
                        <p className="mt-2">
                            All participants must wear the provided safety helmet
                            and boots, attend the pre-ride briefing, and follow
                            the trail guide&apos;s instructions at all times.
                            Riders under the influence of alcohol or intoxicating
                            substances will be refused participation without
                            refund for safety reasons. Reckless driving causing
                            intentional damage to quad bikes may incur repair
                            charges per the track operator&apos;s on-site waiver.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            4. Hotel Transfers
                        </h2>
                        <p className="mt-2">
                            Base ticket prices are self-arrival rates at the
                            selected ATV basecamp unless stated otherwise.
                            Optional private hotel pickup and drop-off can be
                            arranged at an additional fee based on your hotel
                            zone in Bali.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-bold text-[#201f19]">
                            5. Insurance &amp; Liability
                        </h2>
                        <p className="mt-2">
                            Each ATV venue provides basic operator personal
                            accident insurance covering on-site activity
                            incidents according to the venue&apos;s policy terms.
                            We strongly advise international travelers to carry
                            comprehensive personal travel insurance covering
                            adventure sports in Indonesia.
                        </p>
                    </section>
                </div>
            </article>
        </main>
    );
}
