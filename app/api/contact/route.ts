import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const formspreeId = process.env.FORMSPREE_FORM_ID;
    if (formspreeId) {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to deliver inquiry right now. Please email support@freelancecalcsuite.online." },
          { status: 502 },
        );
      }
      return NextResponse.json({ success: true });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Freelance Calc Suite <noreply@freelancecalcsuite.online>",
          to: ["support@freelancecalcsuite.online"],
          reply_to: email.trim(),
          subject: `[Contact Form] ${subject || "General"} — ${name.trim()}`,
          text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${subject || "General"}\n\n${message.trim()}`,
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to deliver inquiry right now. Please email support@freelancecalcsuite.online." },
          { status: 502 },
        );
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      {
        error:
          "Web form delivery is temporarily unconfigured. Please email support@freelancecalcsuite.online directly.",
      },
      { status: 503 },
    );
  } catch (err) {
    console.error("[Contact API] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please email support@freelancecalcsuite.online." },
      { status: 500 },
    );
  }
}
