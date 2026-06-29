"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-[var(--radius-full)] px-2 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-neutral-100)] text-[var(--color-neutral-600)]",
        primary: "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]",
        success: "bg-[var(--color-success-light)] text-[var(--color-success-dark)]",
        warning: "bg-[var(--color-warning-light)] text-[var(--color-warning-dark)]",
        danger: "bg-[var(--color-danger-light)] text-[var(--color-danger-dark)]",
        info: "bg-[var(--color-info-light)] text-[var(--color-info-dark)]",
        pending: "bg-[var(--color-pending-light)] text-[var(--color-pending-dark)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/* Status Badge — maps status string to color */
const statusColorMap: Record<string, "default" | "primary" | "success" | "warning" | "danger" | "info" | "pending"> = {
  draft: "default",
  diterima: "info",
  didisposisi: "warning",
  ditindaklanjuti: "pending",
  selesai: "success",
  diarsipkan: "default",
  menunggu_persetujuan: "info",
  menunggu_review_bendahara: "pending",
  disetujui: "success",
  ditolak: "danger",
  dikirim: "primary",
  aktif: "success",
  nonaktif: "default",
  biasa: "default",
  penting: "warning",
  rahasia: "danger",
  baru: "info",
  diproses: "warning",
};

const statusLabelMap: Record<string, string> = {
  draft: "Draft",
  diterima: "Diterima",
  didisposisi: "Didisposisi",
  ditindaklanjuti: "Ditindaklanjuti",
  selesai: "Selesai",
  diarsipkan: "Diarsipkan",
  menunggu_persetujuan: "Menunggu Persetujuan",
  menunggu_review_bendahara: "Menunggu Review",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
  dikirim: "Dikirim",
  aktif: "Aktif",
  nonaktif: "Nonaktif",
  biasa: "Biasa",
  penting: "Penting",
  rahasia: "Rahasia",
  baru: "Baru",
  diproses: "Diproses",
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant={statusColorMap[status] || "default"}
      className={className}
    >
      {statusLabelMap[status] || status}
    </Badge>
  );
}
