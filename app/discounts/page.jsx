"use client";
import { useGetProductsQuery } from "../store/services/apiSlice";
import CategoryBreadcrumb from "../ui/components/common/CategoryBreadcrumb";
import PaginatedProductGrid from "../ui/components/common/PaginatedProductGrid";
import LoadingSpinner from "../ui/components/common/LoadingSpinner";

export default function DiscountsPage() {
  const { data, isLoading, isError } = useGetProductsQuery({ hasDiscount: true });
  if (isLoading) {
    return (
      <div className="flex items-center justify-center my-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center my-20 text-red-500 font-bold">
        خطا در دریافت لیست محصولات تخفیف‌دار.
      </div>
    );
  }
    const discountedProducts = data?.data || [];

  return (
    <>
      <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-6 lg:px-10 py-4 lg:bg-transparent bg-white">
        {/* Breadcrumb Navigation */}
        <CategoryBreadcrumb customTitle="تخفیف‌های ویژه" />
        <h1 className="flex items-center gap-2 text-gray-800 lg:font-bold pb-4 lg:text-2xl">
          تخفیف های ویژه
        </h1>
        {/* Product Grid / Empty State */}
        <PaginatedProductGrid
          products={discountedProducts}
          emptyMessage="در حال حاضر محصولی در این بخش وجود ندارد."
        />
      </div>
    </>
  );
}
