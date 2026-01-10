import z, { ZodType } from "zod";
import { UserLoginType, UserRegisterType } from "../models/user-model";

export class UserValidation {
  // create (register)
  static readonly CREATE = z
    .object({
      name: z
        .string()
        .min(3, "name minimal 3 karakter")
        .max(50, "name maksimal 50 karakter")
        .regex(/^[a-zA-Z\s]+$/, "name hanya boleh huruf dan spasi"),
      email: z
        .string()
        .email("email tidak valid")
        .max(100, "email maksimal 100 karakter"),
      password: z
        .string()
        .min(8, "password minimal 8 karakter")
        .max(100, "password maksimal 100 karakter")
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
          "password harus mengandung huruf besar, huruf kecil, angka, dan simbol"
        ),
    })
    .strict() satisfies ZodType<UserRegisterType>;

  // login
  static readonly LOGIN = z
    .object({
      email: z.string().email("email tidak valid"),
      password: z.string().min(8, "password minimal 8 karakter"),
    })
    .strict() satisfies ZodType<UserLoginType>;
}
