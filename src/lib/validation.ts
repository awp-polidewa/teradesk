import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(1, "Password harus diisi"),
  rememberMe: z.boolean().optional(),
});

export const createUserSchema = z.object({
  name: z.string().min(1, "Nama harus diisi").max(100),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
  role: z.enum(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"]),
  nim: z.string().optional(),
  phone: z.string().optional(),
  division: z.string().optional(),
});

export const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  role: z.enum(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"]).optional(),
  status: z.enum(["active", "inactive"]).optional(),
  nim: z.string().optional(),
  phone: z.string().optional(),
  division: z.string().optional(),
});

export const createSuratMasukSchema = z.object({
  nomorSurat: z.string().min(1).max(100),
  tanggalSurat: z.string(),
  tanggalTerima: z.string(),
  asalSurat: z.string().min(1).max(200),
  tujuanSurat: z.string().min(1).max(200),
  perihal: z.string().min(1).max(500),
  klasifikasi: z.enum(["biasa", "penting", "rahasia"]),
  keterangan: z.string().max(1000).optional(),
});

export const updateSuratMasukSchema = z.object({
  nomorSurat: z.string().min(1).max(100).optional(),
  tanggalSurat: z.string().optional(),
  tanggalTerima: z.string().optional(),
  asalSurat: z.string().min(1).max(200).optional(),
  tujuanSurat: z.string().min(1).max(200).optional(),
  perihal: z.string().min(1).max(500).optional(),
  klasifikasi: z.enum(["biasa", "penting", "rahasia"]).optional(),
  keterangan: z.string().max(1000).optional(),
  status: z.enum(["diterima", "didisposisi", "ditindaklanjuti", "selesai", "diarsipkan"]).optional(),
});

export const dispositionSchema = z.object({
  assignedToIds: z.array(z.string()).min(1, "Pilih minimal satu penerima"),
  instructions: z.string().optional(),
  deadlineDate: z.string().optional(),
});

export const createSuratKeluarSchema = z.object({
  tujuan: z.string().min(1).max(200),
  perihal: z.string().min(1).max(500),
  jenisSurat: z.string().optional(),
  isiRingkas: z.string().min(1),
  tanggal: z.string().optional(),
});

export const approveRejectSchema = z.object({
  notes: z.string().optional(),
  reason: z.string().min(10, "Alasan minimal 10 karakter").optional(),
});

export const createProposalSchema = z.object({
  judul: z.string().min(1).max(200),
  divisi: z.string().min(1),
  tanggalMulai: z.string(),
  tanggalSelesai: z.string(),
  lokasi: z.string().optional(),
  deskripsi: z.string().min(1),
  targetPeserta: z.number().optional(),
  tujuan: z.string().min(1),
  susunanAcara: z.string().optional(),
  sumberDana: z.string().optional(),
  totalAnggaran: z.number().optional(),
  anggaranItems: z.array(z.object({
    uraian: z.string(),
    volume: z.number().default(1),
    satuan: z.string().default("unit"),
    hargaSatuan: z.number(),
    jumlah: z.number(),
  })).optional(),
});

export const createLPJSchema = z.object({
  proposalId: z.string().optional(),
  judul: z.string().min(1),
  deskripsi: z.string().min(1),
  tanggalPelaksanaan: z.string(),
  lokasi: z.string().optional(),
  jumlahPeserta: z.number(),
  capaian: z.string().min(1),
  hambatan: z.string().optional(),
  totalRencana: z.number().optional(),
  totalRealisasi: z.number().optional(),
  realisasiAnggaran: z.array(z.object({
    uraian: z.string(),
    rencana: z.number().default(0),
    realisasi: z.number().default(0),
    selisih: z.number().default(0),
    keterangan: z.string().optional(),
  })).optional(),
});

export const createArsipSchema = z.object({
  namaDokumen: z.string().min(1).max(200),
  kategori: z.enum(["dokumen_organisasi", "laporan", "notulensi", "foto", "sertifikat", "lain_lain"]),
  deskripsi: z.string().optional(),
  tanggalDokumen: z.string().optional(),
  tags: z.string().optional(),
  fileName: z.string(),
  fileUrl: z.string(),
  fileSize: z.number(),
  fileType: z.string(),
});

export const paginationSchema = z.object({
  page: z.string().default("1").transform(Number),
  limit: z.string().default("10").transform(Number),
  search: z.string().optional(),
  status: z.string().optional(),
  kategori: z.string().optional(),
});
