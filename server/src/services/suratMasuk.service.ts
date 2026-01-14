import prisma from "../lib/prismaClient";
import {
  SuratMasukCreateRequestType,
  SuratMasukResponseType,
  SuratMasukUpdateRequestType,
  SuratMasukWithPaginationResponseType,
  toSuratMasukResponseType,
} from "../models/suratMasuk-model";
import {
  FilterData,
  suratCountRequestType,
  totalSuratResponse,
} from "../types/types";
import { getEndOfToday, getStartOfToday } from "../utils/utils";

export class SuratMasukService {
  // create
  static async create(
    req: SuratMasukCreateRequestType
  ): Promise<SuratMasukResponseType | null> {
    // call model
    const response = await prisma.suratMasuk.create({
      data: req,
    });

    // cek
    if (!response) return null;

    return toSuratMasukResponseType({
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
  }: FilterData): Promise<SuratMasukWithPaginationResponseType | null> {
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
                { pengirim: { contains: search } },
              ],
            }
          : {},

        {
          tanggalMasuk: {
            gte: from ? new Date(from) : getStartOfToday(),
            lte: to ? new Date(to) : getEndOfToday(),
          },
        },
      ],
    };

    // total data
    const totalData = await prisma.suratMasuk.count({
      where: whereCondition,
    });

    // get total page
    const totalPage = Math.ceil(totalData / pageSize);

    // ambil data per halaman
    const response = await prisma.suratMasuk.findMany({
      where: whereCondition,
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
      orderBy: { tanggalMasuk: "desc" },
    });

    return {
      data: response.map((item) =>
        toSuratMasukResponseType({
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
  static async readById(id: number): Promise<SuratMasukResponseType | null> {
    // call model
    const response = await prisma.suratMasuk.findUnique({
      where: {
        id,
      },
    });

    // cek
    if (!response) return null;

    return toSuratMasukResponseType({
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
    req: SuratMasukUpdateRequestType;
  }): Promise<SuratMasukResponseType | null> {
    // call model
    const response = await prisma.suratMasuk.update({
      where: {
        id,
      },
      data: {
        nomorSurat: req.nomorSurat,
        pengirim: req.pengirim,
        perihal: req.perihal,
        tanggalMasuk: req.tanggalMasuk,
        dokumen: req.dokumen,
      },
    });

    return toSuratMasukResponseType({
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
        : now.getMonth() + 1;

    const startDate = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endDate = new Date(year, month, 1, 0, 0, 0, 0);

    // call model
    const response = await prisma.suratMasuk.count({
      where: {
        tanggalMasuk: {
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
  }): Promise<SuratMasukResponseType | null> {
    // call model
    const response = await prisma.suratMasuk.update({
      where: {
        id: req.id,
      },
      data: {
        status: req.status,
      },
    });

    return toSuratMasukResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }

  // delete data
  static async deleteById(id: number): Promise<SuratMasukResponseType | null> {
    // call model
    const response = await prisma.suratMasuk.delete({ where: { id } });

    // cek response
    if (!response) return null;

    return toSuratMasukResponseType({
      ...response,
      dokumen: response.dokumen as string[],
    });
  }
}
