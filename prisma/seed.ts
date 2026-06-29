import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.activityLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.approvalStep.deleteMany();
  await prisma.realisasiAnggaran.deleteMany();
  await prisma.anggaranItem.deleteMany();
  await prisma.fileAttachment.deleteMany();
  await prisma.disposition.deleteMany();
  await prisma.lPJ.deleteMany();
  await prisma.proposal.deleteMany();
  await prisma.suratKeluar.deleteMany();
  await prisma.suratMasuk.deleteMany();
  await prisma.arsipItem.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 12);

  // Create users for each role
  const users = await Promise.all([
    prisma.user.create({ data: { name: "Admin Utama", email: "admin@teradesk.com", password, role: "superadmin", division: "Sekretariat" } }),
    prisma.user.create({ data: { name: "Andi Pratama", email: "ketua@teradesk.com", password, role: "ketua", division: "Pimpinan" } }),
    prisma.user.create({ data: { name: "Dina Amalia", email: "sekretaris@teradesk.com", password, role: "sekretaris", division: "Sekretariat" } }),
    prisma.user.create({ data: { name: "Budi Santoso", email: "bendahara@teradesk.com", password, role: "bendahara", division: "Keuangan" } }),
    prisma.user.create({ data: { name: "Sari Dewi", email: "pengurus1@teradesk.com", password, role: "pengurus", division: "Sosial Masyarakat" } }),
    prisma.user.create({ data: { name: "Rudi Hermawan", email: "pengurus2@teradesk.com", password, role: "pengurus", division: "Media & Informasi" } }),
    prisma.user.create({ data: { name: "Adi Pratama", email: "anggota@teradesk.com", password, role: "anggota", division: "Anggota" } }),
  ]);

  const [admin, ketua, sekretaris, bendahara, pengurus1, pengurus2, anggota] = users;

  // Surat Masuk
  await prisma.suratMasuk.createMany({
    data: [
      { nomorAgenda: 1, nomorSurat: "UNIV/SPK/VI/2026", tanggalSurat: new Date("2026-06-20"), tanggalTerima: new Date("2026-06-22"), asalSurat: "Universitas Indonesia", tujuanSurat: "BEM", perihal: "Permohonan Sponsor Acara Dies Natalis", klasifikasi: "biasa", status: "ditindaklanjuti", createdBy: sekretaris.id },
      { nomorAgenda: 2, nomorSurat: "KEMENDIK/UND/VI/2026", tanggalSurat: new Date("2026-06-18"), tanggalTerima: new Date("2026-06-19"), asalSurat: "Kemendikbudristek", tujuanSurat: "BEM", perihal: "Undangan Webinar Kepemimpinan Mahasiswa", klasifikasi: "penting", status: "didisposisi", createdBy: sekretaris.id },
      { nomorAgenda: 3, nomorSurat: "PT.ABC/KRS/VI/2026", tanggalSurat: new Date("2026-06-15"), tanggalTerima: new Date("2026-06-16"), asalSurat: "PT. ABC Corporation", tujuanSurat: "BEM", perihal: "Konfirmasi Kerjasama Program Magang", klasifikasi: "biasa", status: "diterima", createdBy: sekretaris.id },
      { nomorAgenda: 4, nomorSurat: "POLRI/SURAT/VI/2026", tanggalSurat: new Date("2026-06-10"), tanggalTerima: new Date("2026-06-12"), asalSurat: "Kepolisian RI", tujuanSurat: "BEM", perihal: "Permohonan Izin Kegiatan Jalan Sehat", klasifikasi: "rahasia", status: "selesai", createdBy: sekretaris.id },
    ],
  });

  // Surat Keluar
  const sk1 = await prisma.suratKeluar.create({ data: { nomorSurat: "001/BEM-FT/VI/2026", tanggal: new Date("2026-06-25"), tujuan: "Universitas Indonesia", perihal: "Permohonan Sponsor Acara Dies Natalis", isiRingkas: "Permohonan dana sponsor untuk acara Dies Natalis", status: "disetujui", createdBy: sekretaris.id } });
  const sk2 = await prisma.suratKeluar.create({ data: { tanggal: new Date("2026-06-23"), tujuan: "Kemendikbudristek", perihal: "Permohonan Narasumber Webinar", isiRingkas: "Undangan sebagai narasumber webinar kewirausahaan", status: "menunggu_persetujuan", createdBy: sekretaris.id } });
  const sk3 = await prisma.suratKeluar.create({ data: { tanggal: new Date("2026-06-20"), tujuan: "PT. ABC Corporation", perihal: "Konfirmasi Kerjasama", isiRingkas: "Konfirmasi kerjasama program magang", status: "draft", createdBy: sekretaris.id } });
  const sk4 = await prisma.suratKeluar.create({ data: { nomorSurat: "002/BEM-FT/VI/2026", tanggal: new Date("2026-06-18"), tujuan: "Dinas Sosial", perihal: "Pengajuan Proposal Bantuan", isiRingkas: "Pengajuan proposal bantuan sosial", status: "ditolak", rejectionReason: "Anggaran tidak mencukupi untuk periode ini", createdBy: sekretaris.id } });

  // Approval steps for SK
  await prisma.approvalStep.createMany({
    data: [
      { stepName: "Dibuat oleh Sekretaris", status: "approved", actorId: sekretaris.id, suratKeluarId: sk1.id },
      { stepName: "Disetujui oleh Ketua", status: "approved", actorId: ketua.id, suratKeluarId: sk1.id },
      { stepName: "Dibuat oleh Sekretaris", status: "approved", actorId: sekretaris.id, suratKeluarId: sk2.id },
      { stepName: "Dibuat oleh Sekretaris", status: "approved", actorId: sekretaris.id, suratKeluarId: sk4.id },
      { stepName: "Ditolak oleh Ketua", status: "rejected", notes: "Anggaran tidak mencukupi untuk periode ini", actorId: ketua.id, suratKeluarId: sk4.id },
    ],
  });

  // Proposal
  const prop1 = await prisma.proposal.create({
    data: {
      judul: "Bakti Sosial 2026", divisi: "Sosial Masyarakat", tanggalMulai: new Date("2026-08-15"), tanggalSelesai: new Date("2026-08-16"), lokasi: "Desa Sukamaju", deskripsi: "Kegiatan bakti sosial di desa binaan", targetPeserta: 100, tujuan: "Meningkatkan kepedulian sosial mahasiswa", totalAnggaran: 15000000, status: "menunggu_review_bendahara", submittedBy: pengurus1.id,
      anggaranItems: {
        create: [
          { uraian: "Sembako", volume: 50, satuan: "paket", hargaSatuan: 150000, jumlah: 7500000 },
          { uraian: "Transportasi", volume: 1, satuan: "paket", hargaSatuan: 3000000, jumlah: 3000000 },
          { uraian: "Konsumsi", volume: 100, satuan: "orang", hargaSatuan: 25000, jumlah: 2500000 },
          { uraian: "Dokumentasi", volume: 1, satuan: "paket", hargaSatuan: 2000000, jumlah: 2000000 },
        ],
      },
    },
  });

  const prop2 = await prisma.proposal.create({
    data: {
      judul: "Seminar Kewirausahaan", divisi: "Akademik", tanggalMulai: new Date("2026-07-20"), tanggalSelesai: new Date("2026-07-20"), lokasi: "Aula Kampus", deskripsi: "Seminar tentang kewirausahaan untuk mahasiswa", targetPeserta: 200, tujuan: "Mengembangkan jiwa wirausaha mahasiswa", totalAnggaran: 25000000, status: "disetujui", submittedBy: sekretaris.id,
      approvalTimeline: { create: [
        { stepName: "Pengajuan Proposal", status: "approved", actorId: sekretaris.id },
        { stepName: "Review Bendahara", status: "approved", notes: "Anggaran sudah sesuai", actorId: bendahara.id },
        { stepName: "Persetujuan Ketua", status: "approved", notes: "Lanjutkan", actorId: ketua.id },
      ]},
    },
  });

  const prop3 = await prisma.proposal.create({
    data: { judul: "Pelatihan Desain Grafis", divisi: "Media & Informasi", tanggalMulai: new Date("2026-07-10"), tanggalSelesai: new Date("2026-07-12"), lokasi: "Lab Komputer", deskripsi: "Pelatihan desain grafis untuk anggota", targetPeserta: 30, tujuan: "Meningkatkan skill desain anggota", totalAnggaran: 5000000, status: "menunggu_persetujuan_ketua", submittedBy: pengurus2.id,
      anggaranItems: { create: [
        { uraian: "Instruktur", volume: 3, satuan: "hari", hargaSatuan: 500000, jumlah: 1500000 },
        { uraian: "Sertifikat", volume: 30, satuan: "lembar", hargaSatuan: 10000, jumlah: 300000 },
        { uraian: "Konsumsi", volume: 30, satuan: "orang", hargaSatuan: 30000, jumlah: 900000 },
      ]},
    },
  });

  // LPJ
  await prisma.lPJ.create({
    data: {
      judul: "LPJ Seminar Kewirausahaan", deskripsi: "Seminar berjalan lancar dengan 180 peserta", tanggalPelaksanaan: new Date("2026-07-20"), lokasi: "Aula Kampus", jumlahPeserta: 180, capaian: "Tercapai 90% dari target - 180 dari 200 peserta hadir", totalRencana: 25000000, totalRealisasi: 23500000, selisihAnggaran: 1500000, status: "menunggu_review_bendahara", proposalId: prop2.id, submittedBy: sekretaris.id,
      realisasiAnggaran: { create: [
        { uraian: "Konsumsi", rencana: 8000000, realisasi: 7200000, selisih: 800000, keterangan: "Hemat karena 20 orang tidak hadir" },
        { uraian: "Honor Pembicara", rencana: 10000000, realisasi: 10000000, selisih: 0, keterangan: "Sesuai rencana" },
        { uraian: "Perlengkapan", rencana: 5000000, realisasi: 4800000, selisih: 200000, keterangan: "Beberapa barang sudah tersedia" },
        { uraian: "Promosi", rencana: 2000000, realisasi: 1500000, selisih: 500000, keterangan: "Memanfaatkan media sosial gratis" },
      ]},
    },
  });

  // Arsip
  await prisma.arsipItem.createMany({
    data: [
      { namaDokumen: "Notulensi Rapat BEM 15 Juni", kategori: "notulensi", deskripsi: "Notulensi rapat pleno BEM", tags: "rapat,bem", fileName: "notulensi-rapat.pdf", fileUrl: "/uploads/notulensi-rapat.pdf", fileSize: 512000, fileType: "application/pdf", uploadedBy: sekretaris.id },
      { namaDokumen: "AD/ART Organisasi", kategori: "dokumen_organisasi", deskripsi: "Anggaran Dasar dan Anggaran Rumah Tangga", tags: "organisasi,dasar", fileName: "ad-art-2026.pdf", fileUrl: "/uploads/ad-art-2026.pdf", fileSize: 2048000, fileType: "application/pdf", uploadedBy: admin.id },
    ],
  });

  // Settings
  await prisma.setting.createMany({
    data: [
      { key: "org_name", value: "BEM Fakultas Teknik", description: "Nama organisasi" },
      { key: "org_code", value: "BEM-FT", description: "Kode organisasi untuk format surat" },
      { key: "letter_format", value: "[SEQUENCE]/[ORG_CODE]/[MONTH_ROMAN]/[YEAR]", description: "Format nomor surat" },
      { key: "org_address", value: "Jl. Kampus No. 1", description: "Alamat organisasi" },
    ],
  });

  console.log("✅ Seed complete!");
  console.log("📧 Login credentials: semua user password = password123");
  console.log("   admin@teradesk.com (superadmin)");
  console.log("   ketua@teradesk.com (ketua)");
  console.log("   sekretaris@teradesk.com (sekretaris)");
  console.log("   bendahara@teradesk.com (bendahara)");
  console.log("   pengurus1@teradesk.com (pengurus)");
  console.log("   anggota@teradesk.com (anggota)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
