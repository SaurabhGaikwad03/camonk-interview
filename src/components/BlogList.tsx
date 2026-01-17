import { useBlogs } from "@/hooks/useBlogs";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type Props = {
  onSelect: (id: number) => void;
  selectedId: number | null;
};

export default function BlogList({ onSelect, selectedId }: Props) {
  const { data, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-28 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-red-500">Failed to load blogs</p>;
  }

  return (
    <div className="space-y-4">
      {data.map((blog: any) => {
        const isSelected = selectedId === blog.id;

        return (
          <Card
            key={blog.id}
            onClick={() => onSelect(blog.id)}
            className={`cursor-pointer transition-all border rounded-xl hover:shadow-md ${
              isSelected
                ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50"
                : "bg-white"
            }`}
          >
            <CardHeader className="pb-2 space-y-1">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="uppercase tracking-wide text-blue-600 font-medium">
                  {Array.isArray(blog.category)
                    ? blog.category[0]
                    : blog.category || "General"}
                </span>

                <span>
                  {blog.date ? new Date(blog.date).toLocaleDateString() : "—"}
                </span>
              </div>

              <CardTitle className="text-sm font-semibold leading-snug text-gray-900 line-clamp-2">
                {blog.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-0">
              <p className="text-sm text-gray-600 line-clamp-2">
                {blog.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
