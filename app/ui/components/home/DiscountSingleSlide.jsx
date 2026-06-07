"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

import { TbClock } from "react-icons/tb";

const categoryMap = {};
const buildCategoryMap = (items) => {
  items.forEach((item) => {
    categoryMap[item.slug] = item.title;
    if (item.children) {
      buildCategoryMap(item.children);
    }
  });
};

const calculateDiscountedPrice = (price, discount) => {
  if (!price || !discount) return 0;
  const discountAmount = (price * discount) / 100;
  return price - discountAmount;
};

const formatPrice = (price) => {
  return new Intl.NumberFormat("fa-IR").format(price);
};

export default function DiscountSingleSlide({ product }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  const categoryFaTitle =
    categoryMap[product.categorySlug] || product.categorySlug;
  useEffect(() => {
    if (!product.discountUntil) return;

    const calculateTimeLeft = () => {
      const targetDate = new Date(product.discountUntil).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setIsExpired(true);
        return null;
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24), // ساعت‌های باقیمانده در روز جاری
        totalHours: Math.floor(difference / (1000 * 60 * 60)), // کل ساعت‌های باقیمانده
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      if (newTimeLeft) {
        setTimeLeft(newTimeLeft);
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [product.discountUntil]);

  const discountedPrice = calculateDiscountedPrice(
    product.price,
    product.discount,
  );

  const displayTime = timeLeft
    ? `${String(timeLeft.totalHours).padStart(2, "0")}:${String(timeLeft.minutes).padStart(2, "0")}:${String(timeLeft.seconds).padStart(2, "0")}`
    : "00:00:00";

  return (
    <Link
      href={product.slug ? `/product/${product.id}/${product.slug}` : "/"}
      target="_blank"
      className="flex h-[300px] lg:h-[280px] w-full px-3 py-4 lg:py-0.5 overflow-hidden rounded-2xl bg-white"
    >
      {/* right- image */}
      <div className="relative w-5/12">
        <Image
          src={product.images[0]}
          alt={product.titleFa}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      </div>

      {/* left*/}
      <div className="flex w-7/12 flex-col justify-between p-6">
        {/* left-top: price/ button/ discount*/}
        <div>
          <div className="mb-0.5 flex items-center justify-end">
            <span className="rounded-full px-2.5 py-1 text-sm font-semibold text-orange-500">
              {product.discount}%-
            </span>
            <span className="text-base text-gray-900 line-through">
              {formatPrice(product.price)} تومان
            </span>
          </div>
          <button className="w-full transform rounded-xl bg-gradient-to-r from-[#fa2] to-[#f70] py-2 cursor-pointer text-lg font-bold text-white shadow-[0_10px_20px_-10px_#f70] transition-all duration-300 hover:text-black hover:shadow-[0_10px_20px_-10px_#fa2] active:scale-95">
            {formatPrice(discountedPrice)} تومان
          </button>
          <div className="mt-4 flex flex-col items-center">
            <p
              className={clsx(
                "w-full text-center text-lg font-bold transition-all duration-300 cursor-default",
                "line-clamp-1 hover:line-clamp-none",
              )}
            >
              {product.titleFa}
            </p>

            <p className="mt-1 text-sm text-gray-600">{categoryFaTitle}</p>
          </div>
        </div>

        {/* timer*/}
        <div className="mt-4 flex items-end justify-end flex-col w-full gap-1">
          {isExpired || !timeLeft ? (
            <div className="text-lg font-bold text-red-500">
              تخفیف به پایان رسید!
            </div>
          ) : (
            <>
              <div className="text-xl font-extrabold tracking-widest text-orange-500 flex items-center">
                {displayTime}
                <TbClock className="w-4 h-4 ms-1" />
              </div>
              <p className="text-sm text-gray-900">
                زمان باقیمانده تا پایان این تخفیف
              </p>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
