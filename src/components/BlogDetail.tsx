import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/lib/api";
import { useDeleteBlog } from "@/hooks/useDeleteBlog";

type Props = {
  blogId: number | null;
  onDeleted: () => void;
};

export default function BlogDetail({ blogId, onDeleted }: Props) {
  const { mutate: deleteBlog, isPending } = useDeleteBlog();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => fetchBlogById(blogId as number),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="bg-white rounded-lg p-6 text-center text-gray-400">
        Select a blog to read
      </div>
    );
  }

  if (isLoading) {
    return <div className="bg-white rounded-lg p-6">Loading...</div>;
  }

  if (isError || !data) {
    return (
      <div className="bg-white rounded-lg p-6 text-red-500">
        Failed to load blog
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/#${blogId}`;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Article link copied!");
    } catch {
      alert("Failed to copy link");
    }
  };

  const readTime = Math.max(1, Math.ceil((data.content?.length || 0) / 800));

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      {data.coverImage && (
        <img
          src={data.coverImage}
          alt={data.title}
          className="w-full h-56 md:h-80 object-cover"
        />
      )}

      <div className="p-4 md:p-8 space-y-6">
        <p className="text-sm text-blue-600 font-medium">
          {Array.isArray(data.category)
            ? data.category.join(" · ")
            : data.category || "General"}{" "}
          · {data.date ? new Date(data.date).toDateString() : "—"}
        </p>

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          {data.title}
        </h1>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
        >
          Share Article
        </button>

        <div className="my-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border rounded-lg p-4 text-center bg-gray-50">
          <div>
            <p className="text-xs text-gray-500 uppercase">Category</p>
            <p className="font-semibold text-gray-900">
              {Array.isArray(data.category)
                ? data.category.join(" & ")
                : data.category || "General"}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase">Read Time</p>
            <p className="font-semibold text-gray-900">{readTime} min read</p>
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase">Date</p>
            <p className="font-semibold text-gray-900">
              {data.date ? new Date(data.date).toLocaleDateString() : "—"}
            </p>
          </div>
        </div>

        <div className="my-10 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 p-6 md:p-8 relative">
          <span className="absolute -top-4 left-6 text-5xl text-blue-300 select-none">
            “
          </span>

          <p className="text-gray-800 italic text-base md:text-lg leading-relaxed">
            The accountant of the future will be a strategic advisor, not just a
            number cruncher.
          </p>

          <div className="mt-4 text-sm text-gray-500 font-medium">
            — Industry Insight
          </div>
        </div>

        <div className="text-gray-700 whitespace-pre-line leading-relaxed text-sm md:text-base">
          {data.content}
        </div>

        <div className="mt-8 pt-6 border-t flex items-center gap-3">
          <img
            src={data?.author?.avatar || "https://i.pravatar.cc/150?img=12"}
            alt={data?.author?.name || "CA Monk Editorial Team"}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">
              {data?.author?.name || "CA Monk Editorial Team"}
            </p>
            <p className="text-sm text-gray-500">
              {data?.author?.role || "Content Team"}
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            deleteBlog(blogId, {
              onSuccess: onDeleted,
            })
          }
          className="text-red-600 hover:underline"
        >
          {isPending ? "Deleting..." : "Delete Blog"}
        </button>
      </div>
    </div>
  );
}
