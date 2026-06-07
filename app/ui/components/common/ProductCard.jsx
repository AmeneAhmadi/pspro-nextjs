"use client";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/store/slices/cartSlice";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { TbClock } from "react-icons/tb";
import { menuData } from "@/app/data/data";

const categoryMap = {};
const buildCategoryMap = (items) => {
  items.forEach((item) => {
    categoryMap[item.slug] = item.title;
    if (item.children) {
      buildCategoryMap(item.children);
    }
  });
};
const badgeMap = {
  used: {
    label: "کارکرده",
    classes: "bg-[linear-gradient(to_left,#D94A44,#CE394C)] text-white",
  },
  high_copy: {
    label: "های کپی",
    classes:
      "bg-[linear-gradient(to_left,#D94A44,#CE394C)] text-white font-bold",
  },
  region_eu: {
    label: "اروپا",
    classes: "bg-[linear-gradient(to_left,#255885,#3073aa)] text-white",
  },
  region_us: {
    label: "آمریکا",
    classes: "bg-[linear-gradient(to_left,#255885,#3073aa)] text-white",
  },
  made_in_japan: {
    label: "ژاپن",
    classes: "bg-[linear-gradient(to_left,#255885,#3073aa)] text-white",
  },
  asia_order: {
    label: "سفارش آسیا",
    classes: "bg-[linear-gradient(to_left,#D94A44,#CE394C)] text-white",
  },
  no_game: {
    label: "فاقد بازی",
    classes: "bg-[linear-gradient(to_left,#D94A44,#CE394C)] text-white",
  },
};

buildCategoryMap(menuData.menuItems);

