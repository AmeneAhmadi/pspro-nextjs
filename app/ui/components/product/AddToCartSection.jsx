"use client";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/store/slices/cartSlice";
import { PiShoppingCart } from "react-icons/pi";
import { TbClock } from "react-icons/tb";
import clsx from "clsx";

export default function AddToCartSection({ product }) {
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

  // calculate final price: $price - (price * discount / 100)$
  const finalPrice = hasActiveDiscount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  return (
    <div
      className={clsx(
        "w-full border-y border-gray-200 flex flex-col justify-center px-2 py-1",
        "fixed bottom-0 right-0 sm:relative sm:border-y-0 bg-white sm:bg-transparent mt-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] sm:shadow-none",
      )}
    >
      {/* discount timer and main price */}
      {hasActiveDiscount && (
        <div className="flex items-center justify-between w-full px-2">
          {/* price and discount percent */}
          <div className="flex items-center gap-1">
            <span className="text-[#ff7600] px-1.5 py-0.5 rounded-md text-xs ">
              {product.discount}% -
            </span>
            <span className="text-gray-800 line-through text-xs sm:text-sm">
              {product.price.toLocaleString()} تومان
            </span>
          </div>
          {/* timer */}
          <div
            className="flex items-center gap-1 text-[#ff7600] text-xs px-2 py-1"
            dir="ltr"
          >
            <TbClock className="w-4 h-4" />
            <span>
              {String(timeLeft.hours).padStart(2, "0")}:
              {String(timeLeft.minutes).padStart(2, "0")}:
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
        </div>
      )}

      {/* buy button */}
      {product.stock > 0 ? (
        <button
          onClick={handleAddToCart}
          className={clsx(
            "flex items-center justify-center text-white w-full px-4 py-3 rounded-xl gap-1 cursor-pointer transition-colors text-xl relative",
            hasActiveDiscount
              ? "bg-[linear-gradient(to_right,#fa2,#f70)] shadow-[0_10px_10px_-10px_#f40] hover:text-orange-900 hover:shadow-[0_10px_10px_-10px_#c23501]"
              : "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1] hover:text-green-800 hover:shadow-[0_10px_10px_-10px_#017e0c]",
          )}
        >
          <span className="font-bold">{finalPrice.toLocaleString()}</span>
          <span className="text-sm font-light mt-1">تومان</span>
          <div
            className={clsx(
              "absolute left-4 py-1 px-3 rounded-xl transition-colors",
              hasActiveDiscount ? "bg-[#ff8409]" : "bg-[#52da8f]",
            )}
          >
            <PiShoppingCart size={30} />
          </div>
        </button>
      ) : product.stopped ? (
        <div
          className={clsx(
            "flex items-center justify-center w-full px-4 py-3 rounded-xl cursor-pointer",
            "bg-[radial-gradient(#fff,#ddd)] text-[#888] hover:text-black text-xl",
          )}
        >
          <span>توقف تولید</span>
        </div>
      ) : (
        <div
          className={clsx(
            "flex items-center justify-center text-white hover:text-black w-full px-4 py-3 rounded-xl cursor-pointer",
            "bg-[linear-gradient(to_right,#f54,#c34)] shadow-[0_10px_10px_-10px_#f01] text-xl",
          )}
        >
          <span>ناموجود</span>
        </div>
      )}
    </div>
  );
}
