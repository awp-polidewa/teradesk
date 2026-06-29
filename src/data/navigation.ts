import { UserRole, SidebarItem } from "@/types";

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "LayoutDashboard",
    href: "/dashboard",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"],
  },
  {
    id: "surat-masuk",
    label: "Surat Masuk",
    icon: "Mail",
    href: "/surat-masuk",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"],
  },
  {
    id: "surat-keluar",
    label: "Surat Keluar",
    icon: "MailPlus",
    href: "/surat-keluar",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"],
  },
  {
    id: "proposal",
    label: "Proposal",
    icon: "FileText",
    href: "/proposal",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"],
  },
  {
    id: "lpj",
    label: "LPJ",
    icon: "FileCheck",
    href: "/lpj",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"],
  },
  {
    id: "arsip",
    label: "Arsip",
    icon: "Archive",
    href: "/arsip",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"],
  },
  {
    id: "users",
    label: "Pengguna",
    icon: "Users",
    href: "/users",
    roles: ["superadmin"],
  },
  {
    id: "reports",
    label: "Laporan",
    icon: "BarChart3",
    href: "/reports",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara"],
  },
  {
    id: "activity-log",
    label: "Aktivitas",
    icon: "Activity",
    href: "/activity-log",
    roles: ["superadmin", "ketua", "sekretaris"],
  },
  {
    id: "settings",
    label: "Pengaturan",
    icon: "Settings",
    href: "/settings",
    roles: ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"],
  },
];

export function getFilteredSidebar(role: UserRole): SidebarItem[] {
  return SIDEBAR_ITEMS.filter((item) => item.roles.includes(role));
}
