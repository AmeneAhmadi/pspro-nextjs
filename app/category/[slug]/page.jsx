"use client";
import React, { use } from "react";
import CategoryBreadcrumb from "@/app/ui/components/common/CategoryBreadcrumb";
import PaginatedProductGrid from "@/app/ui/components/common/PaginatedProductGrid";
import Description from "@/app/ui/components/common/Description";
import {
  findCategoryPathBySlug,
  getAllLeafSlugs,
} from "@/app/utils/categoryHelpers";
import { useGetProductsQuery } from "@/app/store/services/apiSlice";
import { menuData } from "@/app/data/data";
export default function CategoryPage({ params }) {
  // Unwrap params using
  const unwrappedParams = use(params);
  const currentSlug = unwrappedParams.slug;

  // Find the category path for breadcrumbs
  const categoryPath = findCategoryPathBySlug(menuData.menuItems, currentSlug);

  let targetSlugs = [];
  let currentCategory = null;

  if (categoryPath) {
    currentCategory = categoryPath[categoryPath.length - 1];
    targetSlugs = getAllLeafSlugs(currentCategory);
  } else {
    targetSlugs = [currentSlug];
  }

  //get data from api
  // products filtered based on selected category and its children
  const {
    data: response,
    isLoading,
    error,
  } = useGetProductsQuery({ categorySlugs: targetSlugs.join(",") });

  const filteredProducts = response?.data || [];

  if (isLoading)
    return (
      <div className="text-center p-10 mt-20">در حال بارگذاری محصولات...</div>
    );
  if (error)
    return (
      <div className="text-center p-10 mt-20 text-red-500">
        خطا در دریافت اطلاعات!
      </div>
    );

  return (
    <>
      <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-6 lg:px-10 py-4 lg:bg-transparent bg-white">
        {/* Breadcrumb Navigation */}
        <CategoryBreadcrumb
          categoryPath={categoryPath}
          currentSlug={currentSlug}
        />
        {/* Product Grid / Empty State */}
        <PaginatedProductGrid
          products={filteredProducts}
          emptyMessage="در حال حاضر محصولی در این بخش وجود ندارد."
        />
      </div>
      {/* description */}
      {currentCategory && currentCategory.description && (
        <Description category={currentCategory} />
      )}
    </>
  );
}
