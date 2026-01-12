import Swal from "sweetalert2";
import { SuratMasukService } from "../../services/suratMasuk.service";
import type { ResponseType } from "../../types/responseType";
import type { SuratMasukResponseType } from "../../models/suratMasuk-model";
import type { SuratKeluarResponseType } from "../../models/suratKeluar-model";
import { SuratKeluarService } from "../../services/suratKeluar.service";

export const handleDeleteSuratMasuk = async (
  id: number
): Promise<ResponseType<SuratMasukResponseType | null> | null> => {
  const result = await Swal.fire({
    title: "Yakin ingin menghapus?",
    text: "Data yang dihapus tidak bisa dikembalikan!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#d33",
    width: 400,
    customClass: {
      container: "swal-z",
    },
  });

  // Jika user klik Batal
  if (!result.isConfirmed) return null;

  try {
    // call service
    const response = await SuratMasukService.deleteById(id);

    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Data berhasil dihapus",
      timer: 1500,
      width: 400,
      showConfirmButton: false,
    });

    // return
    return response;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal",
      text: "Data gagal dihapus",
    });

    return null;
  }
};

export const handleDeleteSuratKeluar = async (
  id: number
): Promise<ResponseType<SuratKeluarResponseType | null> | null> => {
  const result = await Swal.fire({
    title: "Yakin ingin menghapus?",
    text: "Data yang dihapus tidak bisa dikembalikan!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#d33",
    width: 400,
    customClass: {
      container: "swal-z",
    },
  });

  // Jika user klik Batal
  if (!result.isConfirmed) return null;

  try {
    // call service
    const response = await SuratKeluarService.deleteById(id);

    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Data berhasil dihapus",
      timer: 1500,
      width: 400,
      showConfirmButton: false,
    });

    // return
    return response;
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal",
      text: "Data gagal dihapus",
    });

    return null;
  }
};
