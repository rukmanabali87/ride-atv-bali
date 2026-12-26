import { google } from "googleapis";

function getGoogleSheetsClient() {
    const email = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!email || !privateKey) {
        throw new Error("Google Sheets credentials are not configured.");
    }

    const auth = new google.auth.JWT({
        email,
        key: privateKey,
        scopes: [
            "https://www.googleapis.com/auth/spreadsheets",
        ],
    });

    return google.sheets({
        version: "v4",
        auth,
    });
}

function getSpreadsheetId() {
    const id = process.env.GOOGLE_SHEET_ID;

    if (!id) {
        throw new Error("GOOGLE_SHEET_ID is not configured.");
    }

    return id;
}

// =====================================================
// APPEND NEW BOOKING
// =====================================================

export async function appendBooking(values) {
    const sheets = getGoogleSheetsClient();

    const response = await sheets.spreadsheets.values.append({
        spreadsheetId: getSpreadsheetId(),
        range: "'Bookings'!A1:V",
        valueInputOption: "USER_ENTERED",
        insertDataOption: "INSERT_ROWS",
        requestBody: {
            values: [values],
        },
    });

    return response.data;
}

// =====================================================
// UPDATE PAYMENT STATUS
// =====================================================

export async function updateBookingPayment({
    bookingId,
    paymentStatus,
    paymentId = "",
}) {
    const sheets = getGoogleSheetsClient();
    const spreadsheetId = getSpreadsheetId();

    // Read booking records, including Payment Email Status in W
    const result = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "'Bookings'!A:W",
    });

    const rows = result.data.values || [];

    const rowIndex = rows.findIndex(
        (row) => row[0] === bookingId
    );

    if (rowIndex === -1) {
        throw new Error(`Booking not found: ${bookingId}`);
    }

    const rowNumber = rowIndex + 1;
    const row = rows[rowIndex];

    const currentStatus = row[13] || "";
    const paymentEmailStatus = row[22] || "";

    // Never downgrade a paid booking to expired
    if (currentStatus === "Paid" && paymentStatus === "Expired") {
        return {
            updated: false,
            reason: "Booking is already paid.",
            paymentEmailStatus,
        };
    }

    const updates = [
        {
            range: `'Bookings'!N${rowNumber}`,
            values: [[paymentStatus]],
        },
    ];

    // Save Xendit Payment ID in column T
    if (paymentId) {
        updates.push({
            range: `'Bookings'!T${rowNumber}`,
            values: [[paymentId]],
        });
    }

    await sheets.spreadsheets.values.batchUpdate({
        spreadsheetId,
        requestBody: {
            valueInputOption: "RAW",
            data: updates,
        },
    });

    // Return complete booking information for email notifications
    return {
        updated: true,
        bookingId,
        paymentStatus,
        paymentId,
        paymentEmailStatus,

        booking: {
            bookingId: row[0] || "",
            fullName: row[2] || "",
            email: row[3] || "",
            whatsapp: row[4] || "",
            nationality: row[5] || "",
            product: row[6] || "",
            date: row[7] || "",
            option: row[8] || "",
            pax: row[9] || "",
            pricePerPax: row[10] || "",
            totalPrice: row[11] || "",
            paymentMethod: row[12] || "",
            paymentStatus: paymentStatus,
            pickupTime: row[14] || "",
            pickupPoint: row[15] || "",
            note: row[16] || "",
            bookingStatus: row[20] || "",
        },
    };
}

// =====================================================
// MARK PAYMENT EMAIL AS SENT
// =====================================================

export async function markPaymentEmailSent(bookingId) {
    const sheets = getGoogleSheetsClient();
    const spreadsheetId = getSpreadsheetId();

    const result = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "'Bookings'!A:A",
    });

    const rows = result.data.values || [];

    const rowIndex = rows.findIndex(
        (row) => row[0] === bookingId
    );

    if (rowIndex === -1) {
        throw new Error(`Booking not found: ${bookingId}`);
    }

    const rowNumber = rowIndex + 1;

    await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `'Bookings'!W${rowNumber}`,
        valueInputOption: "RAW",
        requestBody: {
            values: [["Sent"]],
        },
    });

    return {
        updated: true,
        bookingId,
        emailStatus: "Sent",
    };
}

// =====================================================
// GET BOOKING FOR CONFIRMATION EMAIL
// =====================================================

export async function getBookingForConfirmation(bookingId) {
    const sheets = getGoogleSheetsClient();
    const spreadsheetId = getSpreadsheetId();

    const result = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "'Bookings'!A:X",
    });

    const rows = result.data.values || [];

    const rowIndex = rows.findIndex(
        (row) => row[0] === bookingId
    );

    if (rowIndex === -1) {
        throw new Error(`Booking not found: ${bookingId}`);
    }

    const row = rows[rowIndex];

    return {
        bookingId: row[0] || "",
        fullName: row[2] || "",
        email: row[3] || "",
        whatsapp: row[4] || "",
        nationality: row[5] || "",
        product: row[6] || "",
        date: row[7] || "",
        option: row[8] || "",
        pax: row[9] || "",
        pricePerPax: row[10] || "",
        totalPrice: row[11] || "",
        paymentMethod: row[12] || "",
        paymentStatus: row[13] || "",
        pickupTime: row[14] || "",
        pickupPoint: row[15] || "",
        note: row[16] || "",
        bookingStatus: row[20] || "",
        adminNotes: row[21] || "",
        paymentEmailStatus: row[22] || "",
        confirmationEmailStatus: row[23] || "",
        rowNumber: rowIndex + 1,
    };
}

// =====================================================
// UPDATE BOOKING CONFIRMATION EMAIL STATUS
// =====================================================

export async function updateBookingConfirmationEmailStatus({
    rowNumber,
    status,
}) {
    const sheets = getGoogleSheetsClient();

    await sheets.spreadsheets.values.update({
        spreadsheetId: getSpreadsheetId(),
        range: `'Bookings'!X${rowNumber}`,
        valueInputOption: "RAW",
        requestBody: {
            values: [[status]],
        },
    });

    return {
        updated: true,
        status,
    };
}
