import { Router } from "express";
import validation from "../middlewares/validation.middleware";
import { UserValidation } from "../validations/user-validation";
import { UserController } from "../controllers/user.controller";
import { UserLoginType, UserRegisterType } from "../models/user-model";

// initial router
const userRoute = Router();

// read
userRoute.get("/read-by-email/:email", UserController.readByEmail);

// signup
userRoute.post(
  "/create",
  validation<UserRegisterType>(UserValidation.CREATE),
  UserController.create
);

// login
userRoute.post(
  "/login",
  validation<UserLoginType>(UserValidation.LOGIN),
  UserController.login
);

// export
export default userRoute;
