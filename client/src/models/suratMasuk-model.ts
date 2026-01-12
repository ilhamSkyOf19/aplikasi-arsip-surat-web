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
