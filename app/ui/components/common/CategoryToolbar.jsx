import React from "react";
import { FaSortAmountDown, FaAngleDown } from "react-icons/fa";
import { MdViewModule } from "react-icons/md";
import clsx from "clsx";

// Map for displaying sort options text in mobile
const sortOptionsText = {
  default: "پیش‌فرض",
  newest: "جدیدترین",
  cheapest: "ارزان‌ترین",
  expensive: "گران‌ترین",
  most_viewed: "پربازدیدترین",
  best_selling: "پرفروش‌ترین",
  name: "نام کالا (الفبا)",
};

export default function CategoryToolbar({
  sortType,
  setSortType,
  itemsPerPage,
  setItemsPerPage,
  setCurrentPage,
}) {
  //handlers for changing amounts
  const handleSortChange = (e) => {
    setSortType(e.target.value);
    setCurrentPage(1); // reset to the first page with a change of sort
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1); // reset to the first page by changing the number of products per page
  };

  return (
    <div
      className={clsx(
        "flex flex-wrap flex-col items-start sm:flex-row justify-between lg:justify-end sm:items-center ",
        " gap-2 lg:gap-4 mb-4 w-full lg:flex-row-reverse"
      )}
    >
      {/* Items Per Page Selector */}
      <div
        className={clsx(
          "relative flex items-center text-black gap-2 px-2 py-2 lg:px-4 lg:py-3",
          "w-56 lg:border-0 border-2 border-gray-200",
          "flex-grow lg:flex-grow-0 lg:w-1/4 lg:bg-white rounded-xl lg:rounded-2xl ",
          "!shadow-[0_0_2em_rgba(0,0,0,.1)] lg:overflow-visible overflow-hidden"
        )}
      >
        <div className="text-xs lg:text-xs flex gap-1 items-center pointer-events-none">
          <p className="hidden lg:block whitespace-nowrap">
            نمایش در این صفحه:
          </p>
          <MdViewModule size={15} className="block lg:hidden" />
          <p className="block lg:hidden whitespace-nowrap">تعداد:</p>
        </div>

        <select
          value={itemsPerPage}
          onChange={handleItemsPerPageChange}
          className="block lg:hidden absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        >
          <option value={24}>24</option>
          <option value={50}>50</option>
          <option value={75}>75</option>
          <option value={100}>100</option>
        </select>
        <div
          className={clsx(
            "flex lg:hidden flex-grow justify-end items-center gap-1",
            "pointer-events-none text-gray-500 font-bold text-xs"
          )}
        >
          <span>{itemsPerPage}</span>
          <FaAngleDown size={10} className="text-gray-400" />
        </div>

        <div className="hidden lg:block relative w-3/5">
          <select
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className={clsx(
              "appearance-none text-sm font-medium text-gray-700 outline-none outline-gray-300 p-2 cursor-pointer w-full",
              "hover:bg-gray-50 transition-colors rounded-lg border-2 border-gray-300"
            )}
          >
            <option value={24}>24</option>
            <option value={50}>50</option>
            <option value={75}>75</option>
            <option value={100}>100</option>
          </select>
          <FaAngleDown
            size={12}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>

      {/* Sort Selector */}
      <div
        className={clsx(
          "relative flex items-center text-black gap-1 lg:gap-2 px-2 py-2 lg:px-4 lg:py-3",
          "lg:border-0 border-2 border-gray-200 flex-grow lg:flex-grow-0",
          "w-68 lg:w-2/5 lg:bg-white rounded-xl lg:rounded-2xl ",
          "!shadow-[0_0_2em_rgba(0,0,0,.1)] lg:overflow-visible overflow-hidden"
        )}
      >
        <div className="text-xs lg:text-xs flex gap-1 items-center pointer-events-none">
          <p className="hidden lg:block whitespace-nowrap">
            {" "}
            مرتب کردن بر اساس:
          </p>
          <FaSortAmountDown size={15} className="block lg:hidden" />
          <p className="block lg:hidden whitespace-nowrap">مرتب سازی:</p>
        </div>

        <select
          value={sortType}
          onChange={handleSortChange}
          className="block lg:hidden absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        >
          <option value="default">پیش‌فرض</option>
          <option value="newest">جدیدترین</option>
          <option value="cheapest">ارزان‌ترین</option>
          <option value="expensive">گران‌ترین</option>
          <option value="most_viewed">پربازدیدترین</option>
          <option value="best_selling">پرفروش‌ترین</option>
          <option value="name">نام کالا (الفبا)</option>
        </select>
        <div
          className={clsx(
            "flex lg:hidden flex-grow justify-end items-center gap-1 pointer-events-none",
            "text-gray-500 font-bold text-[10px] sm:text-xs truncate"
          )}
        >
          <span className="truncate">{sortOptionsText[sortType]}</span>
          <FaAngleDown size={10} className="text-gray-400 flex-shrink-0" />
        </div>

        <div className="hidden lg:block relative lg:w-3/4">
          <select
            value={sortType}
            onChange={handleSortChange}
            className={clsx(
              "appearance-none text-xs font-medium text-gray-700 outline-none outline-gray-300 p-2 cursor-pointer w-full",
              "hover:bg-gray-50 transition-colors rounded-lg border-2 border-gray-300"
            )}
          >
            <option value="default">پیش‌فرض</option>
            <option value="newest">جدیدترین</option>
            <option value="cheapest">ارزان‌ترین</option>
            <option value="expensive">گران‌ترین</option>
            <option value="most_viewed">پربازدیدترین</option>
            <option value="best_selling">پرفروش‌ترین</option>
            <option value="name">نام کالا (الفبا)</option>
          </select>
          <FaAngleDown
            size={12}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
