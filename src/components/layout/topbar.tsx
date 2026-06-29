"use client";

import React from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { Avatar } from "@/components/ui";
import { Bell, Search, Menu } from "lucide-react";

interface TopBarProps {
  onMenuToggle: () => void;
}

export function TopBar({ onMenuToggle }: TopBarProps) {
  const { user } = useAuthStore();

  return (
    <header
      className="fixed top-0 right-0 h-16 bg-white border-b border-[var(--color-neutral-200)] z-30 flex items-center justify-between px-4 lg:px-6"
      style={{ left: "var(--sidebar-width, 240px)" }}
      role="banner"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuToggle}
          className="lg:hidden h-8 w-8 rounded-[var(--radius-md)] flex items-center justify-center text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-100)]"
          aria-label="Buka menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
          <input
            type="search"
            placeholder="Cari..."
            className="h-9 w-64 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] pl-9 pr-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
            aria-label="Pencarian global"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <Link
          href="/notifications"
          className="relative h-8 w-8 rounded-[var(--radius-md)] flex items-center justify-center text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-100)] transition-colors"
          aria-label="Notifikasi"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-[var(--radius-full)] bg-[var(--color-danger)] text-white text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </Link>

        {/* User */}
        {user && (
          <Link
            href="/settings/profile"
            className="flex items-center gap-2 rounded-[var(--radius-md)] p-1.5 hover:bg-[var(--color-neutral-100)] transition-colors"
          >
            <Avatar name={user.name} imageUrl={user.avatar_url} size="sm" />
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-[var(--color-neutral-700)] leading-tight">{user.name}</p>
              <p className="text-xs text-[var(--color-neutral-500)] capitalize">{user.role}</p>
            </div>
          </Link>
        )}
      </div>
    </header>
  );
}
