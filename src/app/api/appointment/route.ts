import { NextResponse } from "next/server";
import { locations } from "@/lib/locations";

/**
 * Appointment request intake.
 * TODO(launch): forward to the clinic's real destination (EHR/CRM, HubSpot, or email via Resend/Postmark).
 * Keep payloads free of PHI — the form asks only for contact + scheduling info.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, 200) : "");
  const req_ = { firstName: str("firstName"), lastName: str("lastName"), phone: str("phone"), email: str("email") };

  if (!req_.firstName || !req_.lastName || !req_.phone || !/^\S+@\S+\.\S+$/.test(req_.email)) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }
  if (!locations.some((l) => l.slug === str("location"))) {
    return NextResponse.json({ ok: false, error: "Unknown clinic" }, { status: 422 });
  }

  const lead = {
    ...req_,
    location: str("location"),
    reason: str("reason"),
    service: str("service"),
    date: str("date"),
    contactTime: str("contactTime"),
    insured: str("insured"),
    insuranceCompany: str("insured") === "yes" ? str("insuranceCompany") : "",
    smsOptIn: body.smsOptIn === "on",
    receivedAt: new Date().toISOString(),
  };

  console.info("[appointment-request]", lead.location, lead.reason, lead.receivedAt);
  return NextResponse.json({ ok: true });
}
