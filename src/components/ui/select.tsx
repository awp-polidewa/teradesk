"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  error?: string;
  required?: boolean;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

export function Select({
  label,
  error,
  required,
  options,
  value,
  onChange,
  placeholder = "Pilih...",
  className,
  id,
}: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-xs font-medium text-[var(--color-neutral-600)]"
        >
          {label}
          {required && <span className="ml-0.5 text-[var(--color-danger)]">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={cn(
            "h-9 w-full appearance-none rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 pr-8 text-sm text-[var(--color-neutral-700)] transition-colors",
            "hover:border-[var(--color-neutral-300)]",
            "focus:border-[var(--color-brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-accent)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--color-neutral-50)]",
            !value && "text-[var(--color-neutral-400)]",
            error && "border-[var(--color-danger)]",
            className
          )}
          aria-invalid={error ? true : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-neutral-400)]" />
      </div>
      {error && (
        <p className="text-xs text-[var(--color-danger)]" role="alert">{error}</p>
      )}
    </div>
  );
}
