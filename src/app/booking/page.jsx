import { notFound, redirect } from "next/navigation";

import { packages } from "../data/packages";
import {
    productPricing,
    TRANSFER_CONFIG,
    calculateTransferDetails,
} from "../data/pricing";

import BookingSummaryForm from "../components/BookingSummaryForm";

export const metadata = {
    title: "Booking Summary",
    description: "Complete your Bali ATV quad bike booking at Ride ATV Bali.",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function BookingPage({ searchParams }) {
    const params = await searchParams;

    const productSlug = params.product;
    const selectedDate = params.date;
    const optionId = params.option;
    const pax = Number(params.pax);
    const method = params.method;
    const transferType = params.transfer === "pickup" ? "pickup" : "self";

    // 1. Validate payment method
    if (!["xendit", "pay_on_spot"].includes(method)) {
        redirect("/packages");
    }

    // 2. Find product
    const product = packages.find((item) => item.slug === productSlug);

    if (!product) {
        notFound();
    }

    // 3. Find product pricing
    const pricing = productPricing[product.slug];

    if (!pricing) {
        notFound();
    }

    // 4. Validate date
    if (!selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
        redirect(`/packages/${product.slug}`);
    }

    const [year, month, day] = selectedDate.split("-").map(Number);
    const parsedDate = new Date(year, month - 1, day);

    if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
    ) {
        redirect(`/packages/${product.slug}`);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (parsedDate < today) {
        redirect(`/packages/${product.slug}`);
    }

    // 5. Validate pax
    if (!Number.isInteger(pax) || pax <= 0) {
        redirect(`/packages/${product.slug}`);
    }

    // 6. Find selected option
    const option = pricing.options.find((item) => item.id === optionId);

    if (!option) {
        redirect(`/packages/${product.slug}`);
    }

    // 7. Get exact ATV price based on selected pax
    const priceData = option.prices.find((item) => item.pax === pax);

    if (
        !priceData ||
        !Number.isSafeInteger(priceData.price) ||
        priceData.price <= 0
    ) {
        redirect(`/packages/${product.slug}`);
    }

    // 8. Calculate ATV + optional private car transfer
    const atvPrice = priceData.price;
    const transferDetails = calculateTransferDetails(pax, transferType);
    const totalPrice = atvPrice + transferDetails.transferPrice;
    const pricePerPax = totalPrice / pax;

    // 9. Prepare booking data
    const booking = {
        product: {
            slug: product.slug,
            title: product.title,
            image: product.image,
            transfer: product.transfer,
            sessions: product.sessions || [],
        },

        date: selectedDate,

        option: {
            id: option.id,
            name: option.name,
        },

        pax,
        currency: pricing.currency || "IDR",
        atvPrice,
        transferType,
        transferCars: transferDetails.cars,
        transferPrice: transferDetails.transferPrice,
        transferConfig: TRANSFER_CONFIG,
        totalPrice,
        pricePerPax,
        method,
    };

    return <BookingSummaryForm booking={booking} />;
}
