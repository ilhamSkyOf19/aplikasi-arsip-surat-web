import { NextFunction, Request, Response } from "express";
import { ResponseType } from "../types/responseTye";
import { validation } from "../validations/validation";
import { FileService } from "../services/file.service";
import { FilterData } from "../types/types";
import { SuratKeluarService } from "../services/suratKeluar.service";
import archiver from "archiver";

import {
  SuratKeluarCreateRequestType,
  SuratKeluarResponseType,
  SuratKeluarUpdateRequestType,
  SuratKeluarWithPaginationResponseType,
} from "../models/suratkeluar-model";
import { SuratKeluarValidation } from "../validations/suratKeluar-validation";

export class SuratKeluarController {
  // create
  static async create(
    req: Request<{}, {}, Omit<SuratKeluarCreateRequestType, "dokumen">>,
    res: Response<ResponseType<SuratKeluarResponseType | null>>,
    next: NextFunction
  ) {
    let encryptedFiles: { filename: string; path: string }[] = [];

    try {
      // validation
      const { data: body } = validation<
        Omit<SuratKeluarCreateRequestType, "dokumen">
      >(SuratKeluarValidation.CREATE, req.body);

      // get files
      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        return res.status(400).json({
          status: "failed",
          message: "file not found",
          data: null,
        });
      }

      // encrypt
      encryptedFiles = FileService.encryptUploadedFiles(files, "surat-keluar");

      // save ke database
      const response = await SuratKeluarService.create({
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
          message: "gagal membuat surat keluar",
          data: null,
        });
      }

      return res.status(201).json({
        status: "success",
        message: "surat keluar created successfully",
        data: response,
      });
    } catch (error) {
      //  cleanup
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
    res: Response<ResponseType<SuratKeluarWithPaginationResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get query
      const { from, search, to, page } = req.query;

      // call service
      const response = await SuratKeluarService.readAll({
        from,
        search,
        to,
        page,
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
    res: Response<ResponseType<SuratKeluarResponseType | null>>,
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
      const response = await SuratKeluarService.deleteById(+id);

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
        "surat-keluar",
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

  // update by id
  static async updateById(
    req: Request<{ id: string }, {}, SuratKeluarUpdateRequestType>,
    res: Response<ResponseType<SuratKeluarResponseType | null>>,
    next: NextFunction
  ) {
    // inialisasi encryptedFiles
    let encryptedFiles: { filename: string; path: string }[] = [];

    try {
      // get id
      const id = Number(req.params.id);

      // get files (optional)
      const files = req.files as Express.Multer.File[] | undefined;

      // get existing data
      const findSuratKeluar = await SuratKeluarService.readById(id);

      if (!findSuratKeluar) {
        if (files && files.length > 0) {
          await FileService.deleteFileFromRequest(
            files.map((file) => file.path)
          );
        }

        return res.status(400).json({
          status: "failed",
          message: "data surat keluar tidak ditemukan",
          data: null,
        });
      }

      // validation
      const { data: body } = validation<
        Omit<SuratKeluarUpdateRequestType, "dokumen">
      >(SuratKeluarValidation.UPDATE, req.body);

      // encrypt jika ada file baru
      if (files && files.length > 0) {
        encryptedFiles = FileService.encryptUploadedFiles(
          files,
          "surat-keluar"
        );
      }

      // update database
      const response = await SuratKeluarService.updateById({
        id,
        req: {
          ...body,
          dokumen:
            encryptedFiles.length > 0
              ? encryptedFiles.map((file) => file.filename)
              : undefined,
        },
      });

      if (!response) {
        // rollback file .enc
        if (encryptedFiles.length > 0) {
          await FileService.deleteFileFromRequest(
            encryptedFiles.map((file) => file.path)
          );
        }

        return res.status(400).json({
          status: "failed",
          message: "gagal update surat keluar",
          data: null,
        });
      }

      // hapus file lama jika upload file baru
      if (encryptedFiles.length > 0) {
        await FileService.deleteFileFromPath(
          "surat-keluar",
          findSuratKeluar.dokumen
        );
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil update surat keluar",
        data: response,
      });
    } catch (error) {
      // cleanup aman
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

  // update status by id
  static async updateStatusById(
    req: Request<{ id: string }, {}, { status: "BARU" | "SELESAI" }>,
    res: Response<ResponseType<SuratKeluarResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id
      const id = Number(req.params.id);

      // call service
      const response = await SuratKeluarService.updateStatusById({
        id,
        status: req.body.status,
      });

      // cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal update status surat keluar",
          data: null,
        });
      }

      return res.status(200).json({
        status: "success",
        message: "berhasil update status surat keluar",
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
    res: Response<ResponseType<SuratKeluarResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id from params
      const id = req.params.id;
      // call service
      const response = await SuratKeluarService.readById(+id);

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
        `attachment; filename="surat-keluar.zip"`
      );

      const archive = archiver("zip", { zlib: { level: 9 } });
      archive.pipe(res);

      for (const filename of dokumens) {
        const { buffer, originalName } = FileService.downloadDecryptedFile(
          "surat-keluar",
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
