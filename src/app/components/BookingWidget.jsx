"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
    FaChevronDown,
    FaWhatsapp,
    FaInfoCircle,
    FaCarSide,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { trackBeginCheckout, trackWhatsAppClick } from "@/lib/analytics";
import {
    TRANSFER_CONFIG,
    calculateTransferDetails,
} from "../data/pricing";

function formatPrice(amount, currency = "IDR") {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

export default function BookingWidget({ product, pricing }) {
    const router = useRouter();

    const options = pricing?.options || [];
    const currency = pricing?.currency || "IDR";

    const [selectedDate, setSelectedDate] = useState("");
    const [selectedOptionId, setSelectedOptionId] = useState(
        options[0]?.id || ""
    );
    const [selectedPax, setSelectedPax] = useState("");
    const [transferMode, setTransferMode] = useState("self"); // "self" | "pickup"

    const selectedOption = options.find(
        (option) => option.id === selectedOptionId
    );

    const availablePrices = selectedOption?.prices || [];

    const selectedPrice = availablePrices.find(
        (item) => item.pax === Number(selectedPax)
    );

    const atvSubtotal = selectedPrice?.price ?? null;

    const transferDetails = calculateTransferDetails(
        Number(selectedPax),
        transferMode
    );

    const totalPrice =
        atvSubtotal !== null
            ? atvSubtotal + transferDetails.transferPrice
            : null;

    const pricePerPax =
        totalPrice !== null && Number(selectedPax) > 0
            ? totalPrice / Number(selectedPax)
            : null;

    const today = new Date().toLocaleDateString("en-CA");

    const isTandemOption = selectedOption?.id === "tandem";

    const paxOptions = useMemo(() => {
        return [...availablePrices]
            .filter(
                (item) =>
                    Number.isInteger(item.pax) &&
                    item.pax > 0 &&
                    (!isTandemOption || item.pax % 2 === 0) &&
                    typeof item.price === "number" &&
                    Number.isFinite(item.price) &&
                    item.price >= 0
            )
            .sort((a, b) => a.pax - b.pax);
    }, [availablePrices, isTandemOption]);

    const canContinue =
        Boolean(selectedDate) &&
        Boolean(selectedOption) &&
        Boolean(selectedPax) &&
        totalPrice !== null &&
        totalPrice > 0;

    const isTandem = selectedOption?.id === "tandem";
    const tandemUnits =
        isTandem && Number(selectedPax) > 0
            ? Math.ceil(Number(selectedPax) / 2)
            : null;

    function handleOptionChange(optionId) {
        setSelectedOptionId(optionId);
        setSelectedPax("");
    }

    function handleBooking(method) {
        if (!canContinue) return;

        trackBeginCheckout({
            productSlug: product.slug,
            productTitle: product.title,
            optionName: `${selectedOption.name} (${
                transferMode === "pickup" ? "With Hotel Pickup" : "Self-Arrival"
            })`,
            pax: Number(selectedPax),
            totalPrice,
            currency,
            method,
        });

        const params = new URLSearchParams({
            product: product.slug,
            date: selectedDate,
            option: selectedOption.id,
            pax: String(selectedPax),
            transfer: transferMode,
            method,
        });

        router.push(`/booking?${params.toString()}`);
    }

    const whatsappCustomUrl =
        "https://wa.me/6282233083081?text=" +
        encodeURIComponent(
            `Hello Ride ATV Bali! I'd like to ask about availability / hotel transfer for: ${product.title}.`
        );

    return (
        <div
            id="book-now"
            className="mt-7 scroll-mt-28 rounded-2xl border border-[#eae6e0] bg-white p-5 shadow-sm lg:sticky lg:top-28"
        >
            <div className="mb-5">
                <h2 className="text-xl font-bold text-[#201f19]">
                    Book Your Ride &amp; Check Price
                </h2>
                <p className="mt-1 text-sm text-[#777168]">
                    Select your preferred tour date, ATV type, travelers, and
                    arrival option for instant pricing.
                </p>
            </div>

            {options.length === 0 ? (
                <div className="rounded-xl bg-[#f7f5f0] p-4">
                    <p className="font-semibold text-[#201f19]">
                        Custom Group Pricing
                    </p>
                    <p className="mt-1 text-sm text-[#777168]">
                        Please message our team on WhatsApp for live availability
                        and rates.
                    </p>
                </div>
            ) : (
                <div className="space-y-5">
                    {/* Tour Date */}
                    <div>
                        <label
                            htmlFor="tour-date"
                            className="mb-2.5 block text-sm font-semibold text-[#201f19]"
                        >
                            Tour Date
                        </label>

                        <input
                            id="tour-date"
                            type="date"
                            min={today}
                            value={selectedDate}
                            onChange={(event) =>
                                setSelectedDate(event.target.value)
                            }
                            className="w-full rounded-xl border border-[#e5e1da] bg-white px-4 py-3 text-sm text-[#201f19] outline-none focus:border-[#34734c]"
                        />
                    </div>

                    {/* Package Option */}
                    <div>
                        <label
                            htmlFor="package-option"
                            className="mb-2.5 block text-sm font-semibold text-[#201f19]"
                        >
                            ATV Bike Option
                        </label>

                        <div className="relative">
                            <select
                                id="package-option"
                                value={selectedOptionId}
                                onChange={(event) =>
                                    handleOptionChange(event.target.value)
                                }
                                className="w-full h-[50px] appearance-none rounded-xl border border-[#e5e1da] bg-white pl-4 pr-11 text-sm text-[#201f19] outline-none focus:border-[#34734c] cursor-pointer"
                            >
                                {options.map((option) => (
                                    <option key={option.id} value={option.id}>
                                        {option.name}
                                    </option>
                                ))}
                            </select>

                            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#514940]" />
                        </div>

                        <p className="mt-2 flex items-start gap-1.5 text-xs text-[#625e55]">
                            <FaInfoCircle className="mt-0.5 shrink-0 text-[#34734c]" />
                            <span>
                                {isTandem
                                    ? "1 Tandem ATV is for 2 riders (1 driver + 1 passenger) at IDR 700.000 per bike (IDR 350.000/person). Select in pairs: 2, 4, 6, 8..."
                                    : "1 Single ATV is ridden solo by 1 rider (group discounts automatically apply from 2+ riders)."}
                            </span>
                        </p>
                    </div>

                    {/* Number of Travelers */}
                    <div>
                        <label
                            htmlFor="traveler-pax"
                            className="mb-2.5 block text-sm font-semibold text-[#201f19]"
                        >
                            Number of Travelers (Persons)
                        </label>

                        <div className="relative">
                            <select
                                id="traveler-pax"
                                value={selectedPax}
                                onChange={(event) =>
                                    setSelectedPax(event.target.value)
                                }
                                className="w-full h-[50px] appearance-none rounded-xl border border-[#e5e1da] bg-white pl-4 pr-11 text-sm text-[#201f19] outline-none focus:border-[#34734c] cursor-pointer"
                            >
                                <option value="">
                                    Select number of travelers
                                </option>

                                {paxOptions.map((item) => (
                                    <option key={item.pax} value={item.pax}>
                                        {item.pax}{" "}
                                        {item.pax === 1 ? "Person" : "People"}
                                        {isTandem
                                            ? ` (${Math.ceil(item.pax / 2)} Tandem ${
                                                  Math.ceil(item.pax / 2) === 1
                                                      ? "Bike"
                                                      : "Bikes"
                                              })`
                                            : ` (${item.pax} Single ${
                                                  item.pax === 1
                                                      ? "Bike"
                                                      : "Bikes"
                                              })`}
                                    </option>
                                ))}
                            </select>

                            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#514940]" />
                        </div>
                    </div>

                    {/* Arrival / Pickup Checkboxes */}
                    <div>
                        <span className="mb-2.5 block text-sm font-semibold text-[#201f19]">
                            Arrival &amp; Transfer Option
                        </span>

                        <div className="space-y-2.5">
                            {/* Checkbox 1: Self-Arrival (Datang Sendiri) */}
                            <label
                                htmlFor="transfer-self"
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                                    transferMode === "self"
                                        ? "border-[#34734c] bg-[#f4f8f3] ring-1 ring-[#34734c]/25"
                                        : "border-[#e5e1da] bg-white hover:border-[#c9c3b8]"
                                }`}
                            >
                                <input
                                    id="transfer-self"
                                    type="checkbox"
                                    checked={transferMode === "self"}
                                    onChange={() => setTransferMode("self")}
                                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#bfbab0] accent-[#34734c]"
                                />

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-[#201f19]">
                                            <FaMapMarkerAlt className="text-xs text-[#34734c]" />
                                            Self-Arrival (Come Directly)
                                        </span>
                                        <span className="text-xs font-bold text-[#34734c]">
                                            Free
                                        </span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-[#625e55]">
                                        Meet directly at our ATV basecamp (Google Maps pin provided).
                                    </p>
                                </div>
                            </label>

                            {/* Checkbox 2: With Hotel Pickup (Dengan Penjemputan) */}
                            <label
                                htmlFor="transfer-pickup"
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                                    transferMode === "pickup"
                                        ? "border-[#34734c] bg-[#f4f8f3] ring-1 ring-[#34734c]/25"
                                        : "border-[#e5e1da] bg-white hover:border-[#c9c3b8]"
                                }`}
                            >
                                <input
                                    id="transfer-pickup"
                                    type="checkbox"
                                    checked={transferMode === "pickup"}
                                    onChange={() => setTransferMode("pickup")}
                                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#bfbab0] accent-[#34734c]"
                                />

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="flex items-center gap-1.5 text-sm font-semibold text-[#201f19]">
                                            <FaCarSide className="text-xs text-[#34734c]" />
                                            With Hotel Pickup &amp; Drop-Off
                                        </span>
                                        <span className="shrink-0 text-xs font-bold text-[#34734c]">
                                            +{formatPrice(TRANSFER_CONFIG.pricePerCar, currency)}/car
                                        </span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-[#625e55]">
                                        Private round-trip AC car (1 car fits up to{" "}
                                        {TRANSFER_CONFIG.maxPaxPerCar} guests).
                                    </p>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Price Summary */}
                    <div className="rounded-xl bg-[#f7f9f5] p-4">
                        {transferMode === "pickup" && (
                            <>
                                <div className="flex items-center justify-between gap-3 text-xs text-[#625e55]">
                                    <span>ATV Package Subtotal</span>
                                    <strong className="text-[#201f19]">
                                        {formatPrice(atvSubtotal ?? 0, currency)}
                                    </strong>
                                </div>

                                <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[#625e55]">
                                    <span>
                                        Hotel Pickup{" "}
                                        {transferDetails.cars > 0
                                            ? `(${transferDetails.cars} ${
                                                  transferDetails.cars === 1
                                                      ? "Car"
                                                      : "Cars"
                                              })`
                                            : "(per car, 1–6 pax)"}
                                    </span>
                                    <strong className="text-[#201f19]">
                                        {formatPrice(
                                            transferDetails.cars > 0
                                                ? transferDetails.transferPrice
                                                : TRANSFER_CONFIG.pricePerCar,
                                            currency
                                        )}
                                    </strong>
                                </div>

                                <div className="my-2.5 border-t border-dashed border-[#dce3d6]" />
                            </>
                        )}

                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm text-[#625e55]">
                                Average per Person
                            </span>

                            <strong className="text-sm text-[#201f19]">
                                {formatPrice(pricePerPax ?? 0, currency)}
                            </strong>
                        </div>

                        {tandemUnits && (
                            <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[#625e55]">
                                <span>Allocated Tandem Bikes</span>
                                <strong>
                                    {tandemUnits} Tandem{" "}
                                    {tandemUnits === 1 ? "ATV" : "ATVs"}
                                </strong>
                            </div>
                        )}

                        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#e4e9df] pt-3">
                            <span className="font-semibold text-[#201f19]">
                                Total Price
                            </span>

                            <strong className="text-xl font-extrabold text-[#34734c]">
                                {formatPrice(totalPrice ?? 0, currency)}
                            </strong>
                        </div>
                    </div>

                    {/* Payment Buttons */}
                    <div className="space-y-3">
                        <button
                            type="button"
                            disabled={!canContinue}
                            onClick={() => handleBooking("xendit")}
                            className="w-full rounded-full bg-[#34734c] px-5 py-4 font-semibold text-white transition hover:bg-[#285c3c] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Book &amp; Pay Online (Instant)
                        </button>

                        <button
                            type="button"
                            disabled={!canContinue}
                            onClick={() => handleBooking("pay_on_spot")}
                            className="w-full rounded-full border border-[#34734c] px-5 py-4 font-semibold text-[#34734c] transition hover:bg-[#e8efe6] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Reserve Now &amp; Pay on the Spot
                        </button>
                    </div>

                    {/* WhatsApp Direct Help */}
                    <div className="border-t border-[#eeeae2] pt-3 text-center">
                        <a
                            href={whatsappCustomUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                                trackWhatsAppClick(
                                    "booking_widget",
                                    product.title
                                )
                            }
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[#34734c] hover:underline"
                        >
                            <FaWhatsapp className="text-sm" />
                            Need 16+ group rates or custom inquiry? Chat on WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
}
