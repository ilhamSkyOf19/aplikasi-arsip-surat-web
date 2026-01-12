import api from "../libs/axios";
import type {
  SuratMasukResponseType,
  SuratMasukWithPaginationResponseType,
} from "../models/suratMasuk-model";
import type { ResponseType } from "../types/responseType";
import type { FilterData } from "../types/types";

export class SuratMasukService {
  // read all
  static async readAll({
    from,
    search,
    to,
    page,
  }: FilterData): Promise<
    ResponseType<SuratMasukWithPaginationResponseType | null>
  > {
    // call api
    const response = await api
      .get("/surat-masuk/read-all", {
        params: {
          from,
          to,
          search,
          page,
        },
      })
      .then((res) => res.data);

    // return
    return response;
  }

  // create
  static async create(
    req: FormData
  ): Promise<ResponseType<SuratMasukResponseType | null>> {
    // call api
    const response = await api
      .post("/surat-masuk/create", req)
      .then((res) => res.data);

    // return
    return response;
  }

  // create
  static async update(req: {
    id: number;
    data: FormData;
  }): Promise<ResponseType<SuratMasukResponseType | null>> {
    // call api
    const response = await api
      .patch(`/surat-masuk/update/${req.id}`, req.data)
      .then((res) => res.data);

    // return
    return response;
  }

  // read detail
  static async readDetail(
    id: number
  ): Promise<ResponseType<SuratMasukResponseType | null>> {
    // call api
    const response = await api
      .get(`/surat-masuk/read-detail/${id}`)
      .then((res) => res.data);

    return response;
  }

  // delete by id
  static async deleteById(
    id: number
  ): Promise<ResponseType<SuratMasukResponseType | null>> {
    // call api
    const response = await api
      .delete(`/surat-masuk/delete/${id}`)
      .then((res) => res.data);

    // return response
    return response;
  }
}
