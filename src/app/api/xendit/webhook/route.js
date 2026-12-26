import { timingSafeEqual } from "crypto";
import { updateBookingPayment, markPaymentEmailSent, } from "@/lib/google-sheets";
import { sendPaymentConfirmationEmail, sendAdminBookingNotification, } from "@/lib/email";

export const runtime = "nodejs";

function isValidCallbackToken(receivedToken, expectedToken) {
    if (!receivedToken || !expectedToken) return false;

    const received = Buffer.from(receivedToken);
    const expected = Buffer.from(expectedToken);

    if (received.length !== expected.length) return false;

    return timingSafeEqual(received, expected);
}

export async function POST(request) {
    try {
        // 1. Verify Xendit callback token
        const receivedToken = request.headers.get("x-callback-token");
        const expectedToken = process.env.XENDIT_WEBHOOK_TOKEN;

        if (!isValidCallbackToken(receivedToken, expectedToken)) {
            console.warn("Rejected webhook: invalid callback token.");

            return Response.json(
                { message: "Unauthorized webhook." },
                { status: 401 }
            );
        }

        // 2. Read webhook payload
        const payload = await request.json();

        const event = payload.event;
        const data = payload.data || {};

        const bookingId = data.reference_id;
        const paymentId = data.payment_id || "";

        if (!event || !bookingId) {
            return Response.json(
                { message: "Invalid webhook payload." },
                { status: 400 }
            );
        }

        console.log("XENDIT WEBHOOK:", event, bookingId);

        let paymentStatus = null;

        // 3. Determine verified payment status
        if (event === "payment.capture") {
            if (data.status !== "SUCCEEDED") {
                return Response.json({
                    success: true,
                    message: "Payment capture event ignored.",
                });
            }

            paymentStatus = "Paid";
        } else if (event === "payment_session.completed") {
            if (data.status !== "COMPLETED") {
                return Response.json({
                    success: true,
                    message: "Payment session event ignored.",
                });
            }

            paymentStatus = "Paid";
        } else if (event === "payment_session.expired") {
            if (data.status !== "EXPIRED") {
                return Response.json({
                    success: true,
                    message: "Payment expiration event ignored.",
                });
            }

            paymentStatus = "Expired";
        } else {
            return Response.json({
                success: true,
                message: "Event not handled.",
            });
        }

        // 4. Update Google Sheets
        const result = await updateBookingPayment({
            bookingId,
            paymentStatus,
            paymentId,
        });

        console.log("BOOKING PAYMENT UPDATED:", result);

        // 5. Notify admin once per successful capture event.
        // Resend idempotency key protects retries from duplicate admin emails.
        if (
            event === "payment.capture" &&
            paymentStatus === "Paid" &&
            result.booking
        ) {
            try {
                const adminEmailResult = await sendAdminBookingNotification({
                    event: "payment-received",
                    booking: {
                        ...result.booking,
                        paymentMethod: "Online Payment",
                        paymentStatus: "Paid",
                        bookingStatus: result.booking.bookingStatus || "New",
                    },
                });

                console.log(
                    "ADMIN PAYMENT EMAIL SENT:",
                    bookingId,
                    adminEmailResult.id
                );
            } catch (adminEmailError) {
                // Do not block Xendit webhook processing due to admin email failure.
                console.error("ADMIN PAYMENT EMAIL ERROR:", bookingId, adminEmailError);
            }
        }

        // 6. Send customer confirmation only for successful capture
        if (
            event === "payment.capture" &&
            paymentStatus === "Paid" &&
            result.booking &&
            result.paymentEmailStatus !== "Sent"
        ) {
            const emailResult = await sendPaymentConfirmationEmail(
                result.booking
            );

            console.log(
                "PAYMENT CONFIRMATION EMAIL ACCEPTED:",
                bookingId,
                emailResult.id
            );

            await markPaymentEmailSent(bookingId);

            console.log("PAYMENT EMAIL STATUS UPDATED:", bookingId);
        }

        return Response.json({
            success: true,
            message: "Webhook processed successfully.",
            result,
        });

    } catch (error) {
        console.error("XENDIT WEBHOOK ERROR:", error);

        return Response.json(
            { message: "Webhook processing failed." },
            { status: 500 }
        );
    }
}
