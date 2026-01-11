export type SuratMasukType = {
  id: number;
  nomorSurat: string;
  tanggalKirim: Date;
  perihal: string;
  tujuan: string;
  status: "BARU" | "SELESAI";
  dokumen: File[];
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
export type SuratMasukResponseType = Omit<SuratMasukType, "dokumen"> & {
  dokumen: string[];
};

// filter
export type FilterData = {
  from?: string;
  to?: string;
  search?: string;
};
