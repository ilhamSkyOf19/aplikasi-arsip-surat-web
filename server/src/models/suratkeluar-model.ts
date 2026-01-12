export type SuratKeluarType = {
  id: number;
  nomorSurat: string;
  tanggalKeluar: Date;
  perihal: string;
  penerima: string;
  status: "BARU" | "SELESAI";
  dokumen: string[];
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
export type SuratKeluarResponseType = SuratKeluarType;

// to response
export const toSuratKeluarResponseType = (
  response: SuratKeluarType
): SuratKeluarResponseType => {
  return {
    id: response.id,
    nomorSurat: response.nomorSurat,
    perihal: response.perihal,
    tanggalKeluar: response.tanggalKeluar,
    penerima: response.penerima,
    status: response.status,
    dokumen: response.dokumen,
    createdAt: response.createdAt,
    updatedAt: response.updatedAt,
  };
};
