"use client";

import { useEffect, useState } from "react";
import { readProgress, subscribeProgress, writeProgress } from "./progress";

export function MarkComplete({ id }: { id: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sync = () => setDone(readProgress().includes(id));
    sync();
    return subscribeProgress(sync);
  }, [id]);

  function toggle() {
    const current = readProgress();
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    writeProgress(next);
    setDone(next.includes(id));
  }

  return (
    <button type="button" className="btn btn-ghost" onClick={toggle}>
      {done ? "Mark as not done" : "Mark lesson done"}
    </button>
  );
}
