import prisma from "../lib/prismaClient";
import {
  toUserResponseType,
  UserRegisterType,
  UserResponseType,
} from "../models/user-model";
import bcrypt from "bcrypt";

export class UserService {
  // create
  static async create(req: UserRegisterType): Promise<UserResponseType> {
    // call model
    const response = await prisma.user.create({
      data: req,
    });

    return toUserResponseType(response);
  }

  // get user by email
  static async getUserByEmail(email: string): Promise<UserResponseType | null> {
    // call model
    const response = await prisma.user.findFirst({
      where: {
        email,
      },
    });

    // cek
    if (!response) return null;

    return toUserResponseType(response);
  }

  // get match
  static async getUser(req: {
    email: string;
    password: string;
  }): Promise<UserResponseType | null> {
    // call model
    const response = await prisma.user.findFirst({
      where: {
        email: req.email,
      },
    });

    // cek response
    if (!response) return null;

    // compare password
    const passwordCompare = await bcrypt.compare(
      req.password,
      response.password
    );

    if (!passwordCompare) return null;

    return toUserResponseType(response);
  }

  // get user by id & by email
  static async getUserByIdAndEmail(req: {
    id: number;
    email: string;
  }): Promise<UserResponseType | null> {
    // call model
    const response = await prisma.user.findFirst({
      where: {
        id: req.id,
        email: req.email,
      },
    });

    // cek response
    if (!response) return null;

    return toUserResponseType(response);
  }
}
