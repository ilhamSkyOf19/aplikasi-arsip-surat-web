import { Request } from "express";
import { PayloadUser } from "../models/user-model";

export type ResponseType<T> = {
  status: "failed" | "success";
  message: string;
  data: T;
};

export interface AuthRequest<params = {}, _ = {}, body = {}, query = {}>
  extends Request<params, _, body, query> {
  data?: PayloadUser;
}
