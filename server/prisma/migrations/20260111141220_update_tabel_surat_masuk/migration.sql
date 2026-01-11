/*
  Warnings:

  - You are about to drop the column `tanggalKirim` on the `suratmasuk` table. All the data in the column will be lost.
  - Added the required column `tanggalMasuk` to the `SuratMasuk` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `suratmasuk` DROP COLUMN `tanggalKirim`,
    ADD COLUMN `tanggalMasuk` DATETIME(3) NOT NULL;
