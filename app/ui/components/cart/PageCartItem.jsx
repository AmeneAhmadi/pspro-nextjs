"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PiStorefront, PiTrash, PiPlus, PiMinus } from "react-icons/pi";
import clsx from "clsx";
import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/app/store/slices/cartSlice";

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

export default function PageCartItem({ item }) {
  const [timeLeft, setTimeLeft] = useState(null);
  useEffect(() => {
    if (!item.discount || !item.discountUntil) return;

    const calculateTimeLeft = () => {
      const targetDate = new Date(item.discountUntil).getTime();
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
  }, [item.discount, item.discountUntil]);
  const dispatch = useDispatch();
  const isOverStock = item.quantity > (item.stock || 10);
  //calculate discounted price
  const hasDiscount = item.discount > 0 && timeLeft !== null;
  const finalPrice = hasDiscount
    ? item.price - (item.price * item.discount) / 100
    : item.price;

  return (
    <div
      className={clsx(
        "flex flex-col gap-4 border-b border-gray-300 pb-4 last:border-0",
        isOverStock && "bg-red-100 p-2",
      )}
    >
      <div className="flex flex-col w-full gap-4 relative">
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className={clsx(
            "absolute top-0 left-0 border border-gray-300 rounded-lg px-4 py-1 text-xs ",
            "text-red-500 flex items-center gap-1 hover:bg-red-50 transition z-10",
          )}
        >
          حذف
        </button>
        <div className="flex items-center gap-4">
          <div className="w-1/5 min-w-[80px] lg:min-w-[120px] flex flex-col items-center gap-2">
            <Image
              src={item.images[0]}
              alt={item.titleFa}
              width={120}
              height={120}
              className="object-contain "
            />
          </div>

          <div className="flex-1 flex flex-col pt-1">
            <h3 className="font-bold text-xs md:text-sm lg:text-base text-gray-800 ml-16">
              {item.titleFa}
            </h3>
            <span className="text-xs text-gray-500 my-2">{item.model}</span>

            {/* Store, quantity and price section */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:mt-auto gap-4">
              {/* Store information */}
              <div className="flex items-center gap-1 text-gray-600 text-sm">
                <PiStorefront size={18} />
                <span>
                  {item.sellers ? item.sellers[0].sellerName : "فروشگاه مرکزی"}
                </span>
              </div>

              {/* Quantity and price section with FIXED WIDTHS for alignment */}
              <div className="flex items-center flex-wrap justify-between md:justify-end gap-2 md:gap-6 w-full lg:w-auto">
                <div className="shrink-0 self-start">
                  <div
                    className={clsx(
                      "flex items-center justify-between border-2 border-gray-300 rounded-xl ",
                      "px-2 py-1 md:h-10",
                    )}
                  >
                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="text-red-500 w-8 flex justify-center"
                    >
                      <PiPlus size={16} />
                    </button>
                    <span className="font-bold text-gray-800 text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        item.quantity === 1
                          ? dispatch(removeFromCart(item.id))
                          : dispatch(decreaseQuantity(item.id))
                      }
                      className="text-red-500 w-8 flex justify-center"
                    >
                      {item.quantity === 1 ? (
                        <PiTrash size={16} />
                      ) : (
                        <PiMinus size={16} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="md:w-64 shrink-0 flex flex-col items-end">
                  {hasDiscount && (
                    <span className="text-xs text-gray-400 line-through">
                      {item.price.toLocaleString("fa-IR")}
                    </span>
                  )}
                  <div className="text-green-600 font-bold whitespace-nowrap">
                    {finalPrice.toLocaleString("fa-IR")} تومان
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-2">
              {hasDiscount && (
                <span className=" bg-orange-500 text-white text-[10px] px-2 py-1 rounded-full whitespace-nowrap">
                  تخفیف ویژه
                </span>
              )}
              {item.badges && item.badges.length > 0 && (
                <div className="flex items-center gap-2">
                  {item.badges.map((badgeKey) => {
                    const badgeInfo = badgeMap[badgeKey];
                    if (!badgeInfo) return null;
                    return (
                      <span
                        key={badgeKey}
                        className={`text-[10px] px-2 py-1 rounded-full shadow-sm ${badgeInfo.classes}`}
                      >
                        {badgeInfo.label}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="lg:hidden flex items-center gap-2 ms-10 flex-wrap">
          {hasDiscount && (
            <span className=" bg-orange-500 text-white text-[10px] px-2 py-1 rounded-full whitespace-nowrap">
              تخفیف ویژه
            </span>
          )}
          {item.badges && item.badges.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              {item.badges.map((badgeKey) => {
                const badgeInfo = badgeMap[badgeKey];
                if (!badgeInfo) return null;
                return (
                  <span
                    key={badgeKey}
                    className={`text-[10px] px-2 py-1 rounded-full shadow-sm ${badgeInfo.classes}`}
                  >
                    {badgeInfo.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
