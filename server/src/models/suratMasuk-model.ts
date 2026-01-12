export type SuratMasukType = {
  id: number;
  nomorSurat: string;
  tanggalMasuk: Date;
  perihal: string;
  pengirim: string;
  status: "BARU" | "SELESAI";
  dokumen: string[];
  createdAt: Date;
  updatedAt: Date;
};

// create request
export type SuratMasukCreateRequestType = Pick<
  SuratMasukType,
  "nomorSurat" | "perihal" | "pengirim" | "dokumen"
> & {
  tanggalMasuk: string;
};

// update
export type SuratMasukUpdateRequestType = Partial<SuratMasukCreateRequestType>;

// response
export type SuratMasukResponseType = SuratMasukType;

// response with pagination
export type SuratMasukWithPaginationResponseType = {
  data: SuratMasukResponseType[];
  meta: {
    currentPage: number;
    totalPage: number;
    totalData: number;
    pageSize: number;
  };
};

// to response
export const toSuratMasukResponseType = (
  response: SuratMasukType
): SuratMasukResponseType => {
  return {
    id: response.id,
    nomorSurat: response.nomorSurat,
    perihal: response.perihal,
    tanggalMasuk: response.tanggalMasuk,
    pengirim: response.pengirim,
    status: response.status,
    dokumen: response.dokumen,
    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
};
