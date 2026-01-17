import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBlog } from "@/lib/api";

export function useDeleteBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
}
