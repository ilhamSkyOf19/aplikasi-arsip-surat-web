-- CreateIndex
CREATE INDEX `SuratMasuk_nomorSurat_idx` ON `SuratMasuk`(`nomorSurat`);

-- CreateIndex
CREATE FULLTEXT INDEX `SuratMasuk_perihal_tujuan_idx` ON `SuratMasuk`(`perihal`, `tujuan`);
