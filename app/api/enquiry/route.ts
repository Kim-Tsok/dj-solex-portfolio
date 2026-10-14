import { formatEnquiry, LIMITS, type Enquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Honeypot filled → pretend it worked.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const enquiry: Enquiry = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email),
    phone: clean(body.phone, LIMITS.phone) || undefined,
    service: clean(body.service, LIMITS.service),
    date: clean(body.date, LIMITS.date) || undefined,
    details: clean(body.details, LIMITS.details),
    persona: clean(body.persona, 10) || undefined,
  };

  if (!enquiry.name || !enquiry.email || !enquiry.details || !enquiry.service) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const tasks: Promise<unknown>[] = [];

  const sheet = process.env.SHEETS_WEBHOOK_URL;
  if (sheet) {
    tasks.push(
      fetch(sheet, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
      }),
    );
  }

  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (phone && apikey) {
    const qs = new URLSearchParams({ phone, apikey, text: formatEnquiry(enquiry) });
    tasks.push(fetch(`https://api.callmebot.com/whatsapp.php?${qs}`));
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === "rejected") console.error("[enquiry] delivery failed:", r.reason);
  }

  return Response.json({ ok: true });
}
