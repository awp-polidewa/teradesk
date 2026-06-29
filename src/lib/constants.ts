export const ROLES = {
  SUPER_ADMIN: "superadmin",
  KETUA: "ketua",
  SEKRETARIS: "sekretaris",
  BENDAHARA: "bendahara",
  PENGURUS: "pengurus",
  ANGGOTA: "anggota",
} as const;

export const SURAT_MASUK_STATUS = {
  DITERIMA: "diterima",
  DIDISPOSISI: "didisposisi",
  DITINDAKLANJUTI: "ditindaklanjuti",
  SELESAI: "selesai",
  DIARSIPKAN: "diarsipkan",
} as const;

export const SURAT_KELUAR_STATUS = {
  DRAFT: "draft",
  MENUNGGU_PERSETUJUAN: "menunggu_persetujuan",
  DISETUJUI: "disetujui",
  DITOLAK: "ditolak",
  DIKIRIM: "dikirim",
  SELESAI: "selesai",
} as const;

export const PROPOSAL_STATUS = {
  DRAFT: "draft",
  MENUNGGU_REVIEW_BENDAHARA: "menunggu_review_bendahara",
  MENUNGGU_PERSETUJUAN_KETUA: "menunggu_persetujuan_ketua",
  DISETUJUI: "disetujui",
  DITOLAK: "ditolak",
} as const;

export const LPJ_STATUS = {
  DRAFT: "draft",
  MENUNGGU_REVIEW_BENDAHARA: "menunggu_review_bendahara",
  MENUNGGU_PERSETUJUAN_KETUA: "menunggu_persetujuan_ketua",
  SELESAI: "selesai",
  DITOLAK: "ditolak",
} as const;

export const APPROVAL_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export const KLASIFIKASI = {
  BIASA: "biasa",
  PENTING: "penting",
  RAHASIA: "rahasia",
} as const;

export const ARSIP_KATEGORI = [
  { value: "dokumen_organisasi", label: "Dokumen Organisasi" },
  { value: "laporan", label: "Laporan" },
  { value: "notulensi", label: "Notulensi" },
  { value: "foto", label: "Foto" },
  { value: "sertifikat", label: "Sertifikat" },
  { value: "lain_lain", label: "Lain-lain" },
] as const;

export const ARSIP_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
] as const;
