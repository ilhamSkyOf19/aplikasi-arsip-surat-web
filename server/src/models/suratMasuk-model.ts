export type SuratMasukType = {
  id: number;
  nomorSurat: string;
  tanggalKirim: Date;
  perihal: string;
  tujuan: string;
  status: "BARU" | "SELESAI";
  dokumen: string[];
  createdAt: Date;
  updatedAt: Date;
};

// create request
export type SuratMasukCreateRequestType = Pick<
  SuratMasukType,
  "nomorSurat" | "perihal" | "tujuan" | "dokumen"
> & {
  tanggalKirim: string;
};

// response
export type SuratMasukResponseType = SuratMasukType;

// to response
export const toSuratMasukResponseType = (
  response: SuratMasukType
): SuratMasukResponseType => {
  return {
    id: response.id,
    nomorSurat: response.nomorSurat,
    perihal: response.perihal,
    tanggalKirim: response.tanggalKirim,
    tujuan: response.tujuan,
    status: response.status,
    dokumen: response.dokumen,
    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
};

// filter
export type FilterData = {
  from?: string;
  to?: string;
  search?: string;
};
