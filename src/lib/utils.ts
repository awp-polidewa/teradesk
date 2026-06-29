import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, format: "short" | "long" | "full" = "short"): string {
  const d = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    ...(format === "short" && { day: "numeric", month: "short", year: "numeric" }),
    ...(format === "long" && { day: "numeric", month: "long", year: "numeric" }),
    ...(format === "full" && { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }),
  };
  return d.toLocaleDateString("id-ID", options);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
