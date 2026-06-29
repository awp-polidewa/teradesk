"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardTitle } from "@/components/ui";
import { Badge, StatusBadge } from "@/components/ui";
import { Pagination } from "@/components/ui";
import { useState } from "react";
import { Plus, Search, Download, Filter, MoreHorizontal } from "lucide-react";
import type { SuratMasuk } from "@/types";

// Mock data
const MOCK_SURAT_MASUK: SuratMasuk[] = [
  { id: "1", nomor_agenda: 1, nomor_surat: "UNIV/SPK/VI/2026", tanggal_surat: "2026-06-20", tanggal_terima: "2026-06-22", asal_surat: "Universitas Indonesia", tujuan_surat: "BEM", perihal: "Permohonan Sponsor Acara Dies Natalis", klasifikasi: "biasa", status: "ditindaklanjuti", lampiran: [{ id: "f1", name: "sponsor.pdf", url: "#", size: 204800, type: "application/pdf", uploaded_at: "2026-06-22" }], created_by: "Dina Amalia", created_at: "2026-06-22", updated_at: "2026-06-23" },
  { id: "2", nomor_agenda: 2, nomor_surat: "KEMENDIK/UND/VI/2026", tanggal_surat: "2026-06-18", tanggal_terima: "2026-06-19", asal_surat: "Kemendikbudristek", tujuan_surat: "BEM", perihal: "Undangan Webinar Kepemimpinan Mahasiswa", klasifikasi: "penting", status: "didisposisi", lampiran: [], created_by: "Dina Amalia", created_at: "2026-06-19", updated_at: "2026-06-20" },
  { id: "3", nomor_agenda: 3, nomor_surat: "PT.ABC/KRS/VI/2026", tanggal_surat: "2026-06-15", tanggal_terima: "2026-06-16", asal_surat: "PT. ABC Corporation", tujuan_surat: "BEM", perihal: "Konfirmasi Kerjasama Program Magang", klasifikasi: "biasa", status: "diterima", lampiran: [{ id: "f2", name: "MOU.pdf", url: "#", size: 512000, type: "application/pdf", uploaded_at: "2026-06-16" }], created_by: "Dina Amalia", created_at: "2026-06-16", updated_at: "2026-06-16" },
  { id: "4", nomor_agenda: 4, nomor_surat: "POLRI/SURAT/VI/2026", tanggal_surat: "2026-06-10", tanggal_terima: "2026-06-12", asal_surat: "Kepolisian Republik Indonesia", tujuan_surat: "BEM", perihal: "Permohonan Izin Kegiatan Jalan Sehat", klasifikasi: "rahasia", status: "selesai", lampiran: [], created_by: "Dina Amalia", created_at: "2026-06-12", updated_at: "2026-06-18" },
  { id: "5", nomor_agenda: 5, nomor_surat: "DINAS/SOS/VI/2026", tanggal_surat: "2026-06-08", tanggal_terima: "2026-06-09", asal_surat: "Dinas Sosial Kota", tujuan_surat: "BEM", perihal: "Ajuan Proposal Bantuan Sosial", klasifikasi: "penting", status: "selesai", lampiran: [], created_by: "Dina Amalia", created_at: "2026-06-09", updated_at: "2026-06-14" },
];

export default function SuratMasukPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = MOCK_SURAT_MASUK.filter(
    (s) =>
      s.nomor_surat.toLowerCase().includes(search.toLowerCase()) ||
      s.asal_surat.toLowerCase().includes(search.toLowerCase()) ||
      s.perihal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Surat Masuk"
        description="Kelola semua surat yang diterima oleh organisasi."
        breadcrumb={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Surat Masuk" },
        ]}
        actions={
          <a
            href="/surat-masuk/create"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Surat Masuk Baru
          </a>
        }
      />

      {/* Filters */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
            <input
              type="text"
              placeholder="Cari nomor surat, asal, atau perihal..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white pl-9 pr-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-600)] focus:outline-none focus:border-[var(--color-brand-primary)]">
              <option value="">Semua Status</option>
              <option value="diterima">Diterima</option>
              <option value="didisposisi">Didisposisi</option>
              <option value="ditindaklanjuti">Ditindaklanjuti</option>
              <option value="selesai">Selesai</option>
            </select>
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-600)] focus:outline-none focus:border-[var(--color-brand-primary)]">
              <option value="">Semua Klasifikasi</option>
              <option value="biasa">Biasa</option>
              <option value="penting">Penting</option>
              <option value="rahasia">Rahasia</option>
            </select>
            <button className="h-9 px-3 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-50)] transition-colors flex items-center gap-2 text-sm">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card padding="sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--color-neutral-200)]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">No. Agenda</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Nomor Surat</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Tanggal Terima</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Asal Surat</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Perihal</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Klasifikasi</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-[var(--color-neutral-500)] uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 text-[var(--color-neutral-300)]" />
                      <p className="text-sm text-[var(--color-neutral-500)]">Tidak ada surat masuk ditemukan</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((surat) => (
                  <tr
                    key={surat.id}
                    className="border-b border-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-50)] transition-colors last:border-0"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-[var(--color-neutral-700)]">{surat.nomor_agenda}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-brand-primary)] font-medium">{surat.nomor_surat}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)]">{surat.tanggal_terima}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-700)]">{surat.asal_surat}</td>
                    <td className="px-4 py-3 text-sm text-[var(--color-neutral-600)] max-w-[200px] truncate">{surat.perihal}</td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge status={surat.klasifikasi} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge status={surat.status} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <a
                        href={`/surat-masuk/${surat.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-brand-primary)] hover:underline"
                      >
                        Detail
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-[var(--color-neutral-100)]">
          <Pagination
            currentPage={page}
            totalPages={1}
            totalItems={filtered.length}
            itemsPerPage={perPage}
            onPageChange={setPage}
          />
        </div>
      </Card>
    </AppLayout>
  );
}
