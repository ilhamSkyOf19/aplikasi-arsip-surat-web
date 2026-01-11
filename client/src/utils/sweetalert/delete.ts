import Swal from "sweetalert2";

const handleDelete = async (id: number) => {
  const result = await Swal.fire({
    title: "Yakin ingin menghapus?",
    text: "Data yang dihapus tidak bisa dikembalikan!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya, hapus",
    cancelButtonText: "Batal",
    confirmButtonColor: "#d33",
    width: 400,
  });

  // Jika user klik Batal
  if (!result.isConfirmed) return;

  try {
    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Data berhasil dihapus",
      timer: 1500,
      width: 400,
      showConfirmButton: false,
    });

    console.log("hapus id", id);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal",
      text: "Data gagal dihapus",
    });
  }
};

export default handleDelete;
