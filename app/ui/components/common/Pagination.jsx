import {
  FaAnglesRight,
  FaAngleRight,
  FaAngleLeft,
  FaAnglesLeft,
} from "react-icons/fa6";
import clsx from "clsx";

export default function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
  totalItems,
  startIndex,
  endIndex,
}) {
  if (totalPages <= 1) return null;

  // تولید شماره صفحات (حداکثر ۵ صفحه برای جلوگیری از شلوغی)
  const maxPageNumbers = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxPageNumbers / 2));
  let endPage = startPage + maxPageNumbers - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - maxPageNumbers + 1);
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
   
    <div className="flex flex-col items-center mt-10 mb-4 gap-4">
      <ul className="flex items-center gap-1 sm:gap-2">
        {/* First Page & Prev Page Buttons (Hidden on first page) */}
        {currentPage > 1 && (
          <>
            <li>
              <button
                onClick={() => setCurrentPage(1)}
                className={clsx(
                  "flex items-center justify-center py-2 px-2 text-xs md:text-sm lg:text-base",
                  "rounded-lg text-gray-400 bg-white shadow-[0_4px_10px_2px_#ddd] hover:bg-[var(--main-red)]",
                  " cursor-pointer hover:text-white transition-colors"
                )}
              >
                <FaAnglesRight size={14} />
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className={clsx(
                  "flex items-center justify-center py-2 px-2 text-xs md:text-sm lg:text-base",
                  "rounded-lg text-gray-400 bg-white shadow-[0_4px_10px_2px_#ddd] hover:bg-[var(--main-red)]",
                  "cursor-pointer hover:text-white transition-colors"
                )}
              >
                <FaAngleRight size={14} />
              </button>
            </li>
          </>
        )}

        {/* Page Numbers */}
        {pageNumbers.map((number) => (
          <li key={number}>
            <button
              onClick={() => setCurrentPage(number)}
              className={clsx(
                "flex items-center justify-center py-0.5 px-3 rounded-lg",
                "cursor-pointer text-xs md:text-sm lg:text-base transition-colors",
                currentPage === number
                  ? "bg-[var(--main-red)] text-white shadow-[0_10px_10px_-5px_#f24]"
                  : "text-gray-400 bg-white hover:bg-[var(--main-red)] shadow-[0_4px_10px_2px_#ddd] hover:text-white"
              )}
            >
              {number}
            </button>
          </li>
        ))}

        {/* Next Page & Last Page Buttons (Hidden on last page) */}
        {currentPage < totalPages && (
          <>
            <li>
              <button
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className={clsx(
                  "flex items-center justify-center py-2 px-2 text-xs md:text-sm lg:text-base",
                  "rounded-lg text-gray-400 bg-white shadow-[0_4px_10px_2px_#ddd] hover:bg-[var(--main-red)]",
                  "cursor-pointer hover:text-white transition-colors"
                )}
              >
                <FaAngleLeft size={14} />
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentPage(totalPages)}
                className={clsx(
                  "flex items-center justify-center py-2 px-2 text-xs md:text-sm lg:text-base",
                  "rounded-lg text-gray-400 bg-white shadow-[0_4px_10px_2px_#ddd] hover:bg-[var(--main-red)]",
                  "cursor-pointer hover:text-white transition-colors"
                )}
              >
                <FaAnglesLeft size={14} />
              </button>
            </li>
          </>
        )}
      </ul>

      {/* Summary Text */}
      <div className="text-center text-gray-500 text-xs sm:text-sm">
        نمایش {startIndex + 1} تا {endIndex} از {totalItems} ({totalPages} صفحه)
      </div>
    </div>
  );
}
