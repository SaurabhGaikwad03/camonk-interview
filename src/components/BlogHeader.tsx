type Props = {
  onAddBlog: () => void;
};

export default function BlogHeader({ onAddBlog }: Props) {
  return (
    <section className="bg-white py-12 border-b">
      <div className="max-w-3xl mx-auto text-center px-6">
        <h1 className="text-4xl font-bold mb-3">CA Monk Blog</h1>
        <p className="text-gray-600">
          Stay updated with the latest trends in finance, accounting, and career
          growth
        </p>
      </div>
      <button
        onClick={onAddBlog}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 text-white text-3xl flex items-center justify-center shadow-lg hover:bg-blue-700"
      >
        +
      </button>
    </section>
  );
}
