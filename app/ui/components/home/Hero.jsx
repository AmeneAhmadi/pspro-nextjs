"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Image from "next/image";
import Link from "next/link";
import { heroData } from "@/app/data/data";

export default function Hero() {
  const { heroSlides } = heroData;

  const enableLoop = heroSlides.length > 1;
  const autoplay = enableLoop
    ? { delay: 3000, disableOnInteraction: false }
    : false;

  return (
    <section>
      <div className="max-w-screen-xl mx-auto px-2 pt-1 lg:pt-6 lg:px-10 pb-4">
        {/* mobile slider with fade effect */}
        <div className="lg:hidden">
          <Swiper
            modules={[Autoplay, Pagination, EffectFade]}
            slidesPerView={1}
            loop={enableLoop}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={autoplay}
            pagination={{ clickable: true }}
            className="relative rounded-3xl overflow-hidden shadow-[0_30px_40px_-20px_gray]"
          >
            {heroSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={slide.slug ? `/category/${slide.slug}` : "/"}
                  className="block w-full h-[30vh] sm:h-[40vh]"
                >
                  <Image
                    src={slide.mobileImage}
                    alt={slide.slug}
                    width={1200}
                    height={400}
                    priority={index === 0}
                    className="w-full h-full object-cover"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* desktop slider with slider effect */}
        <div className="hidden lg:block">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            slidesPerView={1}
            loop={enableLoop}
            navigation={enableLoop}
            autoplay={autoplay}
            pagination={{ clickable: true }}
            className="relative rounded-3xl overflow-hidden shadow-[0_30px_40px_-20px_gray]"
          >
            {heroSlides.map((slide, index) => (
              <SwiperSlide key={index}>
                <Link
                  href={slide.slug ? `/category/${slide.slug}` : "/"}
                  className="block w-full h-[50vh]"
                >
                  <Image
                    src={slide.image}
                    alt={slide.slug}
                    width={1200}
                    height={400}
                    priority={index === 0}
                    className="w-full h-full object-center"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination {
          bottom: 10px !important;
        }

        .swiper-pagination-bullet {
          background: #fff;
          opacity: 1;
          width: 5%;
          max-width: 2.5rem;
          height: 0.15rem;
          border-radius: 10px;
        }

        .swiper-pagination-bullet-active {
          background: var(--main-red, #ff0000);
        }

        .swiper-button-next,
        .swiper-button-prev {
          color: var(--light-gray, #ff0000) !important;
          width: 50px !important;
          height: 50px !important;
        }

        .swiper-button-next svg,
        .swiper-button-prev svg {
          width: 45px !important;
          height: 45px !important;
          stroke: currentColor !important;
          stroke-width: 1px !important;
        }

        @media (max-width: 1024px) {
          .swiper-button-next,
          .swiper-button-prev {
            display: none !important;
          }

          .swiper-pagination {
            bottom: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
