"use client";
import { useState } from "react";
import CategoryToolbar from "./CategoryToolbar";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

export default function PaginatedProductGrid({ products, emptyMessage }) {
  const [sortType, setSortType] = useState("default");
  const [itemsPerPage, setItemsPerPage] = useState(24);
  const [currentPage, setCurrentPage] = useState(1);

  let processedProducts = [...products];

  //sorting logic
  switch (sortType) {
    case "newest":
      processedProducts.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      break;
    case "cheapest":
      processedProducts.sort((a, b) => (a.price || 0) - (b.price || 0));
      break;
    case "expensive":
      processedProducts.sort((a, b) => (b.price || 0) - (a.price || 0));
      break;
    case "most_viewed":
      processedProducts.sort((a, b) => (b.stats?.views || 0) - (a.stats?.views || 0));
      break;
    case "best_selling":
      processedProducts.sort((a, b) => (b.stats?.salesCount || 0) - (a.stats?.salesCount || 0));
      break;
    case "name":
      processedProducts.sort((a, b) => (a.titleFa || "").localeCompare(b.titleFa || "", "fa"));
      break;
    default:
      break;
  }

  //pagination logic
  const totalItems = processedProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1);
  }

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const displayedProducts = processedProducts.slice(startIndex, endIndex);

  return (
    <>
      {totalItems > 1 && (
        <CategoryToolbar
          sortType={sortType}
          setSortType={setSortType}
          itemsPerPage={itemsPerPage}
          setItemsPerPage={setItemsPerPage}
          setCurrentPage={setCurrentPage}
        />
      )}

      <div className="w-full lg:bg-white lg:shadow-[0_0_2em_rgba(0,0,0,.04)] lg:rounded-2xl lg:p-4 bg-transparent">
        {displayedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
            <p className="text-gray-500 text-lg">{emptyMessage}</p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 md:gap-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} size="large" />
            ))}
          </div>
        )}
      </div>

      {/* Pagination UI */}
      {totalPages > 1 ? (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={endIndex}
        />
      ) : (
        <div className="text-center text-gray-500 text-xs sm:text-sm mt-4">
          نمایش {startIndex + 1} تا {endIndex} از {totalItems} ({totalPages} صفحه)
        </div>
      )}
    </>
  );
}
