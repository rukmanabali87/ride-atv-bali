function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[char]);
}

function formatIDR(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatTravelDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(Date.UTC(year, month - 1, day))
        .toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        });
}

export async function sendBookingReceivedEmail(booking) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const replyTo = process.env.EMAIL_REPLY_TO;

    if (!apiKey || !from) {
        throw new Error("Resend email configuration is incomplete.");
    }

    const isOnlinePayment = booking.paymentMethod === "xendit";

    const paymentInformation = isOnlinePayment
        ? `
            <p>Your payment is still awaiting payment.</p>
            <p>Please complete your payment using the button below.</p>
            <p>
                <a href="${escapeHtml(booking.paymentUrl)}"
                    style="display:inline-block;background:#34734c;color:#ffffff;
                    padding:14px 24px;text-decoration:none;border-radius:6px;
                    font-weight:bold;">
                        Complete Payment
                </a>
            </p>
        `
        : `
            <p>You selected Pay on the Spot.</p>
            <p>Our team will contact you to confirm your booking availability
            and provide further payment instructions.</p>
        `;

    const subject = `Booking Received - ${booking.bookingId}`;

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;
                    margin:auto;color:#201f19;line-height:1.6;">

            <div style="background:#285c3c;padding:24px;text-align:center;">
                <h1 style="color:#ffffff;margin:0;">Ride ATV Bali</h1>
            </div>

            <div style="padding:28px 20px;">
                <h2>Thank you for your booking, ${escapeHtml(booking.fullName)}!</h2>

                <p>
                    We have successfully received your booking request.
                    Please keep your Booking ID for future reference.
                </p>

                <div style="background:#f5f5f0;padding:18px;border-radius:8px;">
                    <h3>Booking Details</h3>

                    <p><strong>Booking ID:</strong>
                    ${escapeHtml(booking.bookingId)}</p>

                    <p><strong>Activity:</strong>
                    ${escapeHtml(booking.product)}</p>

                    <p><strong>ATV Option:</strong>
                    ${escapeHtml(booking.option)}</p>

                    <p><strong>Travel Date:</strong>
                    ${escapeHtml(formatTravelDate(booking.date))}</p>

                    <p><strong>Participants:</strong>
                    ${escapeHtml(booking.pax)}</p>

                    ${booking.pickupPoint ? `<p><strong>Arrival / Pickup:</strong> ${escapeHtml(booking.pickupPoint)}${booking.pickupTime ? ` (${escapeHtml(booking.pickupTime)})` : ""}</p>` : ""}

                    <p><strong>Total Price:</strong>
                    ${escapeHtml(formatIDR(booking.totalPrice))}</p>

                    <p><strong>Payment Method:</strong>
                    ${isOnlinePayment ? "Online Payment" : "Pay on the Spot"}</p>
                </div>

                <h3>Payment Information</h3>
                ${paymentInformation}

                <p>
                    If you have any questions, simply reply to this email.
                    Our team will be happy to assist you.
                </p>

                <p>Best regards,<br>
                <strong>Ride ATV Bali Team</strong></p>
            </div>

            <div style="background:#f5f5f0;padding:16px;text-align:center;
                        font-size:12px;color:#666;">
                Ride ATV Bali | Bali, Indonesia
            </div>
        </div>
    `;

    const text = `
        Thank you for your booking, ${booking.fullName}!

        Booking ID: ${booking.bookingId}
        Activity: ${booking.product}
        ATV Option: ${booking.option}
        Travel Date: ${formatTravelDate(booking.date)}
        Participants: ${booking.pax}
        Arrival / Pickup: ${booking.pickupPoint || "-"}${booking.pickupTime ? ` (${booking.pickupTime})` : ""}
        Total Price: ${formatIDR(booking.totalPrice)}
        Payment Method: ${isOnlinePayment ? "Online Payment" : "Pay on the Spot"}

        ${
            isOnlinePayment
                ? `Complete your payment here: ${booking.paymentUrl}`
                : "Our team will contact you to confirm availability and payment instructions."
        }

        Best regards,
        Ride ATV Bali Team
    `;

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from,
            to: [booking.email],
            ...(replyTo ? { reply_to: replyTo } : {}),
            subject,
            html,
            text,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Failed to send booking confirmation email."
        );
    }

    return result;
}


export async function sendPaymentConfirmationEmail(booking) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const replyTo = process.env.EMAIL_REPLY_TO;

    if (!apiKey || !from) {
        throw new Error("Resend email configuration is incomplete.");
    }

    const totalPrice = formatIDR(Number(booking.totalPrice));

    const subject = `Payment Confirmed - ${booking.bookingId}`;

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;
                    margin:auto;color:#201f19;line-height:1.6;">

            <div style="background:#285c3c;padding:24px;text-align:center;">
                <h1 style="color:#ffffff;margin:0;">Ride ATV Bali</h1>
            </div>

            <div style="padding:28px 20px;">
                <h2>Payment Successfully Received!</h2>

                <p>
                    Dear ${escapeHtml(booking.fullName)},
                </p>

                <p>
                    We are pleased to confirm that your payment has
                    been successfully received.
                </p>

                <div style="background:#f5f5f0;padding:18px;border-radius:8px;">
                    <h3>Payment Details</h3>

                    <p><strong>Booking ID:</strong>
                    ${escapeHtml(booking.bookingId)}</p>

                    <p><strong>Activity:</strong>
                    ${escapeHtml(booking.product)}</p>

                    <p><strong>ATV Option:</strong>
                    ${escapeHtml(booking.option)}</p>

                    <p><strong>Travel Date:</strong>
                    ${escapeHtml(formatTravelDate(booking.date))}</p>

                    <p><strong>Participants:</strong>
                    ${escapeHtml(booking.pax)}</p>

                    <p><strong>Total Paid:</strong> ${escapeHtml(totalPrice)}</p>

                    <p>
                        <strong>Payment Status:</strong>
                        <span style="color:#34734c;font-weight:bold;">PAID</span>
                    </p>
                </div>

                <p>
                    Thank you for choosing Ride ATV Bali.
                    Our team will contact you regarding your
                    activity arrangements.
                </p>

                <p>
                    Please note that payment confirmation does not
                    necessarily mean your activity schedule has
                    been confirmed by the operator.
                </p>

                <p>
                    Best regards,<br>
                    <strong>Ride ATV Bali Team</strong>
                </p>
            </div>

            <div style="background:#f5f5f0;padding:16px;text-align:center;
                        font-size:12px;color:#666;">
                Ride ATV Bali | Bali, Indonesia
            </div>
        </div>
    `;

    const text = `
        Payment Successfully Received!

        Dear ${booking.fullName},

        Your payment has been successfully received.

        Booking ID: ${booking.bookingId}
        Activity: ${booking.product}
        ATV Option: ${booking.option}
        Travel Date: ${formatTravelDate(booking.date)}
        Participants: ${booking.pax}
        Total Paid: ${totalPrice}
        Payment Status: PAID

        Thank you for choosing Ride ATV Bali.

        Best regards,
        Ride ATV Bali Team
    `;

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `${booking.bookingId}-payment-confirmation`,
        },
        body: JSON.stringify({
            from,
            to: [booking.email],
            ...(replyTo ? { reply_to: replyTo } : {}),
            subject,
            html,
            text,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Failed to send payment confirmation email."
        );
    }

    return result;
}