export default function ProductCard({ product, size = "normal" }) {
  const categoryFaTitle =
    categoryMap[product.categorySlug] || product.categorySlug;

  const [timeLeft, setTimeLeft] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    setIsMounted(true);

    if (!product.discount || !product.discountUntil) return;

    const calculateTimeLeft = () => {
      const targetDate = new Date(product.discountUntil).getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (!isNaN(difference) && difference > 0) {
        return {
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return null;
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [product.discount, product.discountUntil]);

  const hasActiveDiscount =
    isMounted && product.discount > 0 && timeLeft !== null;

  const finalPrice = hasActiveDiscount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  return (
    <div
      className={clsx(
        "relative flex flex-col items-center bg-white p-3",
        "shadow-[0_0_8px_#eee] text-center rounded-2xl",
        "transition-all duration-300 ease-out",
        "lg:shadow-none lg:hover:-translate-y-[5px] lg:hover:shadow-[0_0_15px_rgba(0,0,0,0.2)] lg:hover:z-10",
        {
          "w-52 h-[300px] lg:w-44 lg:h-[280px]": size === "normal",
          "w-64 h-[320px] lg:w-56 lg:h-[300px]": size === "large",
        },
      )}
    >
      {/* right badges */}
      {product.badges && product.badges.length > 0 && (
        <div className="absolute top-2 right-2 z-10 flex flex-col items-start gap-1">
          {product.badges.map((badgeKey) => {
            const badgeInfo = badgeMap[badgeKey];
            if (!badgeInfo) return null;
            return (
              <span
                key={badgeKey}
                className={`text-[10px] px-1 py-0.5 rounded-sm shadow-sm ${badgeInfo.classes}`}
              >
                {badgeInfo.label}
              </span>
            );
          })}
        </div>
      )}

      {/* discount badge */}
      {hasActiveDiscount && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-[linear-gradient(to_left,#ff7600,#ffa824)] text-white text-[10px] px-2 py-0.5 rounded-sm">
            تخفیف ویژه
          </span>
        </div>
      )}

      <div className="flex flex-col items-center w-full h-full">
        {/* image section */}
        <div className="relative flex flex-col items-center justify-center w-full mt-2 mb-4">
          <Link
            className={clsx(
              "flex items-center justify-center",
              size === "large" ? "w-5/6" : "w-full",
            )}
            href={product.slug ? `/product/${product.id}/${product.slug}` : "/"}
          >
            <Image
              src={product.images[0]}
              alt={product.slug}
              width={size === "large" ? 180 : 140}
              height={size === "large" ? 240 : 200}
              priority
              style={{ width: "auto", height: "auto" }}
              className="object-contain !h-36"
            />
          </Link>

          {/* discount timer */}
          {hasActiveDiscount && (
            <div
              className={clsx(
                "absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded-lg flex items-center",
                "gap-1.5 text-[#ff7600] text-[11px] z-20 w-max font-bold",
              )}
              dir="ltr"
            >
              <TbClock className="w-4 h-4" />
              <span>
                {String(timeLeft.hours).padStart(2, "0")}:
                {String(timeLeft.minutes).padStart(2, "0")}:
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
          )}
        </div>

        {/* Info & Button Container */}
        <div className="flex flex-col items-center w-full mt-auto gap-2">
          {/* title & category & old price */}
          <div className="flex flex-col items-center justify-center gap-1 px-1 w-full cursor-pointer">
            <div className="relative w-full h-5 z-20">
              <p
                className={clsx(
                  "absolute top-0 left-0 w-full font-bold text-center bg-white ",
                  "line-clamp-1 transition-all duration-300",
                  "hover:line-clamp-none hover:shadow-[0_8px_15px_-5px_rgba(0,0,0,0.15)] hover:p-1 hover:-top-1 hover:rounded-md hover:z-30",
                  size === "large" ? "text-sm" : "text-xs",
                )}
              >
                {product.titleFa}
              </p>
            </div>

            <p className="text-gray-400 w-full line-clamp-1 text-center text-[11px]">
              {categoryFaTitle}
            </p>

            {/* main price and discount amount */}
            <div className="h-4 flex items-center justify-center gap-1 w-full px-2">
              {hasActiveDiscount ? (
                <>
                  <span className="text-[#ff7600] text-[10px] px-1 font-bold">
                    {product.discount}% -
                  </span>
                  <span className="text-gray-500 line-through text-[11px] flex gap-1">
                    {product.price.toLocaleString()} تومان
                  </span>
                </>
              ) : (
                <span className="h-full"></span>
              )}
            </div>
          </div>

          {/* price button */}
          <div className="w-full">
            {product.stock > 0 ? (
              <button
                onClick={handleAddToCart}
                className={clsx(
                  "flex items-center justify-center text-white w-full py-1.5 px-2 rounded-xl gap-1 cursor-pointer transition-colors",
                  hasActiveDiscount
                    ? "bg-[linear-gradient(to_right,#fa2,#f70)] shadow-[0_10px_10px_-10px_#f40] hover:text-orange-900 hover:shadow-[0_10px_10px_-5px_#c23501]"
                    : "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1] hover:text-green-800",
                  size === "large" ? "text-base" : "text-sm",
                )}
              >
                <span>{finalPrice.toLocaleString()}</span>
                <span className="text-[10px] font-light">تومان</span>
              </button>
            ) : product.stopped ? (
              <div
                className={clsx(
                  "flex items-center justify-center w-full py-1.5 px-2 rounded-xl cursor-pointer",
                  "bg-[radial-gradient(#fff,#ddd)] text-[#888] hover:text-black",
                  size === "large" ? "text-base" : "text-sm",
                )}
              >
                <span>توقف تولید</span>
              </div>
            ) : (
              <div
                className={clsx(
                  "flex items-center justify-center text-white hover:text-black w-full py-1.5 px-2 rounded-xl cursor-pointer",
                  "bg-[linear-gradient(to_right,#f54,#c34)] shadow-[0_10px_10px_-10px_#f01]",
                  size === "large" ? "text-base" : "text-sm",
                )}
              >
                <span>ناموجود</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
