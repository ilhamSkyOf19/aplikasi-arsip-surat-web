/*
  Warnings:

  - You are about to drop the column `tujuan` on the `suratmasuk` table. All the data in the column will be lost.
  - Added the required column `pengirim` to the `SuratMasuk` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `SuratMasuk_perihal_tujuan_idx` ON `suratmasuk`;

-- AlterTable
ALTER TABLE `suratmasuk` DROP COLUMN `tujuan`,
    ADD COLUMN `pengirim` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE FULLTEXT INDEX `SuratMasuk_perihal_pengirim_idx` ON `SuratMasuk`(`perihal`, `pengirim`);
