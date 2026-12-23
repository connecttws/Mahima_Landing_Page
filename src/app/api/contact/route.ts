import { google } from "googleapis";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Validate required fields
    const { name, phone, gender, city, focus, hba1c } = body;

    if (!name?.trim() || !phone?.trim() || !gender?.trim() || !city?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, gender, and city are required." },
        { status: 400 }
      );
    }

    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const sheetRange = process.env.GOOGLE_SHEET_RANGE || "Sheet1!A:G";

    // If Google Sheet ID or credentials are not configured yet, succeed gracefully
    if (!clientEmail || !privateKey || !sheetId || sheetId === "your_google_sheet_id_here") {
      console.warn(
        "[Google Sheets]: GOOGLE_SHEET_ID or Service Account credentials not configured in .env.local. Lead not written to Sheets."
      );
      return NextResponse.json(
        {
          success: true,
          sheetConnected: false,
          message:
            "Consultation received. Configure GOOGLE_SHEET_ID in .env.local to sync with Google Sheets.",
        },
        { status: 200 }
      );
    }

    // 2. Authenticate with Google using Service Account JWT client
    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    // 3. Append a new row to the Google Sheet (Columns A to G)
    // Columns: Timestamp | Name | Phone | Gender | City | Primary Health Focus | Recent HbA1c
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: sheetRange,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            name.trim(),
            phone.trim(),
            gender.trim(),
            city.trim(),
            focus || "—",
            hba1c?.trim() || "—",
          ],
        ],
      },
    });

    return NextResponse.json({ success: true, sheetConnected: true }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[Google Sheets API Error]:", message);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again later." },
      { status: 500 }
    );
  }
}
