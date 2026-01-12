import z, { ZodType } from "zod";
import type {
  SuratKeluarCreateRequestType,
  SuratKeluarUpdateRequestType,
} from "../models/suratKeluar-model";

const MAX_FILE_SIZE = 2_000_000; // mb
const ACCEPTED_TYPES = ["application/pdf"];

export class SuratKeluarValidation {
  // create
  static readonly CREATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalKeluar: z.iso.datetime("Tanggal Keluar harus berupa tanggal"),
      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      penerima: z
        .string("Penerima harus berupa string")
        .trim()
        .min(3, "Penerima minimal 3 karakter")
        .max(150, "penerima maksimal 150 karakter"),
      dokumen: z
        .array(z.instanceof(File))
        .nonempty({ message: "file harus di isi" }) // wajib ada minimal 1 file
        .refine((files) => files.length <= 5, "maksimal upload 5 file")
        .refine(
          (files) => files.every((file) => file.size <= MAX_FILE_SIZE),
          "maksimal ukuran file 2 mb"
        )
        .refine(
          (files) => files.every((file) => ACCEPTED_TYPES.includes(file.type)),
          "file tidak valid"
        ),
    })
    .strict() satisfies ZodType<SuratKeluarCreateRequestType>;

  // update
  static readonly UPDATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalKeluar: z.iso.datetime("Tanggal Keluar harus berupa tanggal"),
      perihal: z
        .string("Perihal harus berupa string")
        .trim()
        .min(3, "Perihal minimal 3 karakter")
        .max(255, "Perihal maksimal 255 karakter"),

      penerima: z
        .string("penerima harus berupa string")
        .trim()
        .min(3, "penerima minimal 3 karakter")
        .max(150, "penerima maksimal 150 karakter"),
      dokumen: z
        .array(z.instanceof(File))
        .refine((files) => files.length <= 5, "maksimal upload 5 file")
        .refine(
          (files) => files.every((file) => file.size <= MAX_FILE_SIZE),
          "maksimal ukuran file 2 mb"
        )
        .refine(
          (files) => files.every((file) => ACCEPTED_TYPES.includes(file.type)),
          "file tidak valid"
        ),
    })
    .partial()
    .strict() satisfies ZodType<SuratKeluarUpdateRequestType>;
}
