"use client";
import { use } from "react";
import LoadingSpinner from "@/app/ui/components/common/LoadingSpinner";
import { useGetProductByIdQuery } from "@/app/store/services/apiSlice";
import CategoryBreadcrumb from "@/app/ui/components/common/CategoryBreadcrumb";
import ProductRating from "@/app/ui/components/common/ProductRating";
import ProductImageSwiper from "@/app/ui/components/common/ProductImageSwiper";
import ProductAccordionAndTab from "@/app/ui/components/product/ProductAccordionAndTab";
import AddToCartSection from "@/app/ui/components/product/AddToCartSection";
import BaseProductSwiper from "@/app/ui/components/common/BaseProductSwiper";
import ProductCard from "@/app/ui/components/common/ProductCard";
import DesktopThumbnailGallery from "@/app/ui/components/product/DesktopThumbnailGallery";
import Image from "next/image";
import { findCategoryPathBySlug } from "@/app/utils/categoryHelpers";
import { menuData } from "@/app/data/data";
import {
  TbMessageCircleQuestion,
  TbMessageCircle,
  TbVs,
  TbShare,
  TbHeart,
  TbCircleCheckFilled,
  TbMapPin,
  TbPlus,
  TbMinus,
  TbShieldCheck,
} from "react-icons/tb";

