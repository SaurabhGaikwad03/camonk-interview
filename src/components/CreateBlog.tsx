import { useState } from "react";
import { useCreateBlog } from "@/hooks/useCreateBlog";

type Props = {
  onClose: () => void;
};

export default function CreateBlog({ onClose }: Props) {
  const { mutate, isPending } = useCreateBlog();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutate({
      title,
      description,
      content,
      category: category || "General",
      tags: tags ? tags.split(",").map((t) => t.trim()) : [],
      date: new Date().toISOString(),
      coverImage:
        "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
      author: {
        name: "Arjun Mehta",
        role: "Senior Financial Analyst",
        avatar: "https://i.pravatar.cc/100?img=12",
      },
    });

    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-xl p-6 shadow-sm space-y-4"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Create New Blog</h2>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>
      </div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Blog Title"
        className="w-full border rounded-md px-3 py-2"
        required
      />

      <input
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category (e.g. Finance)"
        className="w-full border rounded-md px-3 py-2"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Short Description"
        className="w-full border rounded-md px-3 py-2 h-20"
        required
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Blog Content"
        className="w-full border rounded-md px-3 py-2 h-32"
        required
      />

      <input
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Tags (comma separated)"
        className="w-full border rounded-md px-3 py-2"
      />

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        {isPending ? "Creating..." : "Create Blog"}
      </button>
    </form>
  );
}
