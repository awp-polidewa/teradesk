"use client";

import { StatCard } from "@/components/shared/stat-card";
import { Card, CardTitle, CardBody } from "@/components/ui";
import { StatusBadge } from "@/components/ui";
import { Badge } from "@/components/ui";
import { PageHeader } from "@/components/shared/page-header";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuthStore } from "@/stores/auth-store";
import {
  Users, FileText, Mail, Archive, Activity, UserCheck,
  AlertTriangle, CheckCircle, Clock, Plus, Eye,
} from "lucide-react";

// Mock data till API is ready
const MOCK_PENDING_ITEMS = [
  { id: "1", type: "Proposal", title: "Bakti Sosial 2026", submitter: "Budi Santoso", date: "2026-06-28", status: "menunggu_review_bendahara" },
  { id: "2", type: "LPJ", title: "LPJ Seminar Kewirausahaan", submitter: "Sari Dewi", date: "2026-06-27", status: "menunggu_review_bendahara" },
  { id: "3", type: "SuratKeluar", title: "Permohonan Kerjasama", submitter: "Dina Amalia", date: "2026-06-25", status: "menunggu_persetujuan" },
  { id: "4", type: "Proposal", title: "Pelatihan Desain Grafis", submitter: "Rudi Hermawan", date: "2026-06-24", status: "menunggu_persetujuan" },
];

const MOCK_RECENT_ACTIVITIES = [
  { actor: "Andi Pratama", action: "Menyetujui proposal", target: "Bakti Sosial 2026", time: "2 jam lalu" },
  { actor: "Budi Santoso", action: "Mengajukan LPJ", target: "Seminar Kewirausahaan", time: "3 jam lalu" },
  { actor: "Dina Amalia", action: "Membuat surat keluar", target: "Permohonan Kerjasama", time: "5 jam lalu" },
  { actor: "Sari Dewi", action: "Mengupload arsip", target: "Notulensi Rapat", time: "1 hari lalu" },
  { actor: "Rudi Hermawan", action: "Mengajukan proposal", target: "Pelatihan Desain Grafis", time: "1 hari lalu" },
];

export default function DashboardPage() {
  const { user, role } = useAuthStore();

  return (
    <AppLayout>
      <PageHeader
        title="Dashboard"
        description="Selamat datang, lihat ringkasan aktivitas organisasi Anda."
        actions={
          <div className="flex items-center gap-2">
            <button className="h-9 px-4 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] text-sm text-[var(--color-neutral-700)] hover:bg-[var(--color-neutral-50)] transition-colors flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Lihat Semua
            </button>
          </div>
        }
      />

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Pengguna Aktif"
          value="24"
          icon={<Users className="h-5 w-5" />}
          color="primary"
          trend={{ direction: "up", value: "+12% bulan ini" }}
        />
        <StatCard
          label="Dokumen Tertunda"
          value="7"
          icon={<Clock className="h-5 w-5" />}
          color="warning"
          trend={{ direction: "up", value: "perlu tindakan" }}
        />
        <StatCard
          label="Proposal Disetujui"
          value="15"
          icon={<CheckCircle className="h-5 w-5" />}
          color="success"
          trend={{ direction: "up", value: "+3 minggu ini" }}
        />
        <StatCard
          label="Total Arsip"
          value="42"
          icon={<Archive className="h-5 w-5" />}
          color="info"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardTitle className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-4 w-4 text-[var(--color-warning)]" />
              Menunggu Tindakan
            </CardTitle>
            <div className="space-y-3">
              {MOCK_PENDING_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-[var(--radius-lg)] hover:bg-[var(--color-neutral-50)] transition-colors border border-[var(--color-neutral-100)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[var(--color-neutral-800)]">{item.title}</span>
                        <StatusBadge status={item.status} />
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-[var(--color-neutral-500)]">Oleh: {item.submitter}</span>
                        <span className="text-xs text-[var(--color-neutral-400)]">{item.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button className="h-7 px-3 rounded-[var(--radius-sm)] bg-[var(--color-brand-primary)] text-white text-xs font-medium hover:bg-[var(--color-brand-secondary)] transition-colors">
                      Tinjau
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <div>
          <Card>
            <CardTitle className="flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4 text-[var(--color-brand-primary)]" />
              Aktivitas Terbaru
            </CardTitle>
            <div className="space-y-3">
              {MOCK_RECENT_ACTIVITIES.map((act, idx) => (
                <div key={idx} className="flex items-start gap-3 pb-3 border-b border-[var(--color-neutral-100)] last:border-0 last:pb-0">
                  <div className="h-8 w-8 rounded-[var(--radius-full)] bg-[var(--color-brand-accent)] flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-[var(--color-brand-primary)]">
                      {act.actor.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--color-neutral-700)]">
                      <span className="font-medium">{act.actor}</span> {act.action}
                    </p>
                    <p className="text-xs text-[var(--color-neutral-500)] truncate">{act.target}</p>
                    <p className="text-xs text-[var(--color-neutral-400)] mt-0.5">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <Card>
          <CardTitle className="mb-4">Aksi Cepat</CardTitle>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Surat Masuk Baru", icon: Mail, href: "/surat-masuk/create", color: "text-[var(--color-brand-primary)]" },
              { label: "Buat Proposal", icon: FileText, href: "/proposal/create", color: "text-[var(--color-success)]" },
              { label: "Upload Arsip", icon: Archive, href: "/arsip/upload", color: "text-[var(--color-info)]" },
              { label: "Tambah Pengguna", icon: Users, href: "/users/create", color: "text-[var(--color-warning)]" },
            ].map((action, idx) => (
              <a
                key={idx}
                href={action.href}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-[var(--radius-lg)] border border-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-50)] hover:border-[var(--color-neutral-200)] transition-all"
              >
                <action.icon className={`h-6 w-6 ${action.color}`} />
                <span className="text-xs font-medium text-[var(--color-neutral-600)] text-center">{action.label}</span>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
