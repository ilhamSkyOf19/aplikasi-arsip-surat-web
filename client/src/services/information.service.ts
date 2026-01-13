import api from "../libs/axios";
import type { ResponseType } from "../types/responseType";
import type { suratCountRequestType, totalSuratResponse } from "../types/types";

export class InformationService {
  // get total surat
  static async totalSurat({
    month,
    year,
  }: suratCountRequestType): Promise<ResponseType<totalSuratResponse | null>> {
    // call api
    const response = await api
      .get("/information/read-total", {
        params: {
          month,
          year,
        },
      })
      .then((res) => res.data);

    // return
    return response;
  }
}
