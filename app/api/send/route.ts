import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    // Basic console log for server-side inspection during dev
    console.log("contact payload:", JSON.stringify(data));

    // Simulate sending or call your backend here.
    // For labs we respond ok. To forward to your backend, do a fetch to your backend URL.

    return NextResponse.json({ ok: true, message: "Received" });
  } catch (err) {
    console.error("api/send error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}