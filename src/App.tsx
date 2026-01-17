import { useState } from "react";
import BlogList from "@/components/BlogList";
import BlogDetail from "@/components/BlogDetail";
import Header from "@/components/Header";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import AddBlogButton from "@/components/AddBlogButton";
import CreateBlog from "@/components/CreateBlog";

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <BlogHeader onAddBlog={() => setIsCreating(true)} />

      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className="lg:col-span-1">
            <h2 className="text-lg font-semibold mb-4">Latest Articles</h2>

            <BlogList
              onSelect={setSelectedBlogId}
              selectedId={selectedBlogId}
            />
          </aside>

          <div className="md:col-span-2">
            {isCreating ? (
              <CreateBlog onClose={() => setIsCreating(false)} />
            ) : selectedBlogId ? (
              <BlogDetail
                blogId={selectedBlogId}
                onDeleted={() => setSelectedBlogId(null)}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                Select a blog to view details
              </div>
            )}
          </div>
        </div>
        <Footer />
        <AddBlogButton onClick={() => setIsCreating(true)} />
      </main>
    </div>
  );
}

export default App;
