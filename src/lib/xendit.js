
export async function createPaymentSession({
    bookingId,
    amount,
    customer,
    description,
}) {
    const secretKey = process.env.XENDIT_SECRET_KEY;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    if (!secretKey) {
        throw new Error("XENDIT_SECRET_KEY is not configured.");
    }

    if (!baseUrl) {
        throw new Error("NEXT_PUBLIC_BASE_URL is not configured.");
    }

    const fullName = customer.name.trim().split(/\s+/);
    const givenNames = fullName.shift() || "Customer";
    const surname = fullName.join(" ") || givenNames;

    const response = await fetch("https://api.xendit.co/sessions", {
        method: "POST",
        headers: {
        Authorization:
            `Basic ${Buffer.from(`${secretKey}:`).toString("base64")}`,
        "Content-Type": "application/json",
        },
        body: JSON.stringify({
        reference_id: bookingId,
        session_type: "PAY",
        mode: "PAYMENT_LINK",
        amount,
        currency: "IDR",
        country: "ID",
        customer: {
            reference_id: bookingId,
            type: "INDIVIDUAL",
            email: customer.email,
            mobile_number: customer.whatsapp,
            individual_detail: {
            given_names: givenNames,
            surname,
            },
        },
        description,
        success_return_url:
            `${baseUrl}/booking/success?bookingId=${encodeURIComponent(bookingId)}`,
        cancel_return_url:
            `${baseUrl}/booking/cancel?bookingId=${encodeURIComponent(bookingId)}`,
        }),
    });

    const result = await response.json();

    if (!response.ok) {
        console.error("XENDIT CREATE SESSION ERROR:", result);

        throw new Error(
        result.message || "Failed to create Xendit payment session."
        );
    }

    if (!result.payment_session_id || !result.payment_link_url) {
        throw new Error("Xendit did not return a valid payment session.");
    }

    return result;
}
