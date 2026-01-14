import { NextFunction, Request, Response } from "express";
import {
  SuratMasukCreateRequestType,
  SuratMasukResponseType,
  SuratMasukUpdateRequestType,
  SuratMasukWithPaginationResponseType,
} from "../models/suratMasuk-model";
import { ResponseType } from "../types/responseTye";
import { validation } from "../validations/validation";
import { SuratMasukValidation } from "../validations/suratMasuk-validation";
import { SuratMasukService } from "../services/suratMasuk.service";
import { FileService } from "../services/file.service";
import { stat } from "node:fs";
import { FilterData } from "../types/types";
import archiver from "archiver";

export class SuratMasukController {
  // create
  static async create(
    req: Request<{}, {}, Omit<SuratMasukCreateRequestType, "dokumen">>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    let encryptedFiles: { filename: string; path: string }[] = [];

    try {
      // validation
      const { data: body } = validation<
        Omit<SuratMasukCreateRequestType, "dokumen">
      >(SuratMasukValidation.CREATE, req.body);

      // get files
      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        return res.status(400).json({
          status: "failed",
          message: "file not found",
          data: null,
        });
      }

      // 🔐 encrypt + hapus PDF polos
      encryptedFiles = FileService.encryptUploadedFiles(files, "surat-masuk");

      // save ke database
      const response = await SuratMasukService.create({
        ...body,
        dokumen: encryptedFiles.map((file) => file.filename),
      });

      if (!response) {
        // rollback file .enc
        await FileService.deleteFileFromRequest(
          encryptedFiles.map((file) => file.path)
        );

        return res.status(400).json({
          status: "failed",
          message: "gagal membuat surat masuk",
          data: null,
        });
      }

      return res.status(201).json({
        status: "success",
        message: "surat masuk created successfully",
        data: response,
      });
    } catch (error) {
      // 🔁 cleanup otomatis
      if (encryptedFiles.length > 0) {
        await FileService.deleteFileFromRequest(
          encryptedFiles.map((file) => file.path)
        );
      } else if (req.files) {
        const files = req.files as Express.Multer.File[];
        await FileService.deleteFileFromRequest(files.map((file) => file.path));
      }

      next(error);
    }
  }

  //   read all
  static async readAll(
    req: Request<{}, {}, {}, FilterData>,
    res: Response<ResponseType<SuratMasukWithPaginationResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get query
      const { from, search, to, page } = req.query;

      // call service
      const response = await SuratMasukService.readAll({
        from,
        search,
        to,
        page: page,
      });

      //   cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal menemukan data",
          data: null,
        });
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil menemukan data",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  // delete
  static async deleteById(
    req: Request<{ id: string }>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id from params
      const id = req.params.id;

      // cek id
      if (Number.isNaN(Number(id))) {
        return res.status(400).json({
          status: "failed",
          message: "id tidak valid",
          data: null,
        });
      }

      // call response
      const response = await SuratMasukService.deleteById(+id);

      // cek response
      //   cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal hapus data",
          data: null,
        });
      }

      // delete file
      await FileService.deleteFileFromPath(
        "surat-masuk",
        response.dokumen as string[]
      );

      // return
      //   cek response
      return res.status(200).json({
        status: "success",
        message: "berhasil hapus data",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  // update
  static async updateById(
    req: Request<{ id: string }, {}, SuratMasukUpdateRequestType>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    // inisialisasi encryptedFiles
    let encryptedFiles: { filename: string; path: string }[] = [];

    try {
      // get id
      const id = Number(req.params.id);

      // get files
      const files = req.files as Express.Multer.File[] | undefined;

      // get existing data
      const findSuratMasuk = await SuratMasukService.readById(id);

      if (!findSuratMasuk) {
        if (files && files.length > 0) {
          await FileService.deleteFileFromRequest(
            files.map((file) => file.path)
          );
        }

        return res.status(400).json({
          status: "failed",
          message: "data surat masuk tidak ditemukan",
          data: null,
        });
      }

      // validation
      const { data: body } = validation<
        Omit<SuratMasukUpdateRequestType, "dokumen">
      >(SuratMasukValidation.UPDATE, req.body);

      //  jika ada file baru → encrypt
      if (files && files.length > 0) {
        encryptedFiles = FileService.encryptUploadedFiles(files, "surat-masuk");
      }

      // update database
      const response = await SuratMasukService.updateById({
        id,
        req: {
          ...body,
          dokumen:
            encryptedFiles.length > 0
              ? encryptedFiles.map((f) => f.filename)
              : undefined,
        },
      });

      if (!response) {
        // rollback file .enc
        if (encryptedFiles.length > 0) {
          await FileService.deleteFileFromRequest(
            encryptedFiles.map((f) => f.path)
          );
        }

        return res.status(400).json({
          status: "failed",
          message: "gagal update surat masuk",
          data: null,
        });
      }

      //  hapus file lama JIKA upload file baru
      if (encryptedFiles.length > 0) {
        await FileService.deleteFileFromPath(
          "surat-masuk",
          findSuratMasuk.dokumen
        );
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil update surat masuk",
        data: response,
      });
    } catch (error) {
      // cleanup
      if (encryptedFiles.length > 0) {
        await FileService.deleteFileFromRequest(
          encryptedFiles.map((f) => f.path)
        );
      } else if (req.files) {
        const files = req.files as Express.Multer.File[];
        await FileService.deleteFileFromRequest(files.map((f) => f.path));
      }

      next(error);
    }
  }

  // update status by id
  static async updateStatusById(
    req: Request<{ id: string }, {}, { status: "BARU" | "SELESAI" }>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id
      const id = Number(req.params.id);

      // call service
      const response = await SuratMasukService.updateStatusById({
        id,
        status: req.body.status,
      });

      // cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal update status surat masuk",
          data: null,
        });
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil update status surat masuk",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  //   read all by id
  static async readById(
    req: Request<{ id: string }>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id from params
      const id = req.params.id;
      // call service
      const response = await SuratMasukService.readById(+id);

      //   cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal menemukan data",
          data: null,
        });
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil menemukan data",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }

  // download
  static async downloadMultiple(
    req: Request<{}, {}, { dokumens: string[] }>,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { dokumens } = req.body;

      if (!dokumens || dokumens.length === 0) {
        return res.status(400).json({ message: "No files selected" });
      }

      res.setHeader("Content-Type", "application/zip");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="surat-masuk.zip"`
      );

      const archive = archiver("zip", { zlib: { level: 9 } });
      archive.pipe(res);

      for (const filename of dokumens) {
        const { buffer, originalName } = FileService.downloadDecryptedFile(
          "surat-masuk",
          filename
        );
        archive.append(buffer, { name: originalName });
      }

      await archive.finalize();
    } catch (error) {
      next(error);
    }
  }
}
