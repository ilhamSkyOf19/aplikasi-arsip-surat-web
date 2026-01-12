import { useQueryClient } from "@tanstack/react-query";
import handleDelete from "../utils/sweetalert/delete";

export const useDeleteSuratMasuk = () => {
  const queryClient = useQueryClient();

  const deleteWithRefresh = async (id: number) => {
    const response = await handleDelete(id);

    if (!response) return null;

    // invalidate setelah delete berhasil
    queryClient.invalidateQueries({
      queryKey: ["suratMasuk"],
    });

    return response;
  };

  return {
    deleteWithRefresh,
  };
};
