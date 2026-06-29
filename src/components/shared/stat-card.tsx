"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: { direction: "up" | "down"; value: string };
  icon?: React.ReactNode;
  color?: "primary" | "success" | "warning" | "danger" | "info";
  onClick?: () => void;
}

export function StatCard({ label, value, trend, icon, color = "primary", onClick }: StatCardProps) {
  const colorMap = {
    primary: "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]",
    success: "bg-[var(--color-success-light)] text-[var(--color-success-dark)]",
    warning: "bg-[var(--color-warning-light)] text-[var(--color-warning-dark)]",
    danger: "bg-[var(--color-danger-light)] text-[var(--color-danger-dark)]",
    info: "bg-[var(--color-info-light)] text-[var(--color-info-dark)]",
  };

  return (
    <div
      className={cn(
        "bg-white rounded-[var(--radius-xl)] border border-[var(--color-neutral-100)] p-5 shadow-[var(--shadow-xs)] transition-all duration-200",
        onClick && "cursor-pointer hover:shadow-[var(--shadow-md)] hover:border-[var(--color-neutral-200)]"
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-[var(--color-neutral-900)]">{value}</p>
          {trend && (
            <p className={cn(
              "text-xs font-medium",
              trend.direction === "up" ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
            )}>
              {trend.direction === "up" ? "↑" : "↓"} {trend.value}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn("rounded-[var(--radius-lg)] p-2.5", colorMap[color])}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
