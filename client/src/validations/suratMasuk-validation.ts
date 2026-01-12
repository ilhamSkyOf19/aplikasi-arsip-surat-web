import z, { ZodType } from "zod";
import type {
  SuratMasukCreateRequestType,
  SuratMasukUpdateRequestType,
} from "../models/suratMasuk-model";

const MAX_FILE_SIZE = 2_000_000; // mb
const ACCEPTED_TYPES = ["application/pdf"];

export class SuratMasukValidation {
  // create
  static readonly CREATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalMasuk: z.iso.datetime("Tanggal Masuk harus berupa tanggal"),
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
    .strict() satisfies ZodType<SuratMasukCreateRequestType>;

  // update
  static readonly UPDATE = z
    .object({
      nomorSurat: z
        .string("Nomor surat harus berupa string")
        .trim()
        .min(3, "Nomor surat minimal 3 karakter")
        .max(100, "Nomor surat maksimal 100 karakter"),

      tanggalMasuk: z.iso.datetime("Tanggal Masuk harus berupa tanggal"),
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
    .strict() satisfies ZodType<SuratMasukUpdateRequestType>;
}
