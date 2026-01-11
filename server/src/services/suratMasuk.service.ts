import prisma from "../lib/prismaClient";
import {
  FilterData,
  SuratMasukCreateRequestType,
  SuratMasukResponseType,
  toSuratMasukResponseType,
} from "../models/suratMasuk-model";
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
  }: FilterData): Promise<SuratMasukResponseType[] | null> {
    // page
    const page = 1;

    // page size
    const pageSize = 6;

    // call model
    const response = await prisma.suratMasuk.findMany({
      where: {
        AND: [
          // keyword search di 3 field, optional
          search
            ? {
                OR: [
                  { nomorSurat: { contains: search } },
                  { perihal: { contains: search } },
                  { pengirim: { contains: search } },
                ],
              }
            : {},

          // filter tanggal, optional
          {
            tanggalMasuk: {
              gte: from ? new Date(from) : getStartOfToday(),
              lte: to ? new Date(to) : getEndOfToday(),
            },
          },
        ],
      },
      skip: (page - 1) * pageSize, // skip 10 data pertama
      take: pageSize,
      orderBy: { tanggalMasuk: "desc" },
    });

    // cek
    if (!response) return null;

    // return
    return response.map((response) =>
      toSuratMasukResponseType({
        ...response,
        dokumen: response.dokumen as string[],
      })
    );
  }
}
