import { randomUUID } from "crypto";

import { appendBooking } from "@/lib/google-sheets";
import { createPaymentSession } from "@/lib/xendit";
import { packages } from "@/app/data/packages";
import { productPricing } from "@/app/data/pricing";
import {
    sendBookingReceivedEmail,
    sendAdminBookingNotification,
} from "@/lib/email";

function clean(value, maxLength = 500) {
    if (typeof value !== "string") return "";
    return value.trim().slice(0, maxLength);
}

export async function POST(request) {
    try {
        const body = await request.json();

        // 1. Validate customer information
        const fullName = clean(body.fullName, 150);
        const email = clean(body.email, 200).toLowerCase();
        const whatsapp = clean(body.whatsapp, 40);
        const nationality = clean(body.nationality, 100);

        if (!fullName || !email || !whatsapp || !nationality) {
        return Response.json(
            { message: "Please complete all required customer information." },
            { status: 400 }
        );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Response.json(
            { message: "Invalid email address." },
            { status: 400 }
        );
        }

        // 2. Validate booking selection
        const productSlug = clean(body.product, 150);
        const selectedDate = clean(body.date, 10);
        const optionId = clean(body.option, 50);
        const pax = Number(body.pax);
        const method = clean(body.method, 30);

        if (
        !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate) ||
        !Number.isInteger(pax) ||
        pax <= 0 ||
        !["xendit", "pay_on_spot"].includes(method)
        ) {
        return Response.json(
            { message: "Invalid booking information." },
            { status: 400 }
        );
        }

        const [year, month, day] = selectedDate.split("-").map(Number);
        const parsedDate = new Date(year, month - 1, day);

        if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
        ) {
        return Response.json(
            { message: "Invalid travel date." },
            { status: 400 }
        );
        }

        // 3. Get trusted product and price from server
        const product = packages.find(
        (item) => item.slug === productSlug
        );

        if (!product) {
        return Response.json(
            { message: "Product not found." },
            { status: 404 }
        );
        }

        const pricing = productPricing[productSlug];

        if (!pricing) {
        return Response.json(
            { message: "Product pricing not found." },
            { status: 404 }
        );
        }

        const option = pricing.options.find(
        (item) => item.id === optionId
        );

        if (!option) {
        return Response.json(
            { message: "Invalid ATV option." },
            { status: 400 }
        );
        }

        const priceData = option.prices.find(
        (item) => item.pax === pax
        );

        if (
        !priceData ||
        !Number.isSafeInteger(priceData.price) ||
        priceData.price <= 0
        ) {
        return Response.json(
            { message: "Price is unavailable for the selected travelers." },
            { status: 400 }
        );
        }

        // 4. Prepare booking
        const bookingId = `RAB-${Date.now()}-${randomUUID()
        .slice(0, 6)
        .toUpperCase()}`;

        const totalPrice = priceData.price;
        const pricePerPax = totalPrice / pax;

        const pickupTime = clean(body.pickupTime, 10);
        const pickupPoint = clean(body.pickupPoint, 200);
        const note = clean(body.note, 1000);

        let paymentSessionId = "";
        let paymentUrl = "";

        // 5. Create Xendit session for online payment
        if (method === "xendit") {
        const session = await createPaymentSession({
            bookingId,
            amount: totalPrice,
            customer: {
            name: fullName,
            email,
            whatsapp,
            },
            description: `${product.title} - ${option.name} - ${pax} traveler(s)`,
        });

        paymentSessionId = session.payment_session_id;
        paymentUrl = session.payment_link_url;
        }

        const paymentStatus =
        method === "xendit"
            ? "Awaiting Payment"
            : "Pending Confirmation";

        // 6. Save booking to Google Sheets
        const values = [
            bookingId,
            new Date().toISOString(),
            fullName,
            email,
            whatsapp,
            nationality,
            product.title,
            selectedDate,
            option.name,
            pax,
            pricePerPax,
            totalPrice,
            method === "xendit" ? "Online Payment" : "Pay on the Spot",
            paymentStatus,
            pickupTime,
            pickupPoint,
            note,
            paymentSessionId,
            paymentUrl,

            // Additional columns
            "",       // T: Xendit Payment ID
            "New",    // U: Booking Status
            "",       // V: Admin Notes
        ];

        await appendBooking(values);

        // 7. Send booking received email
        try {
            await sendBookingReceivedEmail({
                bookingId,
                fullName,
                email,
                product: product.title,
                option: option.name,
                date: selectedDate,
                pax,
                totalPrice,
                paymentMethod: method,
                paymentUrl,
            });

            console.log("BOOKING EMAIL SENT:", bookingId);
        } catch (emailError) {
            // Do not fail an already saved booking if customer email fails
            console.error("BOOKING EMAIL ERROR:", emailError);
        }

        // 8. Notify admin separately; notification failure must not fail booking.
        try {
            const adminEmailResult = await sendAdminBookingNotification({
                event: "new-booking",
                booking: {
                    bookingId,
                    fullName,
                    email,
                    whatsapp,
                    nationality,
                    product: product.title,
                    option: option.name,
                    date: selectedDate,
                    pax,
                    totalPrice,
                    paymentMethod: method,
                    paymentStatus,
                    bookingStatus: "New",
                    pickupTime,
                    pickupPoint,
                    note,
                },
            });

            console.log(
                "ADMIN NEW BOOKING EMAIL SENT:",
                bookingId,
                adminEmailResult.id
            );
        } catch (adminEmailError) {
            console.error("ADMIN NEW BOOKING EMAIL ERROR:", bookingId, adminEmailError);
        }

        return Response.json({
            success: true,
            bookingId,
            paymentUrl,
            message: "Booking saved successfully.",
        });

    } catch (error) {
        console.error("BOOKING ERROR:", error);

        return Response.json(
        {
            message: error.message || "Unable to save booking.",
        },
        { status: 500 }
        );
    }
}
