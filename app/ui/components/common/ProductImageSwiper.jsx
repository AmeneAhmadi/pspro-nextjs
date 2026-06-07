"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Image from "next/image";


export default function ProductImageSwiper({ product }) {
  return (
    <section>
      <div className="w-full">
        <div className="">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            loop={true}
            pagination={{ clickable: true }}
            className="productSwiper relative rounded-3xl overflow-hidden"
          >
            {product.images.map((img, index) => (
              <SwiperSlide key={index}>
                <div className="w-full">
                  <Image
                    src={img}
                    alt={product.slug}
                    width={1200}
                    height={400}
                    priority={index === 0}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .productSwiper .swiper-pagination {
          bottom: 10px !important;
        }

        .productSwiper .swiper-pagination-bullet {
          background: #ccc;
          opacity: 1;
          width: 2.3rem;
          height: 0.5rem;
          border-radius: 10px;
        }

        .productSwiper .swiper-pagination-bullet-active {
          background: var(--main-red, #ff0000);
        }

        .productSwiper .swiper-button-next,
        .productSwiper .swiper-button-prev {
          color: var(--light-gray, #ff0000) !important;
          width: 40px !important;
          height: 40px !important;
        }

        .productSwiper .swiper-button-next:after,
        .productSwiper .swiper-button-prev:after {
          font-size: 40px !important;
          font-weight: bold;
        }

        @media (max-width: 1024px) {
          .productSwiper .swiper-button-next,
          .productSwiper .swiper-button-prev {
            display: none !important;
          }

          .productSwiper .swiper-pagination {
            bottom: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