export default function ProductPage({ params }) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;

  //get data from API
  const {
    data: productRes,
    isLoading: isProductLoading,
    isError: isProductError,
  } = useGetProductByIdQuery(id);

  //loading and error management
  if (isProductLoading) {
    return (
      <div className="flex items-center justify-center my-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (isProductError || !productRes?.success) {
    return (
      <div className="flex items-center justify-center my-20 text-red-500 font-bold">
        محصول مورد نظر یافت نشد.
      </div>
    );
  }
  //export data from API response
  const product = productRes.product;

  // Find the category path for breadcrumbs
  const categoryPath = findCategoryPathBySlug(
    menuData.menuItems,
    product.categorySlug,
  );
  //get related products list
  const relatedProductsList = product.relatedProducts || [];

  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-6 lg:px-10 py-4">
      {/* Breadcrumb Navigation */}
      <CategoryBreadcrumb
        categoryPath={categoryPath}
        currentSlug={product.categorySlug}
      />
      {/* product details */}
      {/* mobile display */}
      <div className="flex flex-col w-full gap-3">
        <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-2 lg:bg-white lg:shadow-[0_0_6px_#ddd] lg:rounded-2xl lg:p-3">
          {/* top part: images and rating */}
          {/* mobile */}
          <div className="relative w-full sm:w-1/2 bg-white shadow-[0_0_6px_#ddd] rounded-2xl p-3 lg:hidden">
            <div className="flex flex-col gap-2">
              <h2 className="flex items-center gap-1 text-black text-sm sm:text-base">
                خرید
                <span className="text-xs sm:text-base">{product.titleFa}</span>
              </h2>
              <h3 className="text-xs text-gray-400">{product.model}</h3>
              {product.rating && (
                <div className="flex items-center justify-center w-full">
                  <ProductRating
                    score={product.rating.score}
                    count={product.rating.count}
                  />
                </div>
              )}
              {product.discount > 0 && (
                <div className="flex items-center justify-end">
                  <span className="bg-[linear-gradient(to_left,#ff7600,#ffa824)] text-white text-[10px] px-2 py-1 rounded-sm shadow-md font-medium">
                    تخفیف ویژه
                  </span>
                </div>
              )}
              {/* images swiper */}
              <div className="block lg:hidden">
                <ProductImageSwiper product={product} />
              </div>

              {/* icons */}
              <div className="flex items-center justify-center gap-6 mt-3 text-black w-full">
                <button aria-label="راهنما">
                  <TbMessageCircleQuestion size={30} />
                </button>
                <button aria-label="چت">
                  <TbMessageCircle size={30} />
                </button>
                <button aria-label="مقایسه">
                  <TbVs size={30} />
                </button>
                <button aria-label="اشتراک‌گذاری">
                  <TbShare size={30} />
                </button>
                <button aria-label="پسندیدن">
                  <TbHeart size={30} />
                </button>
              </div>
            </div>
          </div>
          {/* desktop */}
          <div className="hidden lg:block lg:w-2/7">
            <DesktopThumbnailGallery
              images={product.images}
              title={product.titleFa}
              model={product.model}
            />
          </div>
          {/* title / highlights , ... */}
          <div className="w-full sm:w-1/2 flex flex-col lg:w-5/7 gap-2 ">
            {/* top */}
            <div className="hidden lg:flex items-center justify-between w-full">
              <h2 className="flex items-center gap-1 text-black text-lg flex-1 font-bold">
                خرید
                <span className="text-lg">{product.titleFa}</span>
              </h2>
              {product.rating && (
                <div className="flex items-center justify-center w-max shrink-0">
                  <ProductRating
                    score={product.rating.score}
                    count={product.rating.count}
                  />
                </div>
              )}
            </div>
            <div className="flex justify-between">
              <div className="flex flex-col gap-2 w-full lg:w-2/3">
                <h6 className="text-sm sm:text-base flex items-center gap-2 text-black lg:font-bold">
                  مدل:{" "}
                  <span className="text-gray-400 lg:font-bold">
                    {product.model}
                  </span>
                </h6>
                <h6 className="text-sm sm:text-base flex items-center gap-2 text-black lg:font-bold">
                  تولیدکننده:{" "}
                  <span className="text-sky-600 lg:font-bold">
                    {product.brand}
                  </span>
                </h6>
                <h6 className="text-sm sm:text-base flex items-center gap-2 text-black lg:hidden">
                  موجودی:
                  <span className="text-gray-400 lg:font-bold">
                    {product.stock > 0 ? "در انبار" : "ناموجود"}
                  </span>
                </h6>

                <div className="w-full flex flex-col sm:flex-col-reverse lg:flex-col">
                  <div className="lg:hidden">
                    <AddToCartSection product={product} />
                  </div>

                  {/* highlights */}
                  <div className="flex flex-col gap-1 mt-4">
                    {product.highlights?.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <TbCircleCheckFilled className="text-green-700 w-5 h-5 shrink-0" />
                        <span className="text-xs sm:text-sm lg:text-base text-black font-medium">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                  {/* seller - quantity - warranty */}
                  <div className="flex flex-col gap-5 mt-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between w-full">
                      {/* 1. Seller */}
                      <div className="w-full flex items-center gap-1">
                        <TbMapPin className="w-6 h-6 text-gray-700 shrink-0 lg:hidden" />
                        <span className="text-black font-medium lg:font-bold">
                          فروشنده
                        </span>
                        <select className="border w-full border-gray-300 lg:border-2 text-gray-500 rounded-xl px-3 py-1.5 lg:py-1 outline-none text-sm cursor-pointer mr-2">
                          {product.sellers?.map((seller, index) => (
                            <option
                              key={seller.sellerId || index}
                              value={seller.sellerId}
                            >
                              {seller.sellerName}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* 2. Quantity */}
                      {product.stock > 0 && (
                        <div className="flex items-center gap-6 lg:gap-2">
                          <span className="text-black font-medium lg:font-bold">
                            تعداد
                          </span>
                          <div className="flex items-center border border-gray-300 lg:border-2 rounded-xl overflow-hidden bg-transparent">
                            <button className="px-1 py-1.5 text-gray-500 hover:bg-gray-100 transition-colors">
                              <TbPlus className="w-4 h-4" />
                            </button>
                            <span className="px-1 py-1.5 text-sm font-medium flex items-center justify-center min-w-[2rem] text-gray-800">
                              ۱
                            </span>
                            <button className="px-1 py-1.5 text-gray-500 hover:bg-gray-100 transition-colors">
                              <TbMinus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 3. Warranty */}
                    {product.warrantyOptions.length > 0 && (
                      <div className="w-full flex flex-col border border-gray-200 lg:border-0 rounded-xl bg-white p-4 shadow-[0_0_6px_#ddd] lg:shadow-none">
                        <div className="flex items-center gap-2 mb-3">
                          <TbShieldCheck className="w-6 h-6 text-gray-700 shrink-0" />
                          <span className="text-black font-medium">
                            گارانتی
                          </span>
                        </div>
                        <div className="flex flex-col gap-3 mr-1">
                          {product.warrantyOptions?.map((warranty, index) => (
                            <label
                              key={index}
                              className="flex items-center gap-2 cursor-pointer w-max"
                            >
                              <input
                                type="radio"
                                name="warranty"
                                className="w-4 h-4 cursor-pointer accent-gray-500"
                              />
                              <span className="text-sm text-gray-800">
                                {warranty.label || warranty}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {/* desktop button */}
                  <div className="hidden lg:block w-5/7">
                    <AddToCartSection product={product} />
                  </div>
                  {/* desktop sharing and like */}
                  <div className="hidden lg:block w-3/5">
                    <div className="flex items-center justify-start ms-3 gap-3 mt-3 text-black w-full">
                      <button
                        aria-label="پسندیدن"
                        className="border-gray-300 border p-1.5 rounded-lg"
                      >
                        <TbHeart size={25} />
                      </button>
                      <button
                        aria-label="مقایسه"
                        className="border-gray-300 border p-1.5 rounded-lg"
                      >
                        <TbVs size={25} />
                      </button>
                      <button
                        aria-label="راهنما"
                        className="border-gray-300 border p-1.5 rounded-lg"
                      >
                        <TbMessageCircleQuestion size={25} />
                      </button>
                      <button
                        aria-label="چت"
                        className="border-gray-300 border p-1.5 rounded-lg"
                      >
                        <TbMessageCircle size={25} />
                      </button>

                      <button
                        aria-label="اشتراک‌گذاری"
                        className="border-gray-300 border p-1.5 rounded-lg"
                      >
                        <TbShare size={25} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex flex-col justify-end items-center lg:w-1/3 gap-8 px-10">
                {/* send */}
                <div className="flex items-center gap-6 w-full">
                  <div className="w-12 h-10">
                    <Image
                      src="/assets/images/footer/ersal.png"
                      alt="send"
                      width={100}
                      height={100}
                      style={{ width: "auto", height: "auto" }}
                      priority
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-start text-xs text-gray-300">
                    <h5>ارسال</h5>
                    <h5 className="font-bold">سریع</h5>
                  </div>
                </div>
                {/* payment */}
                <div className="flex items-center gap-6 w-full">
                  <div className="w-12 h-10">
                    <Image
                      src="/assets/images/footer/pardakht.png"
                      alt="payment"
                      width={100}
                      height={100}
                      style={{ width: "auto", height: "auto" }}
                      priority
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-start text-xs text-gray-300">
                    <h5>پرداخت</h5>
                    <h5 className="font-bold">امن و مطمئن</h5>
                  </div>
                </div>
                {/* guarantee */}
                <div className="flex items-center gap-6 w-full">
                  <div className="w-12 h-10">
                    <Image
                      src="/assets/images/footer/zemanat.png"
                      alt="guarantee"
                      width={100}
                      height={100}
                      style={{ width: "auto", height: "auto" }}
                      priority
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-start text-xs text-gray-300">
                    <h5>ضمانت</h5>
                    <h5 className="font-bold">بازگشت 100% پول</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full lg:flex-col-reverse">
          {/* description */}
          <ProductAccordionAndTab product={product} />

          {/* related products */}
          {relatedProductsList.length > 0 && (
            <div className="w-full">
              <BaseProductSwiper title="محصولات مرتبط">
                {relatedProductsList.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </BaseProductSwiper>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
