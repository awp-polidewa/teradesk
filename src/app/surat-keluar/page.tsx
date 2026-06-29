"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardTitle } from "@/components/ui";
import { StatusBadge } from "@/components/ui";
import { Pagination } from "@/components/ui";
import { useState } from "react";
import { Plus, Search, Download } from "lucide-react";
import type { SuratKeluar } from "@/types";

const MOCK_SURAT_KELUAR: SuratKeluar[] = [
  { id: "1", nomor_surat: "BEM/SPK/VI/2026/001", tanggal: "2026-06-25", tujuan: "Universitas Indonesia", perihal: "Permohonan Sponsor Acara Dies Natalis", isi_ringkas: "Permohonan dana sponsor untuk acara Dies Natalis ke-20", lampiran: [], status: "menunggu_persetujuan", approval_timeline: [], created_by: "Dina Amalia", created_at: "2026-06-25", updated_at: "2026-06-25" },
  { id: "2", nomor_surat: "BEM/SPK/VI/2026/002", tanggal: "2026-06-23", tujuan: "Kemendikbudristek", perihal: "Permohonan Narasumber Webinar", isi_ringkas: "Undangan sebagai narasumber webinar kewirausahaan", lampiran: [], status: "disetujui", approval_timeline: [], created_by: "Dina Amalia", created_at: "2026-06-23", updated_at: "2026-06-24" },
  { id: "3", nomor_surat: "BEM/SPK/VI/2026/003", tanggal: "2026-06-20", tujuan: "PT. ABC Corporation", perihal: "Konfirmasi Kerjasama", isi_ringkas: "Konfirmasi kerjasama program magang", lampiran: [], status: "draft", approval_timeline: [], created_by: "Dina Amalia", created_at: "2026-06-20", updated_at: "2026-06-20" },
  { id: "4", nomor_surat: "BEM/SPK/VI/2026/004", tanggal: "2026-06-18", tujuan: "Dinas Sosial", perihal: "Pengajuan Proposal Bantuan", isi_ringkas: "Pengajuan proposal bantuan sosial untuk kegiatan bakti sosial", lampiran: [], status: "ditolak", approval_timeline: [], created_by: "Dina Amalia", created_at: "2026-06-18", updated_at: "2026-06-19" },
  { id: "5", nomor_surat: "BEM/SPK/VI/2026/005", tanggal: "2026-06-15", tujuan: "Rektor Universitas", perihal: "Laporan Kegiatan Semester", isi_ringkas: "Laporan kegiatan organisasi periode Januari - Juni 2026", lampiran: [], status: "dikirim", approval_timeline: [], created_by: "Dina Amalia", created_at: "2026-06-15", updated_at: "2026-06-22" },
];

export default function SuratKeluarPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = MOCK_SURAT_KELUAR.filter(
    (s) =>
      (s.nomor_surat || "").toLowerCase().includes(search.toLowerCase()) ||
      s.tujuan.toLowerCase().includes(search.toLowerCase()) ||
      s.perihal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Surat Keluar"
        description="Draf dan kelola surat keluar organisasi."
        breadcrumb={[{ label: "Dashboard", href: "/dashboard" }, { label: "Surat Keluar" }]}
        actions={
          <a
            href="/surat-keluar/create"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Surat Keluar Baru
          </a>
        }
      />

      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
            <input
              type="text"
              placeholder="Cari nomor surat, tujuan, atau perihal..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white pl-9 pr-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-600)] focus:outline-none focus:border-[var(--color-brand-primary)]">
              <option value="">Semua Status</option>
              <option value="draft">Draft</option>
              <option value="menunggu_persetujuan">Menunggu Persetujuan</option>
              <option value="disetujui">Disetujui</option>
              <option value="ditolak">Ditolak</option>
              <option value="dikirim">Dikirim</option>
            </select>
            <button className="h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-50)] transition-colors flex items-center gap-2 text-sm">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      </Card>

      <Card padding="sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-neutral-200)]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Nomor Surat</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Tanggal</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Tujuan</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Perihal</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-[var(--color-neutral-500)]">
                    Tidak ada surat keluar ditemukan
                  </td>
                </tr>
              ) : (
                filtered.map((surat) => (
                  <tr key={surat.id} className="border-b border-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-50)] transition-colors last:border-0">
                    <td className="px-4 py-3 text-sm font-medium text-[var(--color-brand-primary)]">{surat.nomor_surat}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{surat.tanggal}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-700)]">{surat.tujuan}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)] max-w-[200px] truncate">{surat.perihal}</td>
                    <td className="px-4 py-3 text-center"><StatusBadge status={surat.status} /></td>
                    <td className="px-4 py-3 text-center">
                      <a href={`/surat-keluar/${surat.id}`} className="text-xs font-medium text-[var(--color-brand-primary)] hover:underline">Detail</a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[var(--color-neutral-100)]">
          <Pagination currentPage={page} totalPages={1} totalItems={filtered.length} itemsPerPage={10} onPageChange={setPage} />
        </div>
      </Card>
    </AppLayout>
  );
}
