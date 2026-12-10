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

    export async function appendBooking(values) {
    const spreadsheetId = process.env.GOOGLE_SHEET_ID;

    if (!spreadsheetId) {
        throw new Error("GOOGLE_SHEET_ID is not configured.");
    }

    const sheets = getGoogleSheetsClient();

    const response = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: "'Bookings'!A1:S",
        valueInputOption: "USER_ENTERED",
        insertDataOption: "INSERT_ROWS",
        requestBody: {
        values: [values],
        },
    });

    return response.data;
}
