"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import clsx from "clsx";
import Link from "next/link";
import React from "react";

export default function BaseProductSwiper({
  title,
  titleLink,
  autoplay = false,
  showPaginationOnMobile = false,
  showPaginationOnDesktop = false,
  alwaysShowNavOnDesktop = false,
  slidesPerView = "auto",
  children,
}) {
  if (!children || React.Children.count(children) === 0) return null;

  // Check if pagination module needs to be activated at all
  const hasPagination = showPaginationOnMobile || showPaginationOnDesktop;

  return (
    <section className="w-full pb-4">
      <div
        className={clsx(
          "flex flex-col items-start gap-2 w-full mx-auto px-2 overflow-hidden",
          "lg:px-5 bg-transparent lg:bg-white lg:rounded-3xl",
        )}
      >
        <div className="flex items-center gap-2 bg-pattern bg-repeat lg:!bg-none lg:font-bold w-full py-2 text-xl lg:text-lg px-5">
          <h5>{title}</h5>
          {titleLink && (
            <Link
              href={titleLink}
              target="_blank"
              className="text-xs font-normal text-gray-600 hover:text-gray-900"
            >
              (مشاهده همه)
            </Link>
          )}
        </div>

        <div className="w-full relative group py-2 overflow-hidden">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            grabCursor={true}
            navigation={true}
            autoplay={
              autoplay ? { delay: 3000, disableOnInteraction: false } : false
            }
            pagination={hasPagination ? { clickable: true } : false} // فعال‌سازی داینامیک
            slidesPerView={slidesPerView}
            breakpoints={
              slidesPerView === "auto"
                ? {
                    280: { spaceBetween: 10 },
                    640: { spaceBetween: 15 },
                    1024: { spaceBetween: 20 },
                  }
                : undefined
            }
            className={clsx(
              "base-products-swiper w-full px-2 py-4",
              showPaginationOnMobile && "has-mobile-pagination",
              showPaginationOnDesktop && "has-desktop-pagination",
              alwaysShowNavOnDesktop && "always-show-nav",
              hasPagination && "pb-12 lg:pb-12",
            )}
          >
            {React.Children.map(children, (child) => (
              <SwiperSlide
                style={slidesPerView === "auto" ? { width: "auto" } : {}}
              >
                {child}
              </SwiperSlide>
            ))}
          </Swiper>

          <style jsx global>{`
            /* Global bullet styles (outside media query) with important to prevent conflicts */
            .base-products-swiper .swiper-pagination-bullet {
              background: #aaa !important;
              opacity: 1 !important;
              width: 5% !important;
              max-width: 2rem !important;
              height: 0.25rem !important;
              border-radius: 10px !important;
              transition: all 0.3s ease !important;
            }

            .base-products-swiper .swiper-pagination-bullet-active {
              background: #f70 !important;
            }

            /* --- Mobile --- */
            @media (max-width: 1023px) {
              .base-products-swiper .swiper-button-next,
              .base-products-swiper .swiper-button-prev {
                display: none !important;
              }

              /* If mobile prop is false, hide bullets */
              .base-products-swiper:not(.has-mobile-pagination)
                .swiper-pagination {
                display: none !important;
              }

              .has-mobile-pagination.base-products-swiper .swiper-pagination {
                bottom: 0px !important;
                display: block !important;
              }
            }

            /* --- Desktop --- */
            @media (min-width: 1024px) {
              .base-products-swiper .swiper-button-next,
              .base-products-swiper .swiper-button-prev {
                background-color: white !important;
                color: #ddd !important;
                width: 35px !important;
                height: 35px !important;
                border-radius: 10px;
                box-shadow: 0 0 12px #0004;
                transition: all 0.3s ease;
                z-index: 10;
                margin-left: 10px;
                margin-right: 10px;
              }

              .base-products-swiper .swiper-button-next svg,
              .base-products-swiper .swiper-button-prev svg {
                width: 25px !important;
                height: 25px !important;
                stroke: currentColor !important;
                stroke-width: 3px !important;
              }

              .base-products-swiper .swiper-button-disabled {
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
              }
              .base-products-swiper:is(.always-show-nav) .swiper-button-next,
              .base-products-swiper:is(.always-show-nav) .swiper-button-prev {
                opacity: 1 !important;
                visibility: visible !important;
              }
              /* On desktop, bullets are hidden by default unless has-desktop-pagination class is present */
              .base-products-swiper:not(.has-desktop-pagination)
                .swiper-pagination {
                display: none !important;
              }

              .has-desktop-pagination.base-products-swiper .swiper-pagination {
                display: block !important;
                bottom: 0px !important;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
