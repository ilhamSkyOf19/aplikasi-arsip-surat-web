import { Router } from "express";
import { FileService } from "../services/file.service";
import authMiddleware from "../middlewares/auth.middleware";
import { SuratMasukController } from "../controllers/suratMasuk.controller";

const suratMasukRoute: Router = Router();

// upload
const upload = FileService.upload("surat-masuk", "dokumen");

// auth
suratMasukRoute.use(authMiddleware);

// download
suratMasukRoute.post("/download", SuratMasukController.downloadMultiple);

// create
suratMasukRoute.post(
  "/create",
  upload.array("dokumen"),
  SuratMasukController.create
);

// read
suratMasukRoute.get("/read-all", SuratMasukController.readAll);

// read detail
suratMasukRoute.get("/read-detail/:id", SuratMasukController.readById);

// delete
suratMasukRoute.patch(
  "/update/:id",
  upload.array("dokumen"),
  SuratMasukController.updateById
);

// update status
suratMasukRoute.patch(
  "/update-status/:id",
  SuratMasukController.updateStatusById
);

// delete
suratMasukRoute.delete("/delete/:id", SuratMasukController.deleteById);

// export
export default suratMasukRoute;
