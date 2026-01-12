import z, { ZodType } from "zod";
import {
  SuratKeluarCreateRequestType,
  SuratKeluarUpdateRequestType,
} from "../models/suratkeluar-model";

export class SuratKeluarValidation {
  // create
  static readonly CREATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),
      tanggalKeluar: z.iso.datetime("Tanggal keluar harus berupa tanggal"),
      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      penerima: z
        .string("Penerima harus berupa string")
        .trim()
        .min(3, "Penerima minimal 3 karakter")
        .max(150, "Penerima maksimal 150 karakter"),
    })
    .strict() satisfies ZodType<Omit<SuratKeluarCreateRequestType, "dokumen">>;

  // update
  static readonly UPDATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalKeluar: z.iso.datetime("Tanggal keluar harus berupa tanggal"),

      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      penerima: z
        .string("Penerima harus berupa string")
        .trim()
        .min(3, "Penerima minimal 3 karakter")
        .max(150, "Penerima maksimal 150 karakter"),
    })
    .partial()
    .strict() satisfies ZodType<Omit<SuratKeluarUpdateRequestType, "dokumen">>;
}
