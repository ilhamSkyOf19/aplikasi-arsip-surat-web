/*
  Warnings:

  - You are about to alter the column `dokumen` on the `suratmasuk` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Json`.

*/
-- AlterTable
ALTER TABLE `suratmasuk` MODIFY `dokumen` JSON NOT NULL;
