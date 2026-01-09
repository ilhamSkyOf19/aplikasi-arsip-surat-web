import z, { ZodType } from "zod";
import { UserLoginType, UserRegisterType } from "../models/user-model";

export class UserValidation {
  // create
  static readonly CREATE = z
    .object({
      name: z.string({
        error: (val) =>
          val.input === undefined
            ? "name harus diisi"
            : "name harus berupa string",
      }),
      email: z.email("email tidak valid"),
      password: z.string({
        error: (val) =>
          val.input === undefined
            ? "password harus diisi"
            : "password harus berupa string",
      }),
    })
    .strict() satisfies ZodType<UserRegisterType>;

  // login
  static readonly LOGIN = z
    .object({
      email: z.email("email tidak valid"),
      password: z.string({
        error: (val) =>
          val.input === undefined
            ? "password harus diisi"
            : "password harus berupa string",
      }),
    })
    .strict() satisfies ZodType<UserLoginType>;
}
