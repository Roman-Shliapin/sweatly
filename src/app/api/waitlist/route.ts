import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email } = await req.json();

  console.log("API key:", process.env.RESEND_API_KEY);
  console.log("Email:", email);

  if (!email) {
    return NextResponse.json({ error: "Brak emaila" }, { status: 400 });
  }

  const result = await resend.emails.send({
    from: "Sweatly <onboarding@resend.dev>",
    to: "romashlaypin@gmail.com",
    subject: "Nowy zapis na betę!",
    text: `Nowy trener zapisał się: ${email}`,
  });

  return NextResponse.json({ success: true });
}
