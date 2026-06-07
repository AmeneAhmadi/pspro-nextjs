"use client";
import { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { menuData } from "../data/data";
import { useGetProductsQuery } from "../store/services/apiSlice";
import {
  getFlattenedCategories,
  getCategoryAndChildrenSlugs,
} from "../utils/categoryHelpers";
import clsx from "clsx";
import CategoryBreadcrumb from "../ui/components/common/CategoryBreadcrumb";
import PaginatedProductGrid from "../ui/components/common/PaginatedProductGrid";
import LoadingSpinner from "../ui/components/common/LoadingSpinner";

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  //read params from URL
  const qParam = searchParams.get("q") || "";
  const catParam = searchParams.get("category") || "default";
  const subParam = searchParams.get("sub") === "true";
  const descParam = searchParams.get("desc") === "true";

  //states for managing form before submit
  const [searchQuery, setSearchQuery] = useState(qParam);
  const [selectedCategory, setSelectedCategory] = useState(catParam);
  const [searchInSub, setSearchInSub] = useState(subParam);
  const [searchInDesc, setSearchInDesc] = useState(descParam);

  const flatCategories = getFlattenedCategories(menuData.menuItems);

  //handle form submit and update it
  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedCategory !== "default")
      params.set("category", selectedCategory);
    if (searchInSub && selectedCategory !== "default")
      params.set("sub", "true");
    if (searchInDesc) params.set("desc", "true");

    router.push(`/search?${params.toString()}`);
  };

  // filter products based on URL'search params
  const apiParams = {};
  if (qParam) {
    apiParams.q = qParam;
  }
  if (descParam) {
    apiParams.searchInDesc = true;
  }
  if (catParam !== "default") {
    //if search in category is active, find all slugs in that category
    if (subParam) {
      const allSlugs = getCategoryAndChildrenSlugs(
        menuData.menuItems,
        catParam,
      );
      //send all slugs to API in one array
      apiParams.categorySlugs = allSlugs.join(",");
    } else {
      //else send main slug
      apiParams.categorySlugs = catParam;
    }
  }
  //get data from API
  const {
    data: productsResponse,
    isLoading,
    isError,
    isSuccess,
  } = useGetProductsQuery(apiParams);

  const searchResults = productsResponse?.data || [];

  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-6 lg:px-10 py-4 lg:bg-transparent bg-white">
      <div className="flex flex-col gap-3">
        <CategoryBreadcrumb isSearch={true} searchQuery={qParam} />

        <h1 className="flex items-center gap-2 text-gray-800 lg:font-bold">
          جستجو {qParam && <span>- {qParam}</span>}
        </h1>

        {/* search form*/}
        <div className="w-full">
          <form
            className="flex flex-col gap-4 w-full lg:px-10"
            onSubmit={handleSearch}
          >
            <label className="text-xs lg:font-medium lg:text-gray-400 lg:text-base">
              ضوابط جستجو
            </label>
            <div className="flex flex-col sm:flex-row w-full gap-3">
              <input
                type="text"
                name="q"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="کلمات کلیدی"
                className={clsx(
                  "w-full sm:w-1/2 lg:w-1/4 border-1 border-gray-300 text-base py-2 lg:py-1 px-3 rounded-xl bg-white",
                  "lg:border-2 text-gray-800 outline-sky-500 placeholder:text-gray-300 placeholder:text-xs",
                  "lg:placeholder:font-bold lg:placeholder:text-sm",
                )}
              />
              <select
                name="category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  if (e.target.value === "default") setSearchInSub(false);
                }}
                className={clsx(
                  "w-full sm:w-1/2 lg:w-1/4 border-1 border-gray-300 text-base py-2 lg:py-1 px-3 rounded-xl bg-white",
                  "lg:border-2 text-gray-800 outline-sky-500",
                )}
              >
                <option value="default">تمام دسته بندی ها</option>
                {flatCategories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {"\u00A0".repeat(cat.depth * 4)}
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:items-center lg:items-start mt-2">
              <div className="flex flex-col lg:flex-row gap-3 lg:gap-3 w-full sm:w-1/2 lg:w-full">
                <label className="flex items-center gap-2 cursor-pointer group lg:w-1/4">
                  <input
                    type="checkbox"
                    checked={searchInSub}
                    onChange={(e) => setSearchInSub(e.target.checked)}
                    className={clsx(
                      "w-4 h-4 accent-gray-600 outline-0",
                      selectedCategory !== "default" && "cursor-pointer",
                    )}
                    disabled={selectedCategory === "default"}
                  />
                  <span
                    className={clsx(
                      "transition-colors",
                      selectedCategory === "default"
                        ? "text-gray-400"
                        : "text-gray-600 group-hover:text-gray-900 lg:!text-gray-800",
                    )}
                  >
                    جستجو در زیردسته ها
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group lg:w-1/4">
                  <input
                    type="checkbox"
                    checked={searchInDesc}
                    onChange={(e) => setSearchInDesc(e.target.checked)}
                    className="w-4 h-4 cursor-pointer accent-gray-600 outline-0"
                  />
                  <span className="text-gray-600 group-hover:text-gray-900 transition-colors lg:!text-gray-800">
                    جستجو در توضیحات کالا
                  </span>
                </label>
              </div>
              <button
                type="submit"
                className={clsx(
                  "w-full sm:w-1/2 lg:w-auto px-8 py-1.5 text-white rounded-xl cursor-pointer",
                  "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1]",
                  "hover:text-green-800 hover:shadow-[0_10px_10px_-10px_#017e0c]",
                )}
              >
                جستجو
              </button>
            </div>
          </form>
        </div>

        {/* search result*/}
        <h4 className="text-base lg:text-lg">کالاهای موجود در ضوابط جستجو</h4>

        {isLoading && (
          <div className="flex justify-center items-center py-10">
            <LoadingSpinner />
          </div>
        )}
        {isError && (
          <div className="text-center py-10 text-red-500">
            خطایی در دریافت اطلاعات رخ داده است. لطفا دوباره تلاش کنید.
          </div>
        )}
        {isSuccess && (
          <PaginatedProductGrid
            products={searchResults}
            emptyMessage="هیچ کالایی که مطابق ضوابط جستجو باشد وجود ندارد."
          />
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SearchPageContent />
    </Suspense>
  );
}
