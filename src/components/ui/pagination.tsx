"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange?: (count: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  className,
}: PaginationProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = () => {
    const pages: number[] = [];
    const delta = 2;
    const start = Math.max(1, currentPage - delta);
    const end = Math.min(totalPages, currentPage + delta);

    if (start > 1) pages.push(1);
    if (start > 2) pages.push(-1); // ellipsis
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push(-1);
    if (end < totalPages) pages.push(totalPages);

    return pages;
  };

  const btnClass =
    "inline-flex items-center justify-center h-8 w-8 rounded-[var(--radius-md)] text-sm transition-colors";

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <p className="text-xs text-[var(--color-neutral-500)]">
        Menampilkan {startItem}–{endItem} dari {totalItems} hasil
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className={cn(btnClass, "text-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-100)] disabled:opacity-30 disabled:pointer-events-none")}
          aria-label="Halaman pertama"
        >
          <ChevronsLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(btnClass, "text-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-100)] disabled:opacity-30 disabled:pointer-events-none")}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {getPageNumbers().map((page, idx) =>
          page === -1 ? (
            <span key={`ellipsis-${idx}`} className="px-1 text-xs text-[var(--color-neutral-400)]">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={cn(
                btnClass,
                "font-medium",
                page === currentPage
                  ? "bg-[var(--color-brand-primary)] text-white"
                  : "text-[var(--color-neutral-600)] hover:bg-[var(--color-neutral-100)]"
              )}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          )
        )}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={cn(btnClass, "text-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-100)] disabled:opacity-30 disabled:pointer-events-none")}
          aria-label="Halaman selanjutnya"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className={cn(btnClass, "text-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-100)] disabled:opacity-30 disabled:pointer-events-none")}
          aria-label="Halaman terakhir"
        >
          <ChevronsRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
