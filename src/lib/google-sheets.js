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

export async function updateBookingPayment({
    bookingId,
    paymentStatus,
    paymentId = "",
    }) {
    const sheets = getGoogleSheetsClient();
    const spreadsheetId = getSpreadsheetId();

    // Find booking by Booking ID in column A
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

    // Read current payment status in column N
    const currentResult = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `'Bookings'!N${rowNumber}`,
    });

    const currentStatus = currentResult.data.values?.[0]?.[0] || "";

    // Never downgrade a paid booking to expired
    if (currentStatus === "Paid" && paymentStatus === "Expired") {
        return {
        updated: false,
        reason: "Booking is already paid.",
        };
    }

    const updates = [
        {
        range: `'Bookings'!N${rowNumber}`,
        values: [[paymentStatus]],
        },
    ];

    // Save Xendit Payment ID in column T when available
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

    return {
        updated: true,
        bookingId,
        paymentStatus,
        paymentId,
    };
}
