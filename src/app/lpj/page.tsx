"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardTitle } from "@/components/ui";
import { StatusBadge } from "@/components/ui";
import { Pagination } from "@/components/ui";
import { useState } from "react";
import { Plus, Search, Download } from "lucide-react";
import type { LPJ } from "@/types";

const MOCK_LPJ: LPJ[] = [
  { id: "1", proposal_id: "2", judul: "LPJ Seminar Kewirausahaan", ringkasan_kegiatan: "Seminar berjalan lancar dengan 180 peserta", tanggal_pelaksanaan: "2026-07-20", lokasi: "Aula Kampus", jumlah_peserta: 180, capaian: "Tercapai 90% dari target", realisasi_anggaran: [], total_rencana: 25000000, total_realisasi: 23500000, selisih_anggaran: 1500000, dokumentasi: [], dokumen_lpj: [], bukti_pengeluaran: [], status: "menunggu_review_bendahara", approval_timeline: [], submitted_by: "Sari Dewi", created_at: "2026-06-25", updated_at: "2026-06-25" },
  { id: "2", proposal_id: "3", judul: "LPJ Pelatihan Desain Grafis", ringkasan_kegiatan: "Pelatihan diikuti 28 peserta", tanggal_pelaksanaan: "2026-07-10", lokasi: "Lab Komputer", jumlah_peserta: 28, capaian: "Tercapai", realisasi_anggaran: [], total_rencana: 5000000, total_realisasi: 4850000, selisih_anggaran: 150000, dokumentasi: [], dokumen_lpj: [], bukti_pengeluaran: [], status: "selesai", approval_timeline: [], submitted_by: "Rudi Hermawan", created_at: "2026-06-20", updated_at: "2026-06-22" },
  { id: "3", proposal_id: "5", judul: "LPJ Workshop Public Speaking", ringkasan_kegiatan: "Workshop dilaksanakan dengan baik", tanggal_pelaksanaan: "2026-07-05", lokasi: "Ruang Serbaguna", jumlah_peserta: 45, capaian: "Tercapai", realisasi_anggaran: [], total_rencana: 8000000, total_realisasi: 7800000, selisih_anggaran: 200000, dokumentasi: [], dokumen_lpj: [], bukti_pengeluaran: [], status: "draft", approval_timeline: [], submitted_by: "Budi Santoso", created_at: "2026-06-18", updated_at: "2026-06-18" },
];

export default function LPJPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = MOCK_LPJ.filter((l) => l.judul.toLowerCase().includes(search.toLowerCase()));

  return (
    <AppLayout>
      <PageHeader
        title="LPJ"
        description="Laporan Pertanggungjawaban kegiatan organisasi."
        breadcrumb={[{ label: "Dashboard", href: "/dashboard" }, { label: "LPJ" }]}
        actions={
          <a
            href="/lpj/create"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Plus className="h-4 w-4" />
            LPJ Baru
          </a>
        }
      />

      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
            <input
              type="text"
              placeholder="Cari LPJ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white pl-9 pr-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-600)] focus:outline-none focus:border-[var(--color-brand-primary)]">
              <option value="">Semua Status</option>
              <option value="draft">Draft</option>
              <option value="menunggu_review_bendahara">Menunggu Review</option>
              <option value="menunggu_persetujuan">Menunggu Persetujuan</option>
              <option value="selesai">Selesai</option>
              <option value="ditolak">Ditolak</option>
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
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Judul LPJ</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Tanggal</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Rencana</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Realisasi</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Pengaju</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-[var(--color-neutral-500)]">Tidak ada LPJ ditemukan</td>
                </tr>
              ) : (
                filtered.map((l) => (
                  <tr key={l.id} className="border-b border-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-50)] last:border-0">
                    <td className="px-4 py-3 text-sm font-medium text-[var(--color-neutral-800)]">{l.judul}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{l.tanggal_pelaksanaan}</td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-[var(--color-neutral-700)]">
                      Rp {l.total_rencana.toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-[var(--color-neutral-700)]">
                      Rp {l.total_realisasi.toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{l.submitted_by}</td>
                    <td className="px-4 py-3 text-center"><StatusBadge status={l.status} /></td>
                    <td className="px-4 py-3 text-center">
                      <a href={`/lpj/${l.id}`} className="text-xs font-medium text-[var(--color-brand-primary)] hover:underline">Detail</a>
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
