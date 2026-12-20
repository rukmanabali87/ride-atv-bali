import {
    getBookingForConfirmation,
    updateBookingConfirmationEmailStatus,
} from "@/lib/google-sheets";

import {
    sendBookingConfirmedEmail,
} from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request) {
    let booking;

    try {
        // 1. Verify shared secret from Google Apps Script
        const authorization = request.headers.get("authorization");
        const expectedSecret = process.env.BOOKING_CONFIRMATION_SECRET;

        if (
            !expectedSecret ||
            authorization !== `Bearer ${expectedSecret}`
        ) {
            return Response.json(
                { message: "Unauthorized." },
                { status: 401 }
            );
        }

        // 2. Get Booking ID
        const body = await request.json();
        const bookingId = body.bookingId;

        if (!bookingId || typeof bookingId !== "string") {
            return Response.json(
                { message: "Booking ID is required." },
                { status: 400 }
            );
        }

        // 3. Retrieve booking from Google Sheets
        booking = await getBookingForConfirmation(bookingId);

        if (booking.bookingStatus !== "Confirmed") {
            return Response.json({
                success: true,
                message: "Booking is not confirmed. Email skipped.",
            });
        }

        // Online bookings must be paid first
        if (
            booking.paymentMethod === "Online Payment" &&
            booking.paymentStatus !== "Paid"
        ) {
            return Response.json({
                success: true,
                message: "Online payment is not completed. Email skipped.",
            });
        }

        // 4. Prevent repeated sends
        if (
            booking.confirmationEmailStatus === "Sent" ||
            booking.confirmationEmailStatus === "Sending"
        ) {
            return Response.json({
                success: true,
                message: "Confirmation email already processed.",
            });
        }

        // 5. Mark as Sending before calling Resend
        await updateBookingConfirmationEmailStatus({
            rowNumber: booking.rowNumber,
            status: "Sending",
        });

        try {
            const emailResult = await sendBookingConfirmedEmail(booking);

            console.log(
                "BOOKING CONFIRMED EMAIL ACCEPTED:",
                bookingId,
                emailResult.id
            );

            await updateBookingConfirmationEmailStatus({
                rowNumber: booking.rowNumber,
                status: "Sent",
            });

            console.log("BOOKING CONFIRMATION EMAIL STATUS UPDATED:", bookingId);

            return Response.json({
                success: true,
                message: "Booking confirmation email sent.",
            });

        } catch (emailError) {
            await updateBookingConfirmationEmailStatus({
                rowNumber: booking.rowNumber,
                status: "Failed",
            });

            throw emailError;
        }

    } catch (error) {
        console.error("BOOKING CONFIRMED API ERROR:", error);

        return Response.json(
            { message: "Failed to process booking confirmation." },
            { status: 500 }
        );
    }
}
