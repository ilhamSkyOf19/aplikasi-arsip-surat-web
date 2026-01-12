import z, { ZodType } from "zod";
import {
  SuratMasukCreateRequestType,
  SuratMasukUpdateRequestType,
} from "../models/suratMasuk-model";

export class SuratMasukValidation {
  // create
  static readonly CREATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),
      tanggalMasuk: z.iso.datetime("Tanggal masuk harus berupa tanggal"),
      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      pengirim: z
        .string("Pengirim harus berupa string")
        .trim()
        .min(3, "Pengirim minimal 3 karakter")
        .max(150, "Pengirim maksimal 150 karakter"),
    })
    .strict() satisfies ZodType<Omit<SuratMasukCreateRequestType, "dokumen">>;

  // update
  static readonly UPDATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalMasuk: z.iso.datetime("Tanggal masuk harus berupa tanggal"),

      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      pengirim: z
        .string("Pengirim harus berupa string")
        .trim()
        .min(3, "Pengirim minimal 3 karakter")
        .max(150, "Pengirim maksimal 150 karakter"),
    })
    .partial()
    .strict() satisfies ZodType<Omit<SuratMasukUpdateRequestType, "dokumen">>;
}
