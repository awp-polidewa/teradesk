"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";

type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
  variant?: ToastVariant;
  message: string;
  onClose?: () => void;
}

const icons: Record<ToastVariant, React.ReactNode> = {
  success: <CheckCircle className="h-4 w-4 text-[var(--color-success)]" />,
  error: <AlertCircle className="h-4 w-4 text-[var(--color-danger)]" />,
  warning: <AlertTriangle className="h-4 w-4 text-[var(--color-warning)]" />,
  info: <Info className="h-4 w-4 text-[var(--color-info)]" />,
};

const bgColors: Record<ToastVariant, string> = {
  success: "bg-[var(--color-success-light)] border-[var(--color-success)]/20",
  error: "bg-[var(--color-danger-light)] border-[var(--color-danger)]/20",
  warning: "bg-[var(--color-warning-light)] border-[var(--color-warning)]/20",
  info: "bg-[var(--color-info-light)] border-[var(--color-info)]/20",
};

export function Toast({ variant = "info", message, onClose }: ToastProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[var(--radius-lg)] border px-4 py-3 shadow-lg animate-slide-in-right",
        bgColors[variant]
      )}
      role="alert"
    >
      <div className="mt-0.5">{icons[variant]}</div>
      <p className="flex-1 text-sm text-[var(--color-neutral-700)]">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="text-[var(--color-neutral-400)] hover:text-[var(--color-neutral-600)] transition-colors"
          aria-label="Tutup"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

// Toast Container — fixed position
interface ToastContainerProps {
  children: React.ReactNode;
}

export function ToastContainer({ children }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {children}
    </div>
  );
}
