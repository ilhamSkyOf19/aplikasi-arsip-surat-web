import api from "../libs/axios";
import type {
  FilterData,
  SuratMasukResponseType,
} from "../models/suratMasuk-model";
import type { ResponseType } from "../types/responseType";

export class SuratMasukService {
  // read all
  static async readAll({
    from,
    search,
    to,
  }: FilterData): Promise<ResponseType<SuratMasukResponseType[] | null>> {
    // call api
    const response = await api
      .get("/surat-masuk/read-all", {
        params: {
          from,
          to,
          search,
        },
      })
      .then((res) => res.data);

    // return
    return response;
  }

  // create
  static async create(
    req: FormData
  ): Promise<ResponseType<SuratMasukResponseType[] | null>> {
    // call api
    const response = await api
      .post("/surat-masuk/create", req)
      .then((res) => res.data);

    // return
    return response;
  }
}
