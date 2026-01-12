export type SuratKeluarType = {
  id: number;
  nomorSurat: string;
  tanggalKeluar: Date;
  perihal: string;
  penerima: string;
  status: "BARU" | "SELESAI";
  dokumen: File[];
  createdAt: Date;
  updatedAt: Date;
};

// create request
export type SuratKeluarCreateRequestType = Pick<
  SuratKeluarType,
  "nomorSurat" | "perihal" | "penerima" | "dokumen"
> & {
  tanggalKeluar: string;
};

// update
export type SuratKeluarUpdateRequestType =
  Partial<SuratKeluarCreateRequestType>;

// response
export type SuratKeluarResponseType = Omit<SuratKeluarType, "dokumen"> & {
  dokumen: string[];
};

// response with pagination
export type SuratKeluarWithPaginationResponseType = {
  data: SuratKeluarResponseType[];
  meta: {
    currentPage: number;
    totalPage: number;
    totalData: number;
    pageSize: number;
  };
};
