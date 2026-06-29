"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardTitle } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Pagination } from "@/components/ui";
import { useState } from "react";
import { Plus, Search, Upload, FileText, Image, Download } from "lucide-react";
import type { ArsipItem } from "@/types";

const MOCK_ARSIP: ArsipItem[] = [
  { id: "1", nama_dokumen: "Notulensi Rapat BEM 15 Juni", kategori: "notulensi", deskripsi: "Notulensi rapat pleno BEM", file: { id: "f1", name: "notulensi-rapat.pdf", url: "#", size: 512000, type: "application/pdf", uploaded_at: "2026-06-15" }, tags: ["rapat", "bem"], uploaded_by: "Dina Amalia", uploaded_at: "2026-06-15", ukuran: 512000 },
  { id: "2", nama_dokumen: "Laporan Keuangan Juni 2026", kategori: "laporan", deskripsi: "Laporan keuangan bulanan", file: { id: "f2", name: "lap-keuangan.xlsx", url: "#", size: 1024000, type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", uploaded_at: "2026-06-14" }, tags: ["keuangan", "laporan"], uploaded_by: "Dina Amalia", uploaded_at: "2026-06-14", ukuran: 1024000 },
  { id: "3", nama_dokumen: "AD/ART Organisasi", kategori: "dokumen_organisasi", deskripsi: "Anggaran Dasar dan Anggaran Rumah Tangga", file: { id: "f3", name: "ad-art-2026.pdf", url: "#", size: 2048000, type: "application/pdf", uploaded_at: "2026-06-10" }, tags: ["organisasi", "dasar"], uploaded_by: "Andi Pratama", uploaded_at: "2026-06-10", ukuran: 2048000 },
  { id: "4", nama_dokumen: "Foto Dies Natalis", kategori: "foto", file: { id: "f4", name: "dies-natalis.jpg", url: "#", size: 5120000, type: "image/jpeg", uploaded_at: "2026-06-08" }, tags: ["dokumentasi", "foto"], uploaded_by: "Dina Amalia", uploaded_at: "2026-06-08", ukuran: 5120000 },
  { id: "5", nama_dokumen: "Sertifikat Seminar", kategori: "sertifikat", deskripsi: "Sertifikat peserta seminar kewirausahaan", file: { id: "f5", name: "sertifikat-seminar.pdf", url: "#", size: 256000, type: "application/pdf", uploaded_at: "2026-06-05" }, tags: ["sertifikat", "seminar"], uploaded_by: "Andi Pratama", uploaded_at: "2026-06-05", ukuran: 256000 },
];

export default function ArsipPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = MOCK_ARSIP.filter(
    (a) =>
      a.nama_dokumen.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some((t) => t.includes(search.toLowerCase()))
  );

  return (
    <AppLayout>
      <PageHeader
        title="Arsip Digital"
        description="Pusat dokumen dan arsip organisasi."
        breadcrumb={[{ label: "Dashboard", href: "/dashboard" }, { label: "Arsip" }]}
        actions={
          <a
            href="/arsip/upload"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-brand-primary)] text-white text-sm font-medium hover:bg-[var(--color-brand-secondary)] transition-colors"
          >
            <Upload className="h-4 w-4" />
            Upload Arsip
          </a>
        }
      />

      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-neutral-400)]" />
            <input
              type="text"
              placeholder="Cari dokumen atau tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white pl-9 pr-3 text-sm text-[var(--color-neutral-700)] placeholder:text-[var(--color-neutral-400)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-accent)] transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <select className="h-9 rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] bg-white px-3 text-sm text-[var(--color-neutral-600)] focus:outline-none focus:border-[var(--color-brand-primary)]">
              <option value="">Semua Kategori</option>
              <option value="dokumen_organisasi">Dokumen Organisasi</option>
              <option value="laporan">Laporan</option>
              <option value="notulensi">Notulensi</option>
              <option value="foto">Foto</option>
              <option value="sertifikat">Sertifikat</option>
              <option value="lain_lain">Lain-lain</option>
            </select>
            <div className="flex rounded-[var(--radius-md)] border border-[var(--color-neutral-200)] overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`h-9 px-3 text-sm transition-colors ${viewMode === "grid" ? "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]" : "bg-white text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-50)]"}`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`h-9 px-3 text-sm transition-colors ${viewMode === "list" ? "bg-[var(--color-brand-accent)] text-[var(--color-brand-primary)]" : "bg-white text-[var(--color-neutral-500)] hover:bg-[var(--color-neutral-50)]"}`}
              >
                List
              </button>
            </div>
          </div>
        </div>
      </Card>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <Card key={item.id} className="hover:shadow-[var(--shadow-md)] transition-shadow cursor-pointer" padding="md">
              <div className="flex flex-col gap-3">
                <div className="h-32 rounded-[var(--radius-lg)] bg-[var(--color-neutral-100)] flex items-center justify-center">
                  {item.file.type.startsWith("image/") ? (
                    <Image className="h-10 w-10 text-[var(--color-neutral-400)]" />
                  ) : (
                    <FileText className="h-10 w-10 text-[var(--color-brand-primary)]" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-neutral-800)]">{item.nama_dokumen}</h3>
                  {item.deskripsi && (
                    <p className="text-xs text-[var(--color-neutral-500)] mt-1 line-clamp-2">{item.deskripsi}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="default">{item.kategori.replace("_", " ")}</Badge>
                    <span className="text-xs text-[var(--color-neutral-400)]">
                      {(item.ukuran / 1024).toFixed(0)} KB
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-[var(--color-neutral-500)]">{item.uploaded_at}</span>
                    <button className="text-xs font-medium text-[var(--color-brand-primary)] hover:underline flex items-center gap-1">
                      <Download className="h-3 w-3" />
                      Unduh
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="sm">
          <div className="space-y-1">
            {filtered.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-[var(--radius-lg)] hover:bg-[var(--color-neutral-50)] transition-colors">
                <div className="flex items-center gap-3">
                  {item.file.type.startsWith("image/") ? (
                    <Image className="h-8 w-8 text-[var(--color-neutral-400)]" />
                  ) : (
                    <FileText className="h-8 w-8 text-[var(--color-brand-primary)]" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[var(--color-neutral-800)]">{item.nama_dokumen}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge variant="default">{item.kategori.replace("_", " ")}</Badge>
                      <span className="text-xs text-[var(--color-neutral-400)]">{(item.ukuran / 1024).toFixed(0)} KB</span>
                      <span className="text-xs text-[var(--color-neutral-400)]">{item.uploaded_at}</span>
                    </div>
                  </div>
                </div>
                <button className="h-8 px-3 rounded-[var(--radius-sm)] border border-[var(--color-neutral-200)] text-xs text-[var(--color-neutral-600)] hover:bg-[var(--color-neutral-50)] flex items-center gap-1">
                  <Download className="h-3 w-3" />
                  Unduh
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-4">
        <Pagination currentPage={page} totalPages={1} totalItems={filtered.length} itemsPerPage={20} onPageChange={setPage} />
      </div>
    </AppLayout>
  );
}
