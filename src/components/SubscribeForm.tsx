"use client";

import { useId, useState } from "react";

type State =
  | { s: "idle" }
  | { s: "sending" }
  | { s: "done"; msg: string }
  | { s: "error"; msg: string };

export async function postSubscribe(payload: Record<string, unknown>): Promise<State> {
  try {
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (res.ok && data.ok === true) return { s: "done", msg: data.message ?? "Thank you." };
    return { s: "error", msg: data.message ?? "Sign-ups aren't open yet" };
  } catch {
    return { s: "error", msg: "We couldn't reach the server. Please try again later." };
  }
}

export function SubscribeForm({
  source,
  button = "Join the pack",
  withMessage = false,
  dark = false,
}: {
  source: string;
  button?: string;
  withMessage?: boolean;
  dark?: boolean;
}) {
  const id = useId();
  const [state, setState] = useState<State>({ s: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState({ s: "sending" });
    setState(
      await postSubscribe({
        email: form.get("email"),
        message: form.get("message") || undefined,
        website: form.get("website"),
        source,
      }),
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className={dark ? "sr-only" : "mb-1 block text-sm font-medium"}>
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="field"
          />
        </div>
        <button type="submit" className={`btn self-end ${dark ? "btn-light" : "btn-primary"}`} disabled={state.s === "sending"}>
          {state.s === "sending" ? "Sending…" : button}
        </button>
      </div>
      {withMessage && (
        <div>
          <label htmlFor={`${id}-msg`} className="mb-1 block text-sm font-medium">Message</label>
          <textarea id={`${id}-msg`} name="message" rows={5} required maxLength={2000} className="field" />
        </div>
      )}
      {/* Honeypot, hidden from people and assistive tech */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p aria-live="polite" role="status" className={`min-h-6 text-sm font-medium ${state.s === "error" ? (dark ? "text-sand" : "text-berry") : ""}`}>
        {state.s === "done" || state.s === "error" ? state.msg : ""}
      </p>
    </form>
  );
}
