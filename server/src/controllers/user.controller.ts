import { NextFunction, Request, response, Response } from "express";
import {
  PayloadUser,
  UserLoginType,
  UserRegisterType,
  UserResponseType,
} from "../models/user-model";
import { AuthRequest, ResponseType } from "../types/responseTye";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserService } from "../services/user.service";

export class UserController {
  // create
  static async create(
    req: Request<{}, {}, UserRegisterType>,
    res: Response<ResponseType<UserResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get body
      const body = req.body;

      // cek user
      const findUser = await UserService.getUserByEmail(body.email);

      // cek
      if (findUser) {
        return res.status(404).json({
          status: "failed",
          message: "email sudah tersedia",
          data: null,
        });
      }

      // hash password
      body.password = await bcrypt.hash(body.password, 10);

      // get service
      const response = await UserService.create(body);

      // create payload
      const payload = {
        id: response.id,
        name: response.name,
        email: response.email,
      };

      // generate token
      const token = jwt.sign(payload, process.env.SECRET_KEY as string, {
        expiresIn: "1h",
      });

      // set cookie
      res.cookie("token", token, {
        httpOnly: false,
        secure: true,
        sameSite: "none",
      });

      // return
      return res.status(201).json({
        status: "success",
        message: "berhasil membuat user",
        data: response,
      });
    } catch (error) {
      // next error
      next(error);
    }
  }

  // read by email
  static async readByEmail(
    req: Request<{ email: string }>,
    res: Response<ResponseType<UserResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get email from params
      const { email } = req.params;

      // call service
      const response = await UserService.getUserByEmail(email);

      // cek
      if (!response) {
        return res.status(404).json({
          status: "failed",
          message: "email tidak tersedia",
          data: null,
        });
      }

      return res.status(200).json({
        status: "success",
        message: "email berhasil ditemukan",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  // login
  static async login(
    req: Request<{}, {}, UserLoginType>,
    res: Response<ResponseType<UserResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get body form req
      const body = req.body;

      // user with email
      const user = await UserService.getUser({
        email: body.email,
        password: body.password,
      });

      // cek user
      if (!user) {
        return res.status(404).json({
          status: "failed",
          message: "Email or password is wrong",
          data: null,
        });
      }

      // generate token
      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        process.env.SECRET_KEY as string,
        { expiresIn: "1d" }
      );

      // set cookie
      res.cookie("token", token, {
        httpOnly: false,
        secure: true,
        sameSite: "none",
      });

      // return response
      return res.status(200).json({
        status: "success",
        message: "Login successful",
        data: user,
      });
    } catch (error) {
      // next error
      next(error);
    }
  }

  // check auth
  static async checkAuth(
    req: AuthRequest,
    res: Response<ResponseType<PayloadUser | null>>,
    next: NextFunction
  ) {
    try {
      // get user data
      const user = req.data as PayloadUser;

      return res.status(200).json({
        status: "failed",
        message: "user ditemukan",
        data: user,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  // logout
  static async logout(
    _req: Request,
    res: Response<ResponseType<null>>,
    next: NextFunction
  ) {
    try {
      // set cookie
      res.clearCookie("token", {
        httpOnly: false,
        secure: true,
        sameSite: "none",
      });

      // return response
      return res.status(200).json({
        status: "success",
        message: "Logout successful",
        data: null,
      });
    } catch (error) {
      // next error
      next(error);
    }
  }
}
