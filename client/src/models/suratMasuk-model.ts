export type SuratMasukType = {
  id: number;
  nomorSurat: string;
  tanggalMasuk: Date;
  perihal: string;
  pengirim: string;
  status: "BARU" | "SELESAI";
  dokumen: File[];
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

// response
export type SuratMasukResponseType = Omit<SuratMasukType, "dokumen"> & {
  dokumen: string[];
};
