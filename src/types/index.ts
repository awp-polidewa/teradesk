// ===== Shared Types for TERADESK =====

export type UserRole = "superadmin" | "ketua" | "sekretaris" | "bendahara" | "pengurus" | "anggota";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive";
  nim?: string;
  phone?: string;
  division?: string;
  avatar_url?: string;
  join_date: string;
  last_login?: string;
  created_at: string;
}

export type SuratMasukStatus = "diterima" | "didisposisi" | "ditindaklanjuti" | "selesai" | "diarsipkan";
export type SuratMasukKlasifikasi = "biasa" | "penting" | "rahasia";

export interface SuratMasuk {
  id: string;
  nomor_agenda: number;
  nomor_surat: string;
  tanggal_surat: string;
  tanggal_terima: string;
  asal_surat: string;
  tujuan_surat: string;
  perihal: string;
  klasifikasi: SuratMasukKlasifikasi;
  keterangan?: string;
  status: SuratMasukStatus;
  disposisi_to?: string[];
  disposisi_note?: string;
  lampiran: FileAttachment[];
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type SuratKeluarStatus = "draft" | "menunggu_persetujuan" | "disetujui" | "ditolak" | "dikirim";

export interface SuratKeluar {
  id: string;
  nomor_surat?: string;
  tanggal: string;
  tujuan: string;
  perihal: string;
  isi_ringkas: string;
  lampiran: FileAttachment[];
  status: SuratKeluarStatus;
  rejection_reason?: string;
  approval_timeline: ApprovalStep[];
  created_by: string;
  created_at: string;
  updated_at: string;
}

export type ProposalStatus = "draft" | "menunggu_review_bendahara" | "menunggu_persetujuan_ketua" | "disetujui" | "ditolak";

export interface Proposal {
  id: string;
  judul: string;
  divisi: string;
  tanggal_kegiatan: string;
  lokasi: string;
  deskripsi: string;
  target_peserta: number;
  anggaran: AnggaranItem[];
  total_anggaran: number;
  lampiran: FileAttachment[];
  status: ProposalStatus;
  rejection_reason?: string;
  approval_timeline: ApprovalStep[];
  submitted_by: string;
  linked_lpj_id?: string;
  created_at: string;
  updated_at: string;
}

export interface AnggaranItem {
  id: string;
  nama: string;
  jumlah: number;
  satuan: string;
  harga_satuan: number;
  total: number;
}

export type LPJStatus = "draft" | "menunggu_review_bendahara" | "menunggu_persetujuan_ketua" | "selesai" | "ditolak";

export interface LPJ {
  id: string;
  proposal_id?: string;
  judul: string;
  ringkasan_kegiatan: string;
  tanggal_pelaksanaan: string;
  lokasi: string;
  jumlah_peserta: number;
  capaian: string;
  hambatan?: string;
  realisasi_anggaran: RealisasiAnggaranItem[];
  total_rencana: number;
  total_realisasi: number;
  selisih_anggaran: number;
  dokumentasi: FileAttachment[];
  dokumen_lpj: FileAttachment[];
  bukti_pengeluaran: FileAttachment[];
  status: LPJStatus;
  rejection_reason?: string;
  approval_timeline: ApprovalStep[];
  submitted_by: string;
  created_at: string;
  updated_at: string;
}

export interface RealisasiAnggaranItem {
  id: string;
  uraian: string;
  rencana: number;
  realisasi: number;
  selisih: number;
  keterangan?: string;
}

export interface FileAttachment {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploaded_at: string;
}

export interface ApprovalStep {
  id: string;
  step_name: string;
  actor_name: string;
  actor_role: string;
  status: "pending" | "approved" | "rejected";
  timestamp?: string;
  notes?: string;
}

export type ArsipKategori =
  | "dokumen_organisasi"
  | "laporan"
  | "notulensi"
  | "foto"
  | "sertifikat"
  | "lain_lain";

export interface ArsipItem {
  id: string;
  nama_dokumen: string;
  kategori: ArsipKategori;
  deskripsi?: string;
  tanggal_dokumen?: string;
  file: FileAttachment;
  tags: string[];
  uploaded_by: string;
  uploaded_at: string;
  ukuran: number;
}

export interface Notification {
  id: string;
  type: "approval" | "info" | "warning" | "success";
  title: string;
  message: string;
  is_read: boolean;
  link?: string;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  actor_name: string;
  actor_role: string;
  action: string;
  target: string;
  target_id: string;
  timestamp: string;
  ip_address?: string;
  changes?: Record<string, { before: unknown; after: unknown }>;
}

export interface DashboardStat {
  label: string;
  value: number | string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon?: string;
  color?: "primary" | "success" | "warning" | "danger" | "info";
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  message?: string;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  roles: UserRole[];
  badge?: number;
  children?: SidebarItem[];
}
