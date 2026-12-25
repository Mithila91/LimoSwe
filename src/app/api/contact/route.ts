import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, vehicle, luggage, concierge, message, newsletter } = body;

    const { error } = await resend.emails.send({
      from: "Limo Sweden Booking <noreply@limoswe.se>",
      to: ["info@limoswe.se"],
      replyTo: email,
      subject: `New Booking Request — ${vehicle || "Any vehicle"} — ${name}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background: #F4F2ED;">
          <div style="max-width: 600px; margin: 0 auto; padding: 32px 16px; font-family: Georgia, serif;">

            <!-- Header -->
            <div style="border-top: 3px solid #C4A86A; background: #ffffff; padding: 32px; margin-bottom: 2px;">
              <p style="margin: 0 0 4px; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #C4A86A;">Limo Sweden</p>
              <h1 style="margin: 0; font-size: 24px; font-weight: 300; color: #1a1410; letter-spacing: 0.05em;">New Booking Request</h1>
            </div>

            <!-- Details -->
            <div style="background: #ffffff; padding: 32px; margin-bottom: 2px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999; width: 130px;">Name</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; color: #1a1410; font-size: 15px;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Email</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-size: 15px;"><a href="mailto:${email}" style="color: #C4A86A; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Phone</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; color: #1a1410; font-size: 15px;">${phone}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Vehicle</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; color: #1a1410; font-size: 15px;">${vehicle || "No preference"}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Luggage</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; color: #1a1410; font-size: 15px;">${luggage || "Not specified"}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Concierge</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #ede9e0; color: #1a1410; font-size: 15px;">${concierge ? "Yes" : "No"}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #999;">Newsletter</td>
                  <td style="padding: 10px 0; color: #1a1410; font-size: 15px;">${newsletter ? "Yes" : "No"}</td>
                </tr>
              </table>
            </div>

            <!-- Message -->
            <div style="background: #ffffff; padding: 32px; border-left: 3px solid #C4A86A;">
              <p style="margin: 0 0 10px; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #999;">Message</p>
              <p style="margin: 0; color: #1a1410; font-size: 15px; line-height: 1.7;">${message}</p>
            </div>

          </div>
        </body>
        </html>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
