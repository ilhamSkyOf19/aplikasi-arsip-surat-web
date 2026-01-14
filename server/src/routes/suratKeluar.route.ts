import { Router } from "express";
import { FileService } from "../services/file.service";
import authMiddleware from "../middlewares/auth.middleware";
import { SuratKeluarController } from "../controllers/suratKeluar.controller";

const suratKeluarRoute: Router = Router();

// upload
const upload = FileService.upload("surat-keluar", "dokumen");

// auth
suratKeluarRoute.use(authMiddleware);

// download
suratKeluarRoute.post("/download", SuratKeluarController.downloadMultiple);

// create
suratKeluarRoute.post(
  "/create",
  upload.array("dokumen"),
  SuratKeluarController.create
);

// read
suratKeluarRoute.get("/read-all", SuratKeluarController.readAll);

// read detail
suratKeluarRoute.get("/read-detail/:id", SuratKeluarController.readById);

// update status
suratKeluarRoute.patch(
  "/update-status/:id",
  SuratKeluarController.updateStatusById
);

// delete
suratKeluarRoute.patch(
  "/update/:id",
  upload.array("dokumen"),
  SuratKeluarController.updateById
);

// delete
suratKeluarRoute.delete("/delete/:id", SuratKeluarController.deleteById);

// export
export default suratKeluarRoute;
