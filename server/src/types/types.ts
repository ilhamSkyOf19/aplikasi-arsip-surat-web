// filter
export type FilterData = {
  from?: string;
  to?: string;
  search?: string;
  page?: string;
};

// total surat req
export type suratCountRequestType = {
  month?: number;
  year?: number;
};

export type totalSuratResponse = {
  totalSuratMasuk: number;
  totalSuratKeluar: number;
};

// filter data
export type FilterInformation = {
  month: number;
  year: number;
};
