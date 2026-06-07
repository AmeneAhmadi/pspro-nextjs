"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import clsx from "clsx";
import { popularBrandsData } from "@/app/data/data";
import Link from "next/link";
import Image from "next/image";
export default function PopularBrands() {
  const { popularBrands } = popularBrandsData;
  return (
    <div className="lg:px-10 xl:mx-20 xl:px-3 pb-4">
      <div
        className={clsx(
          "flex flex-col items-start gap-2 max-w-screen-xl mx-auto px-2",
          " lg:px-5 bg-white lg:bg-transparent"
        )}
      >
        <div className="flex items-center gap-1 lg:font-bold w-full py-2 text-xl lg:text-lg px-2 ">
          <h5>برند های محبوب </h5>
          <Link
            className="flex items-center justify-center text-sm"
            href={"/"}
            target="_blank"
          >
            (مشاهده همه)
          </Link>
        </div>
        <div className="w-full relative group py-2">
          <Swiper
            modules={[Navigation]}
            grabCursor={true}
            navigation={true}
            slidesPerView="auto"
            loop={true}
            breakpoints={{
              280: { spaceBetween: 10 },
              640: { spaceBetween: 15 },
              1024: { spaceBetween: 20 },
            }}
            className="popular-swiper w-full px-2 py-4"
          >
            {popularBrands.map((item, index) => (
              <SwiperSlide key={index} style={{ width: "auto" }}>
                <Link
                  className="flex items-center justify-center bg-transparent w-20 sm:w-32 lg:w-44"
                  href={item.slug ? `/manufacturer/${item.slug}` : "/"}
                  target="_blank"
                >
                  <Image
                    src={item.image}
                    alt={item.slug}
                    width={140}
                    height={200}
                    style={{ width: "auto", height: "auto" }}
                    priority
                    className="object-contain bg-transparent"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <style jsx global>{`
            @media (max-width: 1023px) {
              .popular-swiper .swiper-button-next,
              .popular-swiper .swiper-button-prev {
                display: none !important;
              }
            }

            @media (min-width: 1024px) {
              .popular-swiper .swiper-button-next,
              .popular-swiper .swiper-button-prev {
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

              .popular-swiper .swiper-button-next::after,
              .popular-swiper .swiper-button-prev::after {
                font-size: 22px !important;
                font-weight: bold !important;
              }

              .popular-swiper .swiper-button-disabled {
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
              }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