export async function sendBookingConfirmedEmail(booking) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const replyTo = process.env.EMAIL_REPLY_TO;

    if (!apiKey || !from) {
        throw new Error("Resend email configuration is incomplete.");
    }

    const subject = `Your ATV Booking is Confirmed - ${booking.bookingId}`;

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;
                    margin:auto;color:#201f19;line-height:1.6;">

            <div style="background:#285c3c;padding:24px;text-align:center;">
                <h1 style="color:#ffffff;margin:0;">Ride ATV Bali</h1>
            </div>

            <div style="padding:28px 20px;">
                <h2>Your Booking is Confirmed!</h2>

                <p>Dear ${escapeHtml(booking.fullName)},</p>

                <p>
                    Great news! Your ATV booking has been confirmed by
                    the Ride ATV Bali team.
                </p>

                <div style="background:#f5f5f0;padding:18px;border-radius:8px;">
                    <h3>Confirmed Booking Details</h3>

                    <p><strong>Booking ID:</strong>
                    ${escapeHtml(booking.bookingId)}</p>

                    <p><strong>Activity:</strong>
                    ${escapeHtml(booking.product)}</p>

                    <p><strong>ATV Option:</strong>
                    ${escapeHtml(booking.option)}</p>

                    <p><strong>Travel Date:</strong>
                    ${escapeHtml(formatTravelDate(booking.date))}</p>

                    <p><strong>Participants:</strong>
                    ${escapeHtml(booking.pax)}</p>

                    <p><strong>Total Price:</strong>
                    ${escapeHtml(formatIDR(Number(booking.totalPrice)))}</p>
                </div>

                <p>
                    Please make sure to be ready at your agreed pickup
                    time and location, if hotel transfer is arranged.
                </p>

                <p>
                    If you have any questions or need assistance,
                    simply reply to this email.
                </p>

                <p>
                    We look forward to welcoming you in Bali!
                </p>

                <p>
                    Best regards,<br>
                    <strong>Ride ATV Bali Team</strong>
                </p>
            </div>

            <div style="background:#f5f5f0;padding:16px;text-align:center;
                        font-size:12px;color:#666;">
                Ride ATV Bali | Bali, Indonesia
            </div>
        </div>
    `;

    const text = `
