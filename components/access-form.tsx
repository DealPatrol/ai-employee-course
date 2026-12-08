"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AccessForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: String(data.get("code") ?? "") }),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(body.error || "That code does not match.");
        setPending(false);
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError("The code could not be checked. Try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium" htmlFor="access-code">
        Access code
      </label>
      <input
        id="access-code"
        name="code"
        type="password"
        autoComplete="current-password"
        required
        className="min-h-12 rounded-xl border border-line bg-card px-3"
      />
      <button className="btn btn-pine w-full sm:w-auto" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Unlock the lessons"}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-signal">
          {error}
        </p>
      ) : (
        <p className="text-sm text-ink-soft">
          The code stays on the server. This browser keeps an access cookie for six months.
        </p>
      )}
    </form>
  );
}
