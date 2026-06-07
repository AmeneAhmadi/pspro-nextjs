"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { PiTrash, PiX } from "react-icons/pi";
import clsx from "clsx";
import { clearCart } from "../store/slices/cartSlice";
import PageCartItem from "../ui/components/cart/PageCartItem";

export default function CartPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const { status } = useSession();

  const [isMounted, setIsMounted] = useState(false);
  const [showWarning, setShowWarning] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?redirect=/cart");
    }
  }, [status, router]);

  if (!isMounted || status === "loading" || status === "unauthenticated")
    return null;

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = cartItems.reduce((total, item) => {
    let itemPrice = item.price;
    const now = new Date();

    const isDiscountValid =
      item.discount &&
      (!item.discountUntil || new Date(item.discountUntil) > now);

    if (isDiscountValid) {
      itemPrice = item.price - (item.price * item.discount) / 100;
    }

    return total + itemPrice * item.quantity;
  }, 0);
  const hasOutOfStock = cartItems.some(
    (item) => item.quantity > (item.stock || 10),
  );

  // Coupon section defined as a variable to be used in both mobile and desktop views
  const CouponSection = (
    <div className="bg-transparent md:bg-white md:shadow-[0_2px_14px_0px_rgba(0,0,0,0.27)] rounded-xl md:p-4 mt-2">
      <h4 className="text-sm font-bold text-gray-800 mb-3">
        من یک کوپن تخفیف دارم
      </h4>
      <div className="relative flex items-center w-full lg:w-1/2">
        <input
          type="text"
          name="coupon"
          placeholder="کد کوپن"
          className="w-full border border-gray-300 rounded-xl py-1.5 px-4 focus:outline-none focus:border-red-400"
        />
        <button
          className={clsx(
            "absolute left-0 md:left-6 bg-[#ff4040] shadow-[0px_4px_11px_3px_#ff9d9d] text-white",
            "rounded-xl px-4 py-2 text-sm font-bold ml-0 md:-ml-7 min-w-[100px]",
          )}
        >
          اعمال
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6 relative pb-24 md:pb-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Right column */}
        <div className="w-full flex flex-col gap-2">
          {/* Warning message (above item list and aligned with it) */}
          {showWarning && (
            <div
              className={clsx(
                "w-full bg-[#ffaeb5] text-[#bd0717] text-xs py-1.5 px-3 rounded-lg",
                "flex items-center justify-between",
              )}
            >
              <span>
                کالاهای مشخص شده با رنگ قرمز در انبار موجود نبوده و یا به این
                تعداد موجود نمی باشد!
              </span>
              <button
                onClick={() => setShowWarning(false)}
                className="text-gray-700 hover:text-black cursor-pointer"
              >
                <PiX size={12} />
              </button>
            </div>
          )}

          {/* Cart header (only on desktop, outside container) */}
          <div className="hidden md:flex items-center justify-between bg-transparent px-2">
            <div className="flex items-center gap-2 font-bold">
              <span className="text-sm text-gray-800">سبد خرید شما:</span>
              <span className="text-sm text-gray-500">{totalItems} کالا</span>
            </div>
            <button
              onClick={() => dispatch(clearCart())}
              className="text-gray-800 flex items-center gap-1 text-xs cursor-pointer hover:text-red-500"
            >
              حذف کامل سبد خرید
              <PiTrash size={15} />
            </button>
          </div>

          {/* Cart items container */}
          <div className="bg-white rounded-xl p-4 shadow-[0_2px_14px_0px_rgba(0,0,0,0.27)] flex flex-col gap-4">
            <div className="flex md:hidden items-center justify-between border-b border-b-gray-200 pb-3">
              <div className="flex items-center gap-2 font-bold">
                <span className="text-[10px] text-gray-800">سبد خرید شما:</span>
                <span className="text-[10px] text-gray-500">
                  {totalItems} کالا
                </span>
              </div>
              <button
                onClick={() => dispatch(clearCart())}
                className="text-gray-800 flex items-center gap-1 text-[10px] cursor-pointer hover:text-red-500"
              >
                حذف کامل سبد خرید
                <PiTrash size={15} />
              </button>
            </div>

            {cartItems.map((item) => (
              <PageCartItem key={item.id} item={item} />
            ))}

            {cartItems.length === 0 && (
              <div className="text-center py-10 text-gray-500">
                سبد خرید شما خالی است.
              </div>
            )}
          </div>

          {/* Display coupon on desktop (below item list) */}
          <div className="hidden md:block">{CouponSection}</div>
        </div>

        {/* Left column (1/3 of page width on desktop - invoice and checkout section) */}
        <div className="w-full md:w-1/3 mt-4 md:mt-0 flex flex-col gap-4">
          <div className="bg-white rounded-xl p-4 shadow-[0_2px_14px_0px_rgba(0,0,0,0.27)] flex flex-col gap-4">
            <div className="flex justify-between items-center text-gray-500 text-sm">
              <span>جمع جزء:</span>
              <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
            </div>

            <div className="flex justify-between items-center font-bold text-lg">
              <span className="text-gray-800">جمع:</span>
              <span className="text-green-600">
                {totalPrice.toLocaleString("fa-IR")} تومان
              </span>
            </div>

            <div className="w-full h-[1px] bg-gray-200 my-2"></div>

            <p className="text-xs text-gray-500 leading-relaxed text-justify">
              کالاهای موجود در سبد خرید، هنوز ثبت نشده اند.
              <br />
              برای ثبت سفارش روی دکمه ادامه خرید کلیک کنید.
            </p>

            <div className="hidden md:block mt-2">
              <button
                className={clsx(
                  "w-full bg-[#ff4040] shadow-[0px_4px_11px_3px_#ff9d9d] text-white",
                  "rounded-xl py-2 text-base transition hover:bg-red-600 cursor-pointer",
                )}
              >
                ادامه خرید
              </button>
            </div>
          </div>

          {/* Display coupon on mobile (below total box) */}
          <div className="block md:hidden">{CouponSection}</div>
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 z-[100]">
        <button className="w-full bg-[#ff4040] shadow-[0px_4px_11px_3px_#ff9d9d] text-white rounded-[16px] py-2.5 text-base font-bold transition hover:bg-red-500">
          ادامه خرید
        </button>
      </div>
    </div>
  );
}
