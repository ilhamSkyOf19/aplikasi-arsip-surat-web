import z, { ZodType } from "zod";
import type { UserLoginType } from "../models/user-model";

export class UserValidation {
  // login
  static readonly LOGIN = z
    .object({
      email: z
        .string()
        .email("email tidak valid")
        .max(255, `email maksimal 255 karakter`),
      password: z
        .string()
        .min(8, "password minimal 8 karakter")
        .max(128, "password maksimal 128 karakter")
        .refine((val) => !/\s/.test(val), "password tidak boleh ada spasi"),
    })
    .strict() satisfies ZodType<UserLoginType>;
}
