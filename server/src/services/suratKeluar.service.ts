import prisma from "../lib/prismaClient";
import {
  SuratKeluarCreateRequestType,
  SuratKeluarResponseType,
  SuratKeluarUpdateRequestType,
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
  }: FilterData): Promise<SuratKeluarResponseType[] | null> {
    // page
    const page = 1;

    // page size
    const pageSize = 6;

    // call model
    const response = await prisma.suratKeluar.findMany({
      where: {
        AND: [
          // keyword search di 3 field, optional
          search
            ? {
                OR: [
                  { nomorSurat: { contains: search } },
                  { perihal: { contains: search } },
                  { penerima: { contains: search } },
                ],
              }
            : {},

          // filter tanggal, optional
          {
            tanggalKeluar: {
              gte: from ? new Date(from) : getStartOfToday(),
              lte: to ? new Date(to) : getEndOfToday(),
            },
          },
        ],
      },
      // skip: (page - 1) * pageSize, // skip 10 data pertama
      // take: pageSize,
      orderBy: { tanggalKeluar: "desc" },
    });

    // cek
    if (!response) return null;

    // return
    return response.map((response) =>
      toSuratKeluarResponseType({
        ...response,
        dokumen: response.dokumen as string[],
      })
    );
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
