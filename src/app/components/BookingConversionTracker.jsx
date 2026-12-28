"use client";

import { useEffect } from "react";
import { fireGoogleAdsBookingConversion } from "@/lib/analytics";

export default function BookingConversionTracker({ bookingId }) {
    useEffect(() => {
        if (!bookingId || bookingId === "-") return;

        let storedValue;
        try {
            const raw = sessionStorage.getItem(`rideatvbali_booking_${bookingId}`);
            if (raw) {
                storedValue = JSON.parse(raw);
            }
        } catch {
            // ignore storage errors
        }

        fireGoogleAdsBookingConversion({
            transactionId: bookingId,
            value: storedValue?.totalPrice,
            currency: storedValue?.currency || "IDR",
        });
    }, [bookingId]);

    return null;
}
