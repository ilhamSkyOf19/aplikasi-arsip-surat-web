import { NextFunction, Request, Response } from "express";
import { suratCountRequestType, totalSuratResponse } from "../types/types";
import { ResponseType } from "../types/responseTye";
import { SuratMasukService } from "../services/suratMasuk.service";
import { SuratKeluarService } from "../services/suratKeluar.service";

export class InformationController {
  // get data total surat masuk & keluar
  static async totalSurat(
    req: Request<{}, {}, {}, suratCountRequestType>,
    res: Response<ResponseType<totalSuratResponse | null>>,
    next: NextFunction
  ) {
    try {
      const rawMonth = req.query.month;
      const rawYear = req.query.year;

      const month =
        rawMonth !== undefined && !isNaN(Number(rawMonth))
          ? Number(rawMonth)
          : undefined;

      const year =
        rawYear !== undefined && !isNaN(Number(rawYear))
          ? Number(rawYear)
          : undefined;

      // call service masuk
      const suratMasukCount = await SuratMasukService.totaData({ month, year });
      //   surat keluar count
      const suratKeluarCount = await SuratKeluarService.totaData({
        month,
        year,
      });

      //   return
      return res.status(200).json({
        status: "success",
        message: "berhasil menemukan data",
        data: {
          totalSuratMasuk: suratMasukCount,
          totalSuratKeluar: suratKeluarCount,
        },
      });
    } catch (error) {
      console.log(error);
      next(error);
    }
  }
}
