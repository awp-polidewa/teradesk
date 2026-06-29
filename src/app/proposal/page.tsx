"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardTitle } from "@/components/ui";
import { StatusBadge } from "@/components/ui";
import { Pagination } from "@/components/ui";
import { useState } from "react";
import { Plus, Search, Download } from "lucide-react";
import type { Proposal } from "@/types";

const MOCK_PROPOSAL: Proposal[] = [
  { id: "1", judul: "Bakti Sosial 2026", divisi: "Sosial Masyarakat", tanggal_kegiatan: "2026-08-15", lokasi: "Desa Sukamaju", deskripsi: "Kegiatan bakti sosial di desa binaan", target_peserta: 100, anggaran: [], total_anggaran: 15000000, lampiran: [], status: "menunggu_review_bendahara", approval_timeline: [], submitted_by: "Budi Santoso", created_at: "2026-06-20", updated_at: "2026-06-22" },
  { id: "2", judul: "Seminar Kewirausahaan", divisi: "Akademik", tanggal_kegiatan: "2026-07-20", lokasi: "Aula Kampus", deskripsi: "Seminar tentang kewirausahaan untuk mahasiswa", target_peserta: 200, anggaran: [], total_anggaran: 25000000, lampiran: [], status: "disetujui", approval_timeline: [], submitted_by: "Sari Dewi", created_at: "2026-06-15", updated_at: "2026-06-19" },
  { id: "3", judul: "Pelatihan Desain Grafis", divisi: "Media & Informasi", tanggal_kegiatan: "2026-07-10", lokasi: "Lab Komputer", deskripsi: "Pelatihan desain grafis untuk anggota", target_peserta: 30, anggaran: [], total_anggaran: 5000000, lampiran: [], status: "menunggu_persetujuan_ketua", approval_timeline: [], submitted_by: "Rudi Hermawan", created_at: "2026-06-10", updated_at: "2026-06-14" },
  { id: "4", judul: "Turnamen Futsal", divisi: "Olahraga", tanggal_kegiatan: "2026-08-01", lokasi: "GOR Kampus", deskripsi: "Turnamen futsal antar fakultas", target_peserta: 150, anggaran: [], total_anggaran: 20000000, lampiran: [], status: "ditolak", approval_timeline: [], submitted_by: "Adi Pratama", created_at: "2026-06-05", updated_at: "2026-06-08" },
  { id: "5", judul: "Workshop Public Speaking", divisi: "SDM", tanggal_kegiatan: "2026-07-05", lokasi: "Ruang Serbaguna", deskripsi: "Workshop public speaking untuk pengurus baru", target_peserta: 50, anggaran: [], total_anggaran: 8000000, lampiran: [], status: "draft", approval_timeline: [], submitted_by: "Budi Santoso", created_at: "2026-06-01", updated_at: "2026-06-01" },
];

export default function ProposalPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = MOCK_PROPOSAL.filter(
    (p) =>
      p.judul.toLowerCase().includes(search.toLowerCase()) ||
      p.divisi.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Proposal"
        description="Kelola pengajuan proposal kegiatan organisasi."
        breadcrumb={[{ label: "Dashboard", href: "/dashboard" }, { label: "Proposal" }]}
        actions={
          <a
            href="/proposal/create"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Proposal Baru
          </a>
        }
      />

      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
            <input
              type="text"
              placeholder="Cari judul atau divisi..."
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
              <option value="disetujui">Disetujui</option>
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
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Judul</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Divisi</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Tanggal Kegiatan</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Anggaran</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Pengaju</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-[var(--color-neutral-500)]">Tidak ada proposal ditemukan</td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="border-b border-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-50)] transition-colors last:border-0">
                    <td className="px-4 py-3 text-sm font-medium text-[var(--color-neutral-800)]">{p.judul}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{p.divisi}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{p.tanggal_kegiatan}</td>
                    <td className="px-4 py-3 text-sm text-right font-medium text-[var(--color-neutral-700)]">
                      Rp {p.total_anggaran.toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{p.submitted_by}</td>
                    <td className="px-4 py-3 text-center"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3 text-center">
                      <a href={`/proposal/${p.id}`} className="text-xs font-medium text-[var(--color-brand-primary)] hover:underline">Detail</a>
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
