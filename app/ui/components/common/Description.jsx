export default function Description({ category }) {
  if (!category || !category.description) return null;

  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-4 lg:pt-6 lg:px-10 pb-20 lg:bg-transparent bg-white">
      <div className="bg-white p-5 lg:p-8 rounded-2xl !shadow-[0_0_2em_rgba(0,0,0,.1)]">
        <h2 className="text-base lg:text-lg font-bold text-gray-800 mb-4 border-b pb-2">
          {category.title}
        </h2>

        {/* HTML render */}
        <div
          className="text-sm text-gray-600 leading-loose text-justify html-content-container"
          dangerouslySetInnerHTML={{ __html: category.description }}
        />
      </div>
    </div>
  );
}
