import { NextResponse } from "next/server";
import { SITE_MODE, flags } from "@/site.config";

const NOT_OPEN = "Sign-ups aren't open yet";
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

type Body = Record<string, unknown>;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Truthful sign-up handler.
 * - Forwards to SUBSCRIBE_ENDPOINT (server env) only outside preview mode.
 * - Reports success ONLY when the endpoint confirms with a 2xx.
 * - Otherwise answers "Sign-ups aren't open yet". It never claims an order or a sign-up it did not make.
 */
export async function POST(req: Request) {
  let body: Body = {};
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "That request could not be read." }, { status: 400 });
  }

  // Honeypot: bots fill this in. Pretend nothing happened, but never claim success.
  if (str(body.website, 200)) {
    return NextResponse.json({ ok: false, message: NOT_OPEN }, { status: 200 });
  }

  const email = str(body.email, 320);
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, message: "Please enter a valid email address." }, { status: 422 });
  }

  const endpoint = process.env.SUBSCRIBE_ENDPOINT;
  if (!endpoint || !flags.signupsAllowed) {
    return NextResponse.json({ ok: false, message: NOT_OPEN }, { status: 200 });
  }

  const payload = {
    email,
    source: str(body.source, 60) || "site",
    message: str(body.message, 2000) || undefined,
    plan: typeof body.plan === "object" && body.plan !== null ? body.plan : undefined,
    mode: SITE_MODE,
    at: new Date().toISOString(),
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (res.ok) {
      return NextResponse.json({ ok: true, message: "Thank you. You're on the list." }, { status: 200 });
    }
  } catch {
    // fall through: not confirmed
  }
  return NextResponse.json(
    { ok: false, message: "We couldn't confirm your sign-up. Please try again later." },
    { status: 502 },
  );
}
