import { NextResponse } from "next/server";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  carMake?: string;
  carModel?: string;
  year?: string;
  services?: string[];
  details?: string;
};

const requiredFields: Array<keyof QuotePayload> = [
  "name",
  "phone",
  "carMake",
  "carModel",
  "year"
];

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as QuotePayload | null;

  if (!payload) {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const missingField = requiredFields.find((field) => !String(payload[field] || "").trim());
  if (missingField || !payload.services?.length) {
    return NextResponse.json({ message: "Please complete all required fields." }, { status: 400 });
  }

  if (!/^\d{4}$/.test(String(payload.year))) {
    return NextResponse.json({ message: "Please enter a valid vehicle year." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.QUOTE_TO_EMAIL || "mcwrapspdx@gmail.com";
  const fromEmail = process.env.QUOTE_FROM_EMAIL || "Magic City Wraps <quotes@magiccitywraps.com>";

  if (!resendApiKey) {
    return NextResponse.json(
      { message: "Email delivery is not configured yet. Add RESEND_API_KEY to enable quote emails." },
      { status: 503 }
    );
  }

  const emailHtml = `
    <h2>New Magic City Wraps quote request</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email || "Not provided")}</p>
    <p><strong>Vehicle:</strong> ${escapeHtml(payload.year)} ${escapeHtml(payload.carMake)} ${escapeHtml(payload.carModel)}</p>
    <p><strong>Requested Services:</strong> ${payload.services.map(escapeHtml).join(", ")}</p>
    <p><strong>Details:</strong></p>
    <p>${escapeHtml(payload.details || "No details provided").replace(/\n/g, "<br />")}</p>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email || undefined,
      subject: `Quote Request: ${payload.year} ${payload.carMake} ${payload.carModel}`,
      html: emailHtml
    })
  });

  if (!response.ok) {
    return NextResponse.json(
      { message: "Email could not be sent right now. Please call or email us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ message: "Quote request sent." });
}

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
