import { Router } from "express";
import validation from "../middlewares/validation.middleware";
import { UserValidation } from "../validations/user-validation";
import { UserController } from "../controllers/user.controller";
import { UserLoginType, UserRegisterType } from "../models/user-model";
import authMiddleware from "../middlewares/auth.middleware";

// initial router
const userRoute = Router();

// login
userRoute.post(
  "/login",
  validation<UserLoginType>(UserValidation.LOGIN),
  UserController.login
);

// auth middleware
userRoute.use(authMiddleware);

// read
userRoute.get("/check-auth", UserController.checkAuth);

// read
userRoute.get("/read-by-email/:email", UserController.readByEmail);

// signup
userRoute.post(
  "/create",
  validation<UserRegisterType>(UserValidation.CREATE),
  UserController.create
);

// logout
userRoute.post("/logout", UserController.logout);

// export
export default userRoute;
