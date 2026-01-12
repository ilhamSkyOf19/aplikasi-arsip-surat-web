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

export class SuratMasukController {
  // create
  static async create(
    req: Request<{}, {}, Omit<SuratMasukCreateRequestType, "dokumen">>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // validation
      const { data: body } = validation<
        Omit<SuratMasukCreateRequestType, "dokumen">
      >(SuratMasukValidation.CREATE, req.body);

      // get files
      const files = req.files as Express.Multer.File[];

      // cek files
      if (!files || files.length === 0) {
        return res.status(400).json({
          status: "failed",
          message: "file not found",
          data: null,
        });
      }

      // call service
      const response = await SuratMasukService.create({
        ...body,
        dokumen: files.map((file) => file.filename),
      });

      //   cek response
      if (!response) {
        // delete uploaded file if exists
        if (req.files) {
          await FileService.deleteFileFromRequest(
            files.map((file) => file.path)
          );
        }
        return res.status(400).json({
          status: "failed",
          message: "gagal membuat surat masuk",
          data: null,
        });
      }

      // return response
      return res.status(201).json({
        status: "success",
        message: "surat masuk created successfully",
        data: response,
      });
    } catch (error) {
      // delete file if exists
      if (req.files) {
        const files = req.files as Express.Multer.File[];
        // delete file
        await FileService.deleteFileFromRequest(files.map((file) => file.path));
      }

      // call next with error
      console.log(error);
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

  // update by id
  static async updateById(
    req: Request<{ id: string }, {}, SuratMasukUpdateRequestType>,
    res: Response<ResponseType<SuratMasukResponseType | null>>,
    next: NextFunction
  ) {
    try {
      // get id from params
      const id = req.params.id ?? "";

      // initial files
      const files = req.files as Express.Multer.File[];

      // get surat masuk
      const findSuratMasuk = await SuratMasukService.readById(+id);

      // cek find surat masuk
      if (!findSuratMasuk) {
        // delete uploaded file if exists
        if (req.files) {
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

      //  // validation
      const { data: body } = validation<
        Omit<SuratMasukUpdateRequestType, "dokumen">
      >(SuratMasukValidation.UPDATE, req.body);

      // call service
      const response = await SuratMasukService.updateById({
        id: +id,
        req: {
          ...body,
          dokumen:
            Array.isArray(files) && files.length > 0
              ? files.map((file) => file.filename)
              : undefined,
        },
      });

      if (!response) {
        // delete uploaded file if exists
        if (req.files) {
          await FileService.deleteFileFromRequest(
            files.map((file) => file.path)
          );
        }
        return res.status(400).json({
          status: "failed",
          message: "gagal update surat masuk",
          data: null,
        });
      }

      if (files.length > 0) {
        // delete old file
        await FileService.deleteFileFromPath(
          "surat-masuk",
          findSuratMasuk.dokumen
        );
      }

      // return
      return res.status(200).json({
        status: "success",
        message: "berhasil update surat masuk",
        data: response,
      });
    } catch (error) {
      // delete file if exists
      if (req.files) {
        const files = req.files as Express.Multer.File[];
        // delete file
        await FileService.deleteFileFromRequest(files.map((file) => file.path));
      }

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
}
