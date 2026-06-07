"use client";
import { useGetProductsQuery } from "./store/services/apiSlice";
import Hero from "./ui/components/home/Hero";
import Categories from "./ui/components/home/Categories";
import BaseProductSwiper from "./ui/components/common/BaseProductSwiper";
import DiscountSingleSlide from "./ui/components/home/DiscountSingleSlide";
import ProductCard from "./ui/components/common/ProductCard";
import LoadingSpinner from "./ui/components/common/LoadingSpinner";
import clsx from "clsx";

export default function Home() {
  const {
    data: newProductsResponse,
    isLoading: isLoadingNew,
    error: errorNew,
  } = useGetProductsQuery({ sortBy: "createdAt", limit: 10 });

  const {
    data: bestSellingResponse,
    isLoading: isLoadingBest,
    error: errorBest,
  } = useGetProductsQuery({ sortBy: "salesCount", limit: 10 });

  const {
    data: discountedResponse,
    isLoading: isLoadingDiscount,
    error: errorDiscount,
  } = useGetProductsQuery({ hasDiscount: true, limit: 10 });

  const isAnythingLoading = isLoadingNew || isLoadingBest || isLoadingDiscount;
  const anyError = errorNew || errorBest || errorDiscount;

  if (isAnythingLoading) {
    return <div className="flex items-center justify-center my-20">
      <LoadingSpinner/>
    </div>;
  }

  if (anyError) {
    return (
      <div className="text-center p-10 text-red-500">
        خطا در دریافت اطلاعات!
      </div>
    );
  }

  const newProducts = newProductsResponse?.data || [];
  const bestSellingProducts = bestSellingResponse?.data || [];
  const discountedProducts = discountedResponse?.data || [];

  const hasDiscounts = discountedProducts.length > 0;

  return (
    <>
      <Hero />
      <div className="flex flex-col lg:flex-row justify-between gap-4 lg:px-10 xl:mx-20 xl:px-3 pt-4">
        <div
          className={clsx(
            "w-full min-w-0",
            hasDiscounts ? "lg:w-1/2" : "lg:w-full",
          )}
        >
          <BaseProductSwiper title="جدیدترین کالاها">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </BaseProductSwiper>
        </div>
        {hasDiscounts && (
          <div className="w-full lg:w-1/2 min-w-0">
            <BaseProductSwiper
              title="تخفیف‌های ویژه"
              titleLink="/discounts"
              autoplay={true}
              showPaginationOnMobile={true}
              showPaginationOnDesktop={true}
              alwaysShowNavOnDesktop={true}
              slidesPerView={1}
            >
              {discountedProducts.map((product) => (
                <DiscountSingleSlide key={product.id} product={product} />
              ))}
            </BaseProductSwiper>
          </div>
        )}
      </div>

      <div className="lg:px-10 xl:mx-20 xl:px-3 pt-4">
        <BaseProductSwiper title="محصولات پرفروش">
          {bestSellingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </BaseProductSwiper>
      </div>

      <Categories />
    </>
  );
}
