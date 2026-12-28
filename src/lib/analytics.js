// Google Ads & GA4 / GTM conversion tracking helper.
// Configure IDs in .env.local:
// NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
// NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
// NEXT_PUBLIC_GADS_ID=AW-XXXXXXXXXX
// NEXT_PUBLIC_GADS_BOOKING_LABEL=xxxxxxxxxxxxxxxx
// NEXT_PUBLIC_GADS_WHATSAPP_LABEL=yyyyyyyyyyyyyyyy

export function pushEvent(eventName, params = {}) {
    if (typeof window === "undefined") return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: eventName,
        ...params,
    });

    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
    }
}

export function trackWhatsAppClick(location = "general", packageName = "") {
    pushEvent("whatsapp_click", {
        event_category: "engagement",
        click_location: location,
        package_name: packageName || undefined,
    });

    const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
    const waLabel = process.env.NEXT_PUBLIC_GADS_WHATSAPP_LABEL;

    if (
        typeof window !== "undefined" &&
        typeof window.gtag === "function" &&
        gadsId &&
        waLabel
    ) {
        window.gtag("event", "conversion", {
            send_to: `${gadsId}/${waLabel}`,
        });
    }
}

export function trackBeginCheckout({
    productSlug,
    productTitle,
    optionName,
    pax,
    totalPrice,
    currency = "IDR",
    method,
}) {
    pushEvent("begin_checkout", {
        currency,
        value: totalPrice,
        payment_type: method,
        items: [
            {
                item_id: productSlug,
                item_name: productTitle,
                item_variant: optionName,
                quantity: pax,
                price: pax > 0 ? Math.round(totalPrice / pax) : totalPrice,
            },
        ],
    });
}

export function trackBookingConversion({
    bookingId,
    productSlug,
    productTitle,
    optionName,
    pax,
    totalPrice,
    currency = "IDR",
    method,
}) {
    const eventName = method === "xendit" ? "add_payment_info" : "generate_lead";

    pushEvent(eventName, {
        transaction_id: bookingId,
        currency,
        value: totalPrice,
        payment_type: method,
        item_id: productSlug,
        item_name: productTitle,
        item_variant: optionName,
        quantity: pax,
    });

    // For Pay on the Spot, fire Google Ads booking conversion immediately upon confirmed booking ID
    if (method === "pay_on_spot") {
        fireGoogleAdsBookingConversion({
            transactionId: bookingId,
            value: totalPrice,
            currency,
        });
    }
}

export function fireGoogleAdsBookingConversion({
    transactionId,
    value,
    currency = "IDR",
}) {
    if (typeof window === "undefined") return;

    pushEvent("booking_completed", {
        transaction_id: transactionId,
        value,
        currency,
    });

    const gadsId = process.env.NEXT_PUBLIC_GADS_ID;
    const bookingLabel = process.env.NEXT_PUBLIC_GADS_BOOKING_LABEL;

    if (typeof window.gtag === "function" && gadsId && bookingLabel) {
        window.gtag("event", "conversion", {
            send_to: `${gadsId}/${bookingLabel}`,
            transaction_id: transactionId || undefined,
            value: typeof value === "number" ? value : undefined,
            currency,
        });
    }
}
