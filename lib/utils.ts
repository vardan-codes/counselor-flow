import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function initials(name: string): string {
  const cleaned = name.replace(/\s+\d+$/, "").trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  const first = parts[0][0] ?? "";
  // Keep a trailing number if the display name has one (matches prototype, e.g. "K6")
  const numMatch = name.match(/(\d+)$/);
  if (numMatch) return (first + numMatch[1][0]).toUpperCase();
  return (first + (parts[parts.length - 1][0] ?? "")).toUpperCase();
}

export function formatINR(value: number): string {
  return "₹" + value.toLocaleString("en-IN");
}

/** Deterministic pseudo-random generator so server and client render the same data. */
export function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
