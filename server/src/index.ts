import express, { Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();

import errorHandler from "./middlewares/error.middleware";
import path from "node:path";
import { corsMiddleware } from "./middlewares/cors.middleware";
import cookieParser from "cookie-parser";
import userRoute from "./routes/user.route";
import suratMasukRoute from "./routes/suratMasuk.route";
import suratKeluarRoute from "./routes/suratKeluar.route";
import informationRoute from "./routes/informationRoute.route";

// initialize express
const app = express();

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// cookie parse
app.use(cookieParser());

// cors
app.use(corsMiddleware);

// folder static
const publicPath = path.join(__dirname, "../public");

// Middleware static
app.use("/uploads", express.static(path.join(publicPath, "uploads")));

app.get("/", (_: Request, res: Response) => {
  res.send("Express berhasil diinstall 🚀");
});

// login
app.use("/api/auth", userRoute);

// surat masuk
app.use("/api/surat-masuk", suratMasukRoute);

// surat keluar
app.use("/api/surat-keluar", suratKeluarRoute);

// information
app.use("/api/information", informationRoute);

// next handler error
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
