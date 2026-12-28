import {
    FaShieldHalved,
    FaUsers,
    FaTree,
    FaCalendarCheck,
} from "react-icons/fa6";

const features = [
    {
        id: 1,
        icon: FaShieldHalved,
        title: "Full Safety & Gear Included",
        description:
            "Every ride includes sanitized helmets, rubber boots, a guided practice lap, and basic activity insurance.",
    },
    {
        id: 2,
        icon: FaUsers,
        title: "Expert Local ATV Guides",
        description:
            "Friendly English-speaking instructors lead your group, assist beginners, and help capture photos along the track.",
    },
    {
        id: 3,
        icon: FaTree,
        title: "6 Iconic Ubud Trails",
        description:
            "Ride through Gorilla Face Cave, Dragon Cave, Elephant Tunnel, jungle waterfalls, rice fields, and mud circuits.",
    },
    {
        id: 4,
        icon: FaCalendarCheck,
        title: "Flexible Online Booking",
        description:
            "See transparent group pricing instantly—pay securely online via Xendit or reserve now and pay on the spot.",
    },
];

export default function WhyChooseUs() {
    return (
        <section
            id="why-choose-us"
            className="bg-[#fbf9f6] px-5 py-16 sm:py-20 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#34734c]/20 bg-[#34734c]/5 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#34734c]" />
                            <span className="text-[11px] font-bold tracking-[2px] text-[#34734c]">
                                THE RIDE ATV BALI DIFFERENCE
                            </span>
                        </div>

                        <h2 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[#201f19] sm:text-5xl lg:text-6xl">
                            More Than Just
                            <span className="block font-semibold italic text-[#34734c]">
                                an ATV Ride.
                            </span>
                        </h2>
                    </div>

                    <div className="lg:pb-2">
                        <p className="max-w-xl text-sm leading-7 text-[#514940] sm:text-base lg:ml-auto">
                            We partner directly with Ubud and Gianyar&apos;s best
                            private quad bike tracks so you get authentic off-road
                            trails, well-maintained automatic ATVs, hot showers,
                            post-ride lunch, and hassle-free booking.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className="group rounded-2xl border border-[#e9e5dd] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#34734c]/30 hover:shadow-xl sm:p-8"
                            >
                                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#34734c]/10 transition-colors duration-300 group-hover:bg-[#34734c]">
                                    <Icon
                                        size={25}
                                        className="text-[#34734c] transition-colors duration-300 group-hover:text-white"
                                    />
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-[#201f19]">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-7 text-[#514940]">
                                    {feature.description}
                                </p>

                                <div className="mt-7 h-1 w-10 rounded-full bg-[#34734c] transition-all duration-300 group-hover:w-20" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
