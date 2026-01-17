import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/lib/api";

export function useBlog(id: number | null) {
  return useQuery({
    queryKey: ["blog", id],
    queryFn: () => fetchBlogById(id as number),
    enabled: !!id,
  });
}
