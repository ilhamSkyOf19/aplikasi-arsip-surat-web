import z, { ZodType } from "zod";
import type { SuratMasukCreateRequestType } from "../models/suratMasuk-model";

export class SuratMasukValidation {
  // create
  static readonly CREATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalKirim: z.iso.datetime("Tanggal kirim harus berupa tanggal"),
      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      tujuan: z
        .string("Tujuan harus berupa string")
        .trim()
        .min(3, "Tujuan minimal 3 karakter")
        .max(150, "Tujuan maksimal 150 karakter"),
      dokumen: z
        .instanceof(File)
        .refine((file) => file.size > 0, "Dokumen is required"),
    })
    .strict() satisfies ZodType<SuratMasukCreateRequestType>;
}
