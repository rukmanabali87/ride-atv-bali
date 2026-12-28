import {
    FaMapMarkedAlt,
    FaCalendarAlt,
    FaCreditCard,
    FaFlagCheckered,
} from "react-icons/fa";

const steps = [
    {
        number: "01",
        icon: FaMapMarkedAlt,
        title: "Choose Your ATV Track",
        description:
            "Compare 6 Ubud & Gianyar trails—from Gorilla Cave and Dragon Cave to private waterfall & pool tracks.",
    },
    {
        number: "02",
        icon: FaCalendarAlt,
        title: "Select Date & Riders",
        description:
            "Pick Single ATV (1 rider) or Tandem ATV (2 riders) for 1–16 travelers with instant group discounts.",
    },
    {
        number: "03",
        icon: FaCreditCard,
        title: "Pay Online or On Arrival",
        description:
            "Checkout securely online via Xendit or reserve with Pay on the Spot and confirm via WhatsApp.",
    },
    {
        number: "04",
        icon: FaFlagCheckered,
        title: "Gear Up & Hit the Trail",
        description:
            "Arrive at basecamp (or book optional hotel pickup), complete your safety briefing, and enjoy a 1.5-hour ride + lunch!",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="w-full bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
                    <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] text-[#34734c]">
                        Simple Booking Process
                    </span>

                    <h2 className="text-3xl font-bold leading-tight text-[#201f19] sm:text-4xl lg:text-5xl">
                        Your Adventure
                        <span className="text-[#34734c]"> Starts Here.</span>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#514940]">
                        Reserve your Bali quad bike experience in under 2 minutes.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="group relative rounded-2xl border border-[#e9e5dc] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#34734c]/40 hover:shadow-lg"
                            >
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#edf3ee] text-[#34734c] transition-colors duration-300 group-hover:bg-[#34734c] group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-3xl font-bold text-[#e8eee9]">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mb-3 text-lg font-bold text-[#201f19]">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-[#514940]">
                                    {step.description}
                                </p>

                                <div className="mt-6 h-1 w-10 rounded-full bg-[#34734c] transition-all duration-300 group-hover:w-16" />
                            </div>
                        );
                    })}
                </div>

                <div className="mt-10 text-center lg:mt-12">
                    <a
                        href="#packages"
                        className="inline-flex items-center gap-2 rounded-full bg-[#34734c] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#285c3c]"
                    >
                        Find Your ATV Adventure
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
