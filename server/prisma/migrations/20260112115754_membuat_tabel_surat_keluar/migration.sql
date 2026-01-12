-- CreateTable
CREATE TABLE `SuratKeluar` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nomorSurat` VARCHAR(191) NOT NULL,
    `tanggalKeluar` DATETIME(3) NOT NULL,
    `perihal` VARCHAR(191) NOT NULL,
    `penerima` VARCHAR(191) NOT NULL,
    `status` ENUM('BARU', 'SELESAI') NOT NULL DEFAULT 'BARU',
    `dokumen` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `SuratKeluar_nomorSurat_idx`(`nomorSurat`),
    FULLTEXT INDEX `SuratKeluar_perihal_penerima_idx`(`perihal`, `penerima`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