Your Booking is Confirmed!

Dear ${booking.fullName},

Your ATV booking has been confirmed by the Ride ATV Bali team.

Booking ID: ${booking.bookingId}
Activity: ${booking.product}
ATV Option: ${booking.option}
Travel Date: ${formatTravelDate(booking.date)}
Participants: ${booking.pax}
Total Price: ${formatIDR(Number(booking.totalPrice))}

We look forward to welcoming you in Bali!

Best regards,
Ride ATV Bali Team
    `;

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `${booking.bookingId}-booking-confirmed`,
        },
        body: JSON.stringify({
            from,
            to: [booking.email],
            ...(replyTo ? { reply_to: replyTo } : {}),
            subject,
            html,
            text,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Failed to send booking confirmation email."
        );
    }

    return result;
}


// Internal notification email for Ride ATV Bali admin.
export async function sendAdminBookingNotification({
    event,
    booking,
}) {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;

    if (!apiKey || !from || !adminEmail) {
        throw new Error("Admin notification email configuration is incomplete.");
    }

    const eventLabels = {
        "new-booking": "New Booking Received",
        "payment-received": "Payment Received",
        "booking-confirmed": "Booking Confirmed",
    };

    const eventLabel = eventLabels[event];

    if (!eventLabel) {
        throw new Error(`Unsupported admin notification event: ${event}`);
    }

    const paymentMethod =
        booking.paymentMethod === "xendit" ||
        booking.paymentMethod === "Online Payment"
            ? "Online Payment"
            : "Pay on the Spot";

    const totalPrice = formatIDR(Number(booking.totalPrice || 0));
    const subject = `${eventLabel} - ${booking.bookingId}`;

    const details = [
        ["Booking ID", booking.bookingId],
        ["Customer", booking.fullName],
        ["Customer Email", booking.email],
        ["WhatsApp", booking.whatsapp || "Not provided"],
        ["Nationality", booking.nationality || "Not provided"],
        ["Activity", booking.product],
        ["ATV Option", booking.option],
        ["Travel Date", booking.date ? formatTravelDate(booking.date) : "Not provided"],
        ["Participants", booking.pax],
        ["Total Price", totalPrice],
        ["Payment Method", paymentMethod],
        ["Payment Status", booking.paymentStatus || "Not provided"],
        ["Booking Status", booking.bookingStatus || "Not provided"],
        ["Pickup Time", booking.pickupTime || "Not provided"],
        ["Pickup Point", booking.pickupPoint || "Not provided"],
        ["Customer Note", booking.note || "None"],
    ];

    const detailRows = details.map(([label, value]) => `
        <tr>
            <td style="padding:9px 10px;border-bottom:1px solid #e8e5df;
                color:#6b665e;width:38%;vertical-align:top;">
                <strong>${escapeHtml(label)}</strong>
            </td>
            <td style="padding:9px 10px;border-bottom:1px solid #e8e5df;
                color:#201f19;vertical-align:top;">
                ${escapeHtml(value)}
            </td>
        </tr>
    `).join("");

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:640px;
                    margin:auto;color:#201f19;line-height:1.6;">
            <div style="background:#285c3c;padding:22px;text-align:center;">
                <h1 style="color:#ffffff;margin:0;">Ride ATV Bali</h1>
                <p style="color:#e8f0e9;margin:5px 0 0;">Admin Booking Notification</p>
            </div>
            <div style="padding:24px 18px;">
                <h2 style="margin-top:0;">${escapeHtml(eventLabel)}</h2>
                <p>A booking event requires your attention. Details are below.</p>
                <table style="width:100%;border-collapse:collapse;
                    background:#fbf9f6;">
                    ${detailRows}
                </table>
                <p style="margin-top:22px;">
                    Please review the booking database in Google Sheets
                    and take any necessary action.
                </p>
            </div>
            <div style="background:#f5f5f0;padding:14px;text-align:center;
                        font-size:12px;color:#666;">
                Ride ATV Bali | Internal Notification
            </div>
        </div>
    `;

    const text = [
        eventLabel,
        "",
        ...details.map(([label, value]) => `${label}: ${value}`),
        "",
        "Please review the booking database in Google Sheets.",
    ].join("\n");

    // Stable key prevents duplicate messages when the same event is retried.
    const idempotencyKey = `${booking.bookingId}-${event}-admin`;

    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
            from,
            to: [adminEmail],
            subject,
            html,
            text,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || `Failed to send ${eventLabel} admin notification.`
        );
    }

    return result;
}
