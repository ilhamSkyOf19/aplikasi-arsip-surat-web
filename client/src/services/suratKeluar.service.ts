import api from "../libs/axios";
import type {
  SuratKeluarResponseType,
  SuratKeluarWithPaginationResponseType,
} from "../models/suratKeluar-model";
import type { ResponseType } from "../types/responseType";
import type { FilterData } from "../types/types";

export class SuratKeluarService {
  // read all
  static async readAll({
    from,
    search,
    to,
    page,
  }: FilterData): Promise<
    ResponseType<SuratKeluarWithPaginationResponseType | null>
  > {
    // call api
    const response = await api
      .get("/surat-keluar/read-all", {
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
  ): Promise<ResponseType<SuratKeluarResponseType | null>> {
    // call api
    const response = await api
      .post("/surat-Keluar/create", req)
      .then((res) => res.data);

    // return
    return response;
  }

  // create
  static async update(req: {
    id: number;
    data: FormData;
  }): Promise<ResponseType<SuratKeluarResponseType | null>> {
    // call api
    const response = await api
      .patch(`/surat-Keluar/update/${req.id}`, req.data)
      .then((res) => res.data);

    // return
    return response;
  }

  // read detail
  static async readDetail(
    id: number
  ): Promise<ResponseType<SuratKeluarResponseType | null>> {
    // call api
    const response = await api
      .get(`/surat-Keluar/read-detail/${id}`)
      .then((res) => res.data);

    return response;
  }

  // delete by id
  static async deleteById(
    id: number
  ): Promise<ResponseType<SuratKeluarResponseType | null>> {
    // call api
    const response = await api
      .delete(`/surat-Keluar/delete/${id}`)
      .then((res) => res.data);

    // return response
    return response;
  }

  // update status
  static async updateStatusById(req: {
    id: number;
    status: "BARU" | "SELESAI";
  }): Promise<ResponseType<SuratKeluarResponseType | null>> {
    // call model
    const response = await api
      .patch(`/surat-keluar/update-status/${req.id}`, { status: req.status })
      .then((res) => res.data);

    return response;
  }

  // download
  static async downloadFile(dokumens: string[]) {
    const response = await api.post(
      "/surat-keluar/download",
      { dokumens },
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(response.data);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "surat-keluar.zip");
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }
}
