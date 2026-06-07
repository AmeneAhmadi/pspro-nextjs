import Link from "next/link";
import { FaAngleLeft } from "react-icons/fa";
import clsx from "clsx";

export default function CategoryBreadcrumb({
  categoryPath,
  currentSlug,
  isSearch = false,
  customTitle,
}) {
  // home link
  const HomeLink = (
    <Link
      href="/"
      className="text-[var(--main-red)] text-xs lg:font-bold hover:text-red-800 transition-colors"
    >
      فروشگاه اینترنتی pspro
    </Link>
  );

  //check page is a particular page(search or others)
  const staticPageTitle = customTitle || (isSearch ? "جستجو" : null);

  // render for custom pages (like Search, Discounts, etc.)
  if (staticPageTitle) {
    return (
      <div className="flex flex-wrap items-center gap-2 pb-4 text-xs scrollbar-hide">
        {HomeLink}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 lg:text-gray-400 text-xs font-light">
            <FaAngleLeft size={12} />
          </span>
          <span
            className={clsx(
              "text-gray-500 lg:text-gray-400 text-xs hover:text-[var(--light-blue)]",
              "transition-colors cursor-pointer"
            )}
          >
            {staticPageTitle}
          </span>
        </div>
      </div>
    );
  }

  // render for category page
  if (!categoryPath) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 pb-4 text-xs scrollbar-hide">
      {HomeLink}
      {categoryPath.length > 0 ? (
        categoryPath.map((crumb, index) => {
          const isLast = index === categoryPath.length - 1;

          return (
            <div key={crumb.slug} className="flex items-center gap-2">
              <span className="text-gray-500 lg:text-gray-400 text-xs font-light">
                <FaAngleLeft size={12} />
              </span>

              {isLast ? (
                <span className="text-gray-500 lg:text-gray-400 text-xs ">
                  {crumb.title}
                </span>
              ) : (
                <Link
                  href={`/category/${crumb.slug}`}
                  className={clsx(
                    "text-gray-500 lg:text-gray-400 text-xs lg:font-bold ",
                    "hover:text-[var(--light-blue)] transition-colors "
                  )}
                >
                  {crumb.title}
                </Link>
              )}
            </div>
          );
        })
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-xs font-light">
            <FaAngleLeft size={12} />
          </span>
          <span className="text-gray-800 font-bold">{currentSlug}</span>
        </div>
      )}
    </div>
  );
}
