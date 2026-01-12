import prisma from "../lib/prismaClient";
import {
  SuratMasukCreateRequestType,
  SuratMasukResponseType,
  SuratMasukUpdateRequestType,
  toSuratMasukResponseType,
} from "../models/suratMasuk-model";
import { FilterData } from "../types/types";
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
