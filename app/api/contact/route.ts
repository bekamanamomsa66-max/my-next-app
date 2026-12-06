 import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function cleanHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot check (bots often fill hidden fields)
    const website = String(body?.website ?? "").trim();
    if (website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = cleanHeaderValue(String(body?.name ?? "")).slice(0, 120);
    const email = cleanHeaderValue(String(body?.email ?? "")).slice(0, 180);
    const subject = cleanHeaderValue(String(body?.subject ?? "")).slice(0, 200);
    const message = String(body?.message ?? "").trim().slice(0, 4000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const toEmail = process.env.CONTACT_TO_EMAIL || gmailUser;

    if (!gmailUser || !gmailAppPassword || !toEmail) {
      return NextResponse.json(
        { error: "Email environment variables are missing." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Meseret Taye Foundation Website" <${gmailUser}>`,
      to: toEmail,
      replyTo: email,
      subject: subject || `New Contact Message from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject || "N/A"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Contact email send error:", error);
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}