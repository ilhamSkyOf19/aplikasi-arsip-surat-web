import prisma from "../lib/prismaClient";
import {
  SuratKeluarCreateRequestType,
  SuratKeluarResponseType,
  SuratKeluarUpdateRequestType,
  SuratKeluarWithPaginationResponseType,
  toSuratKeluarResponseType,
} from "../models/suratkeluar-model";
import { FilterData } from "../types/types";
import { getEndOfToday, getStartOfToday } from "../utils/utils";

export class SuratKeluarService {
  // create
  static async create(
    req: SuratKeluarCreateRequestType
  ): Promise<SuratKeluarResponseType | null> {
    // call model
    const response = await prisma.suratKeluar.create({
      data: req,
    });

    // cek
    if (!response) return null;

    return toSuratKeluarResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }

  //   read all data by filter
  static async readAll({
    from,
    search,
    to,
    page = "1",
  }: FilterData): Promise<SuratKeluarWithPaginationResponseType | null> {
    const pageSize = 5;
    const currentPage = +page < 1 ? 1 : +page;

    // filter reusable
    const whereCondition = {
      AND: [
        search
          ? {
              OR: [
                { nomorSurat: { contains: search } },
                { perihal: { contains: search } },
                { penerima: { contains: search } },
              ],
            }
          : {},

        {
          tanggalKeluar: {
            gte: from ? new Date(from) : getStartOfToday(),
            lte: to ? new Date(to) : getEndOfToday(),
          },
        },
      ],
    };

    // total data
    const totalData = await prisma.suratKeluar.count({
      where: whereCondition,
    });

    // get total page
    const totalPage = Math.ceil(totalData / pageSize);

    // ambil data per halaman
    const response = await prisma.suratKeluar.findMany({
      where: whereCondition,
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      orderBy: { tanggalKeluar: "desc" },
    });

    return {
      data: response.map((item) =>
        toSuratKeluarResponseType({
          ...item,
          dokumen: item.dokumen as string[],
        })
      ),
      meta: {
        currentPage,
        totalData,
        totalPage,
        pageSize,
      },
    };
  }

  // read by id
  static async readById(id: number): Promise<SuratKeluarResponseType | null> {
    // call model
    const response = await prisma.suratKeluar.findUnique({
      where: {
        id,
      },
    });

    // cek
    if (!response) return null;

    return toSuratKeluarResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }

  // update
  static async updateById({
    id,
    req,
  }: {
    id: number;
    req: SuratKeluarUpdateRequestType;
  }): Promise<SuratKeluarResponseType | null> {
    // call model
    const response = await prisma.suratKeluar.update({
      where: {
        id,
      },
      data: {
        nomorSurat: req.nomorSurat,
        penerima: req.penerima,
        perihal: req.perihal,
        tanggalKeluar: req.tanggalKeluar,
        dokumen: req.dokumen,
      },
    });

    return toSuratKeluarResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }

  // read total data
  static async totaData(req: {
    month?: number;
    year?: number;
  }): Promise<number> {
    // get now
    const now = new Date();

    // get year
    const year =
      typeof req.year === "number" && !isNaN(req.year)
        ? req.year
        : now.getFullYear();

    // get month
    const month =
      typeof req.month === "number" && !isNaN(req.month)
        ? req.month
        : now.getMonth() + 1; // karena JS month 0-based

    const startDate = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endDate = new Date(year, month, 1, 0, 0, 0, 0);

    // call model
    const response = await prisma.suratKeluar.count({
      where: {
        tanggalKeluar: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    return response;
  }

  // update status
  static async updateStatusById(req: {
    id: number;
    status: "BARU" | "SELESAI";
  }): Promise<SuratKeluarResponseType | null> {
    // call model
    const response = await prisma.suratKeluar.update({
      where: {
        id: req.id,
      },
      data: {
        status: req.status,
      },
    });

    return toSuratKeluarResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }

  // delete data
  static async deleteById(id: number): Promise<SuratKeluarResponseType | null> {
    // call model
    const response = await prisma.suratKeluar.delete({ where: { id } });

    // cek response
    if (!response) return null;

    return toSuratKeluarResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }
}
