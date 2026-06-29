"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { getFilteredSidebar } from "@/data/navigation";
import {
  LayoutDashboard, Mail, MailPlus, FileText, FileCheck, Archive,
  Users, BarChart3, Activity, Settings, ChevronLeft, ChevronRight,
  type LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard, Mail, MailPlus, FileText, FileCheck, Archive,
  Users, BarChart3, Activity, Settings,
};

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { role } = useAuthStore();

  if (!role) return null;

  const items = getFilteredSidebar(role);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen z-40 flex flex-col bg-white border-r border-[var(--color-neutral-200)] transition-all duration-200",
        collapsed ? "w-[64px]" : "w-[240px]"
      )}
      role="navigation"
      aria-label="Sidebar navigasi"
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 border-b border-[var(--color-neutral-200)] px-4",
        collapsed && "justify-center px-0"
      )}>
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-[var(--radius-lg)] bg-[var(--color-brand-primary)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          {!collapsed && (
            <span className="text-sm font-bold text-[var(--color-neutral-900)]">TERADESK</span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {items.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]"
                  : "text-[var(--color-neutral-600)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--color-neutral-800)]",
                collapsed && "justify-center px-2"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {Icon && <Icon className="h-5 w-5 shrink-0" />}
              {!collapsed && <span>{item.label}</span>}
              {item.badge !== undefined && !collapsed && (
                <span className="ml-auto bg-[var(--color-danger)] text-white text-xs rounded-full h-5 min-w-[20px] flex items-center justify-center px-1">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-[var(--color-neutral-200)] p-2">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full h-8 rounded-[var(--radius-md)] text-[var(--color-neutral-400)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--color-neutral-600)] transition-colors"
          aria-label={collapsed ? "Perluas sidebar" : "Persempit sidebar"}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
