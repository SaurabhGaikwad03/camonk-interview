type Props = {
  onClick: () => void;
};

export default function AddBlogButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-6 right-6
        h-14 w-14
        rounded-full
        bg-blue-600
        text-white
        text-3xl
        flex items-center justify-center
        shadow-lg
        hover:bg-blue-700
        hover:scale-105
        transition
      "
      title="Add New Blog"
    >
      +
    </button>
  );
}
