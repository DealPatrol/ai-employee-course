"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LockButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function lock() {
    setPending(true);
    await fetch("/api/access", { method: "DELETE" });
    router.push("/learn");
    router.refresh();
  }

  return (
    <button type="button" className="text-sm underline decoration-line underline-offset-4" onClick={lock} disabled={pending}>
      {pending ? "Locking…" : "Lock this browser"}
    </button>
  );
}
