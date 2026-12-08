"use client";

const KEY = "playbook-progress-v1";
const EVENT = "playbook-progress";

export function readProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { completed?: unknown };
    if (!Array.isArray(parsed.completed)) return [];
    return parsed.completed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function writeProgress(completed: string[]) {
  localStorage.setItem(KEY, JSON.stringify({ completed }));
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeProgress(listener: () => void) {
  window.addEventListener(EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}
