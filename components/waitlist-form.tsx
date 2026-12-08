"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "forwarded" | "unstored" | "error";

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          website: String(data.get("website") ?? ""),
        }),
      });
      const body = (await response.json()) as { error?: string; forwarded?: boolean };
      if (!response.ok) {
        setStatus("error");
        setMessage(body.error || "The form could not be sent.");
        return;
      }
      form.reset();
      if (body.forwarded) {
        setStatus("forwarded");
        setMessage("You're on the list. We'll use this email when checkout is connected.");
      } else {
        setStatus("unstored");
        setMessage(
          "This deployment has no waitlist inbox yet, so the signup was not stored. Set WAITLIST_WEBHOOK_URL to deliver names and emails.",
        );
      }
    } catch {
      setStatus("error");
      setMessage("The form could not be sent. Try again in a minute.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={80}
            className="min-h-12 rounded-xl border border-line bg-card px-3 text-base font-normal"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={120}
            className="min-h-12 rounded-xl border border-line bg-card px-3 text-base font-normal"
          />
        </label>
      </div>
      <label className="absolute -left-[9999px]" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn btn-primary w-full sm:w-auto" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Join the waitlist"}
      </button>
      {message ? (
        <p role="status" className={status === "error" ? "text-sm text-signal" : "text-sm text-ink-soft"}>
          {message}
        </p>
      ) : (
        <p className="text-sm text-ink-soft">
          No card on this page. The $297 price is a display price until a checkout link is connected.
        </p>
      )}
    </form>
  );
}
