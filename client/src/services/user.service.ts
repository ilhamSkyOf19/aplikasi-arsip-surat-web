import api from "../libs/axios";
import type { UserLoginType, UserResponseType } from "../models/user-model";
import type { ResponseType } from "../types/responseType";

export class UserService {
  // login
  static async login(
    req: UserLoginType
  ): Promise<ResponseType<UserResponseType | null>> {
    // call api
    const response = api.post("/auth/login", req).then((res) => res.data);

    // return
    return response;
  }

  // get auth
  static async checkUser(): Promise<ResponseType<UserResponseType | null>> {
    // call api
    const response = api.get("/auth/check-auth").then((res) => res.data);

    // return
    return response;
  }

  // logout
  static async logout(): Promise<ResponseType<null>> {
    // call api
    const response = api.post("/auth/logout").then((res) => res.data);

    // return
    return response;
  }
}
