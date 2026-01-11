import { Router } from "express";
import { FileService } from "../services/file.service";
import authMiddleware from "../middlewares/auth.middleware";
import { SuratMasukController } from "../controllers/suratMasuk.controller";

const suratMasukRoute: Router = Router();

// upload
const upload = FileService.upload("surat-masuk", "dokumen");

// auth
suratMasukRoute.use(authMiddleware);

// create
suratMasukRoute.post(
  "/create",
  upload.single("dokumen"),
  SuratMasukController.create
);

// read
suratMasukRoute.get("/read-all", SuratMasukController.readAll);

// export
export default suratMasukRoute;
