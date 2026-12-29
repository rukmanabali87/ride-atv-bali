"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaCalendarAlt,
    FaUsers,
    FaTag,
    FaMapMarkerAlt,
    FaClock,
    FaShieldAlt,
    FaCheckCircle,
    FaWhatsapp,
    FaCarSide,
} from "react-icons/fa";
import { trackBookingConversion, trackWhatsAppClick } from "@/lib/analytics";

function formatPrice(amount, currency = "IDR") {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(new Date(`${date}T12:00:00`));
}

export default function BookingSummaryForm({ booking }) {
    const [transferMode, setTransferMode] = useState(
        booking.transferType === "pickup" ? "pickup" : "self"
    );

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        whatsapp: "",
        nationality: "",
        pickupTime: "",
        pickupPoint: "",
        note: "",
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successBookingId, setSuccessBookingId] = useState(null);

    const isOnlinePayment = booking.method === "xendit";
    const isPickup = transferMode === "pickup";

    const pricePerCar = booking.transferConfig?.pricePerCar ?? 350000;
    const maxPaxPerCar = booking.transferConfig?.maxPaxPerCar ?? 6;
    const transferCars = isPickup ? Math.ceil(booking.pax / maxPaxPerCar) : 0;
    const transferPrice = isPickup ? transferCars * pricePerCar : 0;
    const liveTotalPrice = booking.atvPrice + transferPrice;
    const livePricePerPax = liveTotalPrice / booking.pax;

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const newErrors = {};

        if (!form.fullName.trim()) {
            newErrors.fullName = "Full name is required.";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!form.whatsapp.trim()) {
            newErrors.whatsapp = "WhatsApp number is required.";
        }

        if (!form.nationality.trim()) {
            newErrors.nationality = "Nationality is required.";
        }

        if (isPickup && !form.pickupPoint.trim()) {
            newErrors.pickupPoint =
                "Please enter your hotel name & area for pickup.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        try {
            setIsSubmitting(true);

            const response = await fetch("/api/booking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...form,
                    product: booking.product.slug,
                    date: booking.date,
                    option: booking.option.id,
                    pax: booking.pax,
                    transfer: transferMode,
                    method: booking.method,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Booking failed.");
            }

            try {
                sessionStorage.setItem(
                    `rideatvbali_booking_${result.bookingId}`,
                    JSON.stringify({
                        totalPrice: liveTotalPrice,
                        currency: booking.currency,
                        product: booking.product.title,
                    })
                );
            } catch {
                // ignore storage errors
            }

            trackBookingConversion({
                bookingId: result.bookingId,
                productSlug: booking.product.slug,
                productTitle: booking.product.title,
                optionName: `${booking.option.name} (${
                    isPickup ? "With Hotel Pickup" : "Self-Arrival"
                })`,
                pax: booking.pax,
                totalPrice: liveTotalPrice,
                currency: booking.currency,
                method: booking.method,
            });

            if (isOnlinePayment) {
                if (!result.paymentUrl) {
                    throw new Error("Payment URL was not returned by Xendit.");
                }

                window.location.assign(result.paymentUrl);
                return;
            }

            setSuccessBookingId(result.bookingId);
        } catch (error) {
            console.error(error);
            alert(error.message || "Unable to submit booking.");
        } finally {
            setIsSubmitting(false);
        }
    }

    const inputClass =
        "w-full rounded-xl border border-[#e9e7e1] bg-[#fbfaf8] px-4 py-3.5 text-sm text-[#201f19] outline-none transition placeholder:text-[#aaa49b] hover:border-[#d5d1c9] focus:border-[#34734c] focus:bg-white focus:ring-2 focus:ring-[#34734c]/10";

    function renderFieldError(name) {
        return errors[name] ? (
            <p className="mt-1.5 text-xs text-red-600">{errors[name]}</p>
        ) : null;
    }

    function FieldLabel({ children, required = false }) {
        return (
            <label className="mb-2 block text-sm font-semibold text-[#34332e]">
                {children}
                {required && <span className="ml-1 text-red-500">*</span>}
            </label>
        );
    }

    function SectionHeading({ number, title, description }) {
        return (
            <div className="mb-6 flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf4ee] text-sm font-bold text-[#34734c]">
                    {number}
                </div>
                <div>
                    <h2 className="text-base font-bold text-[#201f19]">
                        {title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#89847b]">
                        {description}
                    </p>
                </div>
            </div>
        );
    }

    const whatsappConfirmUrl = successBookingId
        ? `https://wa.me/6282233083081?text=${encodeURIComponent(
              `Hello Ride ATV Bali Team!\n\nI have submitted a Pay-on-the-Spot booking and would like to confirm my slot:\n• Booking ID: ${successBookingId}\n• Package: ${booking.product.title}\n• Option: ${booking.option.name}\n• Arrival: ${
                  isPickup
                      ? `With Hotel Pickup (${transferCars} Car - ${form.pickupPoint})`
                      : "Self-Arrival at Basecamp"
              }\n• Date: ${booking.date}\n• Travelers: ${booking.pax} person(s)\n• Total: ${formatPrice(
                  liveTotalPrice,
                  booking.currency
              )}\n\nThank you!`
          )}`
        : "#";

    return (
        <main className="min-h-screen bg-[#fbf9f6] pb-16 pt-28">
            <div className="mx-auto max-w-[1150px] px-5 lg:px-8">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="mb-4 flex items-center gap-2 text-xs text-[#8a857c]">
                        <Link href="/" className="hover:text-[#34734c]">
                            Home
                        </Link>
                        <span>/</span>
                        <Link
                            href={`/packages/${booking.product.slug}`}
                            className="hover:text-[#34734c]"
                        >
                            {booking.product.title}
                        </Link>
                        <span>/</span>
                        <span className="font-medium text-[#34734c]">
                            Booking
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#34734c]">
                                Your Adventure Starts Here
                            </p>

                            <h1 className="text-3xl font-extrabold tracking-tight text-[#201f19] sm:text-4xl">
                                Let&apos;s Get You Ready
                                <br className="hidden sm:block" /> for Adventure!
                            </h1>

                            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#777168]">
                                Complete your traveler details below to confirm
                                your Bali ATV quad bike experience.
                            </p>
                        </div>

                        {/* Booking Steps */}
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#34734c] text-xs font-bold text-white">
                                    <FaCheckCircle />
                                </span>
                                <span className="text-xs font-semibold text-[#34734c]">
                                    Your Details
                                </span>
                            </div>

                            <div className="h-px w-8 bg-[#d9d5cd]" />

                            <div className="flex items-center gap-2">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dedbd4] bg-white text-xs font-semibold text-[#8a857c]">
                                    02
                                </span>
                                <span className="text-xs font-medium text-[#8a857c]">
                                    {isOnlinePayment ? "Payment" : "Confirmation"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.55fr_0.85fr]"
                >
                    {/* LEFT: FORM */}
                    <section className="rounded-2xl border border-[#ebe8e1] bg-white p-5 shadow-[0_4px_25px_rgba(40,35,25,0.03)] sm:p-8">
                        <SectionHeading
                            number="01"
                            title="Traveler Information"
                            description="We will send your booking confirmation and voucher details here."
                        />

                        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                            <div>
                                <FieldLabel required>Full Name</FieldLabel>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                    className={inputClass}
                                />
                                {renderFieldError("fullName")}
                            </div>

                            <div>
                                <FieldLabel required>Email Address</FieldLabel>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className={inputClass}
                                />
                                {renderFieldError("email")}
                            </div>

                            <div>
                                <FieldLabel required>
                                    WhatsApp Number (with Country Code)
                                </FieldLabel>
                                <input
                                    type="tel"
                                    name="whatsapp"
                                    value={form.whatsapp}
                                    onChange={handleChange}
                                    placeholder="e.g. +61 412 345 678"
                                    autoComplete="tel"
                                    required
                                    className={inputClass}
                                />
                                {renderFieldError("whatsapp")}
                            </div>

                            <div>
                                <FieldLabel required>Nationality</FieldLabel>
                                <input
                                    type="text"
                                    name="nationality"
                                    value={form.nationality}
                                    onChange={handleChange}
                                    placeholder="e.g. Australian"
                                    autoComplete="country-name"
                                    required
                                    className={inputClass}
                                />
                                {renderFieldError("nationality")}
                            </div>
                        </div>

                        {/* STEP 02: ARRIVAL & PICKUP */}
                        <div className="my-8 border-t border-dashed border-[#e8e5de]" />

                        <SectionHeading
                            number="02"
                            title="Arrival &amp; Hotel Transfer Option"
                            description="Confirm whether you are meeting directly at basecamp or adding private round-trip hotel pickup."
                        />

                        {/* Transfer Checkboxes */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-6">
                            <label
                                htmlFor="checkout-transfer-self"
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                                    !isPickup
                                        ? "border-[#34734c] bg-[#f4f8f3] ring-1 ring-[#34734c]/25"
                                        : "border-[#e5e1da] bg-[#fbfaf8] hover:border-[#c9c3b8]"
                                }`}
                            >
                                <input
                                    id="checkout-transfer-self"
                                    type="checkbox"
                                    checked={!isPickup}
                                    onChange={() => {
                                        setTransferMode("self");
                                        setErrors((prev) => ({
                                            ...prev,
                                            pickupPoint: "",
                                        }));
                                    }}
                                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#bfbab0] accent-[#34734c]"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-bold text-[#201f19]">
                                            Self-Arrival
                                        </span>
                                        <span className="text-xs font-bold text-[#34734c]">
                                            Free
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs text-[#625e55]">
                                        Come directly to basecamp on your own.
                                    </p>
                                </div>
                            </label>

                            <label
                                htmlFor="checkout-transfer-pickup"
                                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all ${
                                    isPickup
                                        ? "border-[#34734c] bg-[#f4f8f3] ring-1 ring-[#34734c]/25"
                                        : "border-[#e5e1da] bg-[#fbfaf8] hover:border-[#c9c3b8]"
                                }`}
                            >
                                <input
                                    id="checkout-transfer-pickup"
                                    type="checkbox"
                                    checked={isPickup}
                                    onChange={() => setTransferMode("pickup")}
                                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#bfbab0] accent-[#34734c]"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-bold text-[#201f19]">
                                            With Hotel Pickup
                                        </span>
                                        <span className="text-xs font-bold text-[#34734c]">
                                            +{formatPrice(pricePerCar, booking.currency)}/car
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs text-[#625e55]">
                                        Round-trip AC car (max {maxPaxPerCar} pax/car).
                                    </p>
                                </div>
                            </label>
                        </div>

                        {isPickup ? (
                            <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                                <div>
                                    <FieldLabel required>
                                        Hotel Name &amp; Area
                                    </FieldLabel>
                                    <div className="relative">
                                        <FaMapMarkerAlt className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#99948a]" />
                                        <input
                                            type="text"
                                            name="pickupPoint"
                                            value={form.pickupPoint}
                                            onChange={handleChange}
                                            placeholder="e.g. Alaya Resort, Central Ubud"
                                            required
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                    {renderFieldError("pickupPoint")}
                                </div>

                                <div>
                                    <FieldLabel>
                                        Preferred Pickup Time (Optional)
                                    </FieldLabel>
                                    <div className="relative">
                                        <FaClock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#99948a]" />
                                        <input
                                            type="time"
                                            name="pickupTime"
                                            value={form.pickupTime}
                                            onChange={handleChange}
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 items-center">
                                <div className="rounded-xl border border-[#dce6dc] bg-[#f6faf5] p-4 text-xs leading-relaxed text-[#514940]">
                                    <strong className="text-[#285c3c]">
                                        Self-Arrival at Basecamp:
                                    </strong>{" "}
                                    Exact Google Maps basecamp location will be
                                    sent to your email &amp; WhatsApp after
                                    booking.
                                </div>

                                <div>
                                    <FieldLabel>
                                        Preferred Ride Session Time (Optional)
                                    </FieldLabel>
                                    <div className="relative">
                                        <FaClock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#99948a]" />
                                        <input
                                            type="time"
                                            name="pickupTime"
                                            value={form.pickupTime}
                                            onChange={handleChange}
                                            className={`${inputClass} pl-11`}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 03: ADDITIONAL REQUESTS */}
                        <div className="my-8 border-t border-dashed border-[#e8e5de]" />

                        <SectionHeading
                            number="03"
                            title="Additional Requests"
                            description="Dietary requests for lunch or any notes for our guides."
                        />

                        <div>
                            <FieldLabel>Special Notes (Optional)</FieldLabel>
                            <textarea
                                name="note"
                                value={form.note}
                                onChange={handleChange}
                                rows={4}
                                placeholder="e.g. Prefer 10:00 AM morning session, vegetarian lunch, or child riding tandem..."
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        <p className="mt-6 text-xs leading-relaxed text-[#89847b]">
                            <span className="text-red-500">*</span> Required
                            fields. By submitting this booking, you agree to our{" "}
                            <Link
                                href="/terms-and-conditions"
                                className="text-[#34734c] underline"
                            >
                                Terms &amp; Conditions
                            </Link>
                            ,{" "}
                            <Link
                                href="/refund-policy"
                                className="text-[#34734c] underline"
                            >
                                Refund Policy
                            </Link>
                            , and{" "}
                            <Link
                                href="/privacy-policy"
                                className="text-[#34734c] underline"
                            >
                                Privacy Policy
                            </Link>
                            .
                        </p>
                    </section>

                    {/* RIGHT: BOOKING SUMMARY */}
                    <aside className="lg:sticky lg:top-28">
                        <div className="overflow-hidden rounded-2xl border border-[#e9e6df] bg-white shadow-[0_5px_30px_rgba(40,35,25,0.05)]">
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={booking.product.image}
                                    alt={booking.product.title}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 400px"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                <div className="absolute bottom-4 left-4">
                                    <span className="rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#34734c]">
                                        Your Adventure
                                    </span>
                                </div>
                            </div>

                            <div className="p-5 sm:p-6">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#34734c]">
                                    Booking Overview
                                </p>

                                <h2 className="text-lg font-extrabold leading-snug text-[#201f19]">
                                    {booking.product.title}
                                </h2>

                                <div className="mt-5 space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f5f1] text-[#34734c]">
                                            <FaCalendarAlt />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs text-[#918b82]">
                                                Travel Date
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold text-[#201f19]">
                                                {formatDate(booking.date)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f5f1] text-[#34734c]">
                                            <FaTag />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs text-[#918b82]">
                                                ATV Option
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold text-[#201f19]">
                                                {booking.option.name}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f5f1] text-[#34734c]">
                                            <FaUsers />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs text-[#918b82]">
                                                Travelers
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold text-[#201f19]">
                                                {booking.pax} Person(s)
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f5f1] text-[#34734c]">
                                            {isPickup ? (
                                                <FaCarSide />
                                            ) : (
                                                <FaMapMarkerAlt />
                                            )}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs text-[#918b82]">
                                                Arrival Option
                                            </p>
                                            <p className="mt-0.5 text-sm font-semibold text-[#201f19]">
                                                {isPickup
                                                    ? `With Hotel Pickup (${transferCars} ${
                                                          transferCars === 1
                                                              ? "Car"
                                                              : "Cars"
                                                      })`
                                                    : "Self-Arrival at Basecamp"}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="my-5 border-t border-dashed border-[#e8e5de]" />

                                <div className="space-y-2.5 text-sm">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[#918b82]">
                                            ATV Package Subtotal
                                        </span>
                                        <span className="font-semibold text-[#201f19]">
                                            {formatPrice(
                                                booking.atvPrice,
                                                booking.currency
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[#918b82]">
                                            {isPickup
                                                ? `Hotel Pickup (${transferCars} ${
                                                      transferCars === 1
                                                          ? "Car"
                                                          : "Cars"
                                                  })`
                                                : "Self-Arrival"}
                                        </span>
                                        <span className="font-semibold text-[#201f19]">
                                            {isPickup
                                                ? formatPrice(
                                                      transferPrice,
                                                      booking.currency
                                                  )
                                                : "Free"}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[#918b82]">
                                            Payment Method
                                        </span>
                                        <span className="text-right font-semibold text-[#201f19]">
                                            {isOnlinePayment
                                                ? "Online Payment (Xendit)"
                                                : "Pay on the Spot"}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-[#918b82]">
                                            Average per Person
                                        </span>
                                        <span className="font-semibold text-[#201f19]">
                                            {formatPrice(
                                                livePricePerPax,
                                                booking.currency
                                            )}
                                        </span>
                                    </div>
                                </div>

                                <div className="my-5 border-t border-[#e9e6df]" />

                                <div className="flex items-end justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-medium text-[#777168]">
                                            Total Amount
                                        </p>
                                        <p className="mt-1 text-[10px] text-[#a09a90]">
                                            For {booking.pax} traveler(s)
                                        </p>
                                    </div>

                                    <p className="text-xl font-extrabold tracking-tight text-[#34734c]">
                                        {formatPrice(
                                            liveTotalPrice,
                                            booking.currency
                                        )}
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="mt-6 w-full rounded-xl bg-[#34734c] px-5 py-4 text-sm font-bold text-white shadow-md shadow-[#34734c]/15 transition hover:-translate-y-0.5 hover:bg-[#285c3c] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {isSubmitting
                                        ? "Saving Your Booking..."
                                        : isOnlinePayment
                                        ? "Continue to Secure Payment"
                                        : "Confirm Booking Reservation"}
                                </button>

                                <div className="mt-4 flex items-center justify-center gap-2 text-center">
                                    <FaShieldAlt className="shrink-0 text-xs text-[#34734c]" />
                                    <p className="text-[10px] leading-relaxed text-[#918b82]">
                                        {isOnlinePayment
                                            ? "Encrypted checkout powered by Xendit (Cards, QRIS, E-Wallets)."
                                            : "No upfront charge today—confirm your slot with our Bali team."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </form>
            </div>

            {/* SUCCESS BOOKING MODAL (Pay on the Spot) */}
            {successBookingId && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17251c]/60 px-4 py-6 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="booking-success-title"
                >
                    <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
                        <div className="relative flex flex-col items-center bg-[#34734c] px-6 pb-10 pt-9 text-center">
                            <button
                                type="button"
                                onClick={() => window.location.assign("/")}
                                aria-label="Return to homepage"
                                className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                            >
                                <span className="text-xl leading-none">
                                    &times;
                                </span>
                            </button>

                            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/15">
                                <FaCheckCircle className="text-5xl text-white" />
                            </div>

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                                Reservation Saved
                            </p>

                            <h2
                                id="booking-success-title"
                                className="mt-2 text-2xl font-extrabold text-white"
                            >
                                Booking Request Received!
                            </h2>

                            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">
                                Your Bali ATV reservation has been logged and
                                emailed to you.
                            </p>
                        </div>

                        <div className="px-6 pb-7 pt-6 text-center">
                            <p className="text-sm text-[#777168]">
                                Your Booking Reference
                            </p>

                            <div className="mt-3 rounded-xl border border-dashed border-[#34734c]/40 bg-[#f3f7f2] px-4 py-4">
                                <p className="break-all text-base font-extrabold tracking-wide text-[#285c3c]">
                                    {successBookingId}
                                </p>
                            </div>

                            <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#faf8f3] p-4 text-left">
                                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1e8d5] text-[#a4772d]">
                                    <FaClock />
                                </span>

                                <div>
                                    <p className="text-sm font-bold text-[#34332e]">
                                        Fast-Track Your Slot Confirmation
                                    </p>

                                    <p className="mt-1 text-xs leading-relaxed text-[#777168]">
                                        Send your Booking ID via WhatsApp below
                                        so our team can lock in your preferred
                                        session time right away.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col gap-3">
                                <a
                                    href={whatsappConfirmUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackWhatsAppClick(
                                            "pay_on_spot_modal",
                                            booking.product.title
                                        )
                                    }
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#34734c] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#34734c]/15 transition hover:bg-[#285c3c]"
                                >
                                    <FaWhatsapp className="text-lg" />
                                    Confirm Instant Slot via WhatsApp
                                </a>

                                <button
                                    type="button"
                                    onClick={() => window.location.assign("/")}
                                    className="w-full rounded-xl px-5 py-3 text-sm font-semibold text-[#777168] transition hover:bg-[#f5f4f0]"
                                >
                                    Return to Homepage
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
