import { NextFunction, Request, Response } from "express";
import {
  FilterData,
  SuratMasukCreateRequestType,
  SuratMasukResponseType,
} from "../models/suratMasuk-model";
import { ResponseType } from "../types/responseTye";
import { validation } from "../validations/validation";
import { SuratMasukValidation } from "../validations/suratMasuk-validation";
import { SuratMasukService } from "../services/suratMasuk.service";
import { FileService } from "../services/file.service";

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

      // call service
      const response = await SuratMasukService.create({
        ...body,
        dokumen: req.file?.filename || "",
      });

      //   cek response
      if (!response) {
        // delete uploaded file if exists
        if (req.file) {
          await FileService.deleteFileFromRequest(req.file.path);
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
      if (req.file) {
        await FileService.deleteFileFromRequest(req.file.path);
      }

      // call next with error
      console.log(error);
      next(error);
    }
  }

  //   read all
  static async readAll(
    req: Request<{}, {}, {}, FilterData>,
    res: Response<ResponseType<SuratMasukResponseType[] | null>>,
    next: NextFunction
  ) {
    try {
      // get query
      const { from, search, to } = req.query;

      // call service
      const response = await SuratMasukService.readAll({ from, search, to });

      //   cek response
      if (!response) {
        return res.status(400).json({
          status: "failed",
          message: "gagal menemukan data",
          data: null,
        });
      }

      return res.status(200).json({
        status: "failed",
        message: "berhasil menemukan data",
        data: response,
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }
}
