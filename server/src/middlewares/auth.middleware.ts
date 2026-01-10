import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, ResponseType } from "../types/responseTye";
import { PayloadUser } from "../models/user-model";
import { UserService } from "../services/user.service";

const authMiddleware = async (
  req: AuthRequest,
  res: Response<ResponseType<PayloadUser | null>>,
  next: NextFunction
) => {
  try {
    // get token from cookies
    const token = req.cookies?.token as string;

    // cek token
    if (!token) {
      return res.status(401).json({
        status: "failed",
        message: "Unauthorized",
        data: null,
      });
    }

    //   get payload
    const payload = jwt.verify(
      token,
      process.env.SECRET_KEY as string
    ) as PayloadUser;

    // cek from database
    const findUser = await UserService.getUserByIdAndEmail({
      id: payload.id,
      email: payload.email,
    });

    // cek find user
    if (!findUser) {
      return res.status(401).json({
        status: "failed",
        message: "Unauthorized",
        data: null,
      });
    }

    //   set req data
    req.data = {
      id: payload.id,
      name: payload.name,
      email: payload.email,
    };

    // next
    next();
  } catch (error) {
    // return error
    return res.status(401).json({
      status: "failed",
      message: "Unauthorized",
      data: null,
    });
  }
};

//   export middleware
export default authMiddleware;
