"use client";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { IoIosClose } from "react-icons/io";
import { useSelector } from "react-redux";
import CartItem from "../../cart/CartItem";

export default function HeaderMobileCart({ onClose }) {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const totalPrice = cartItems.reduce((total, item) => {
    const itemPrice = item.discount
      ? item.price - (item.price * item.discount) / 100
      : item.price;
    return total + itemPrice * item.quantity;
  }, 0);

  const isEmpty = totalItems === 0;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-start pt-[18vh] p-4">
      {/* black overlay */}
      <div
        className="absolute top-[18%] inset-0 bg-black/70 transition-opacity duration-300"
        onClick={onClose}
      ></div>
      {/* close button*/}
      <div className="relative z-[101] w-full max-w-sm flex justify-start mb-2">
        <button onClick={onClose} className="text-white">
          <IoIosClose size={40} />
        </button>
      </div>
      {/* main content box */}
      <div
        className={clsx(
          "relative w-full max-w-sm rounded-3xl bg-white p-4 z-[101]",
          "transform transition-all duration-500 ease-in-out shadow-2xl flex flex-col",
        )}
      >
        {isEmpty ? (
          // empty cart
          <div className="flex flex-col items-center py-6">
            <div className="w-full flex justify-center mb-6">
              <Image
                src="/assets/images/empty-cart.jpg"
                alt="empty-cart"
                width={120}
                height={60}
                style={{ width: "auto", height: "auto" }}
                priority
                className="object-contain"
              />
            </div>
            <h6 className="my-3 text-center font-bold text-gray-500">
              سبد خرید شما خالی است ! ! !
            </h6>
          </div>
        ) : (
          // full cart
          <>
            <div
              className={clsx(
                "w-full max-h-[45vh] overflow-y-auto pr-1 flex flex-col gap-2",
                "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
              )}
            >
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} variant="mobile" />
              ))}
            </div>

            {/* footer actions */}
            <div className=" flex items-center justify-between w-full py-2 border-t border-t-gray-300">
              <div className="flex flex-col gap-2">
                <div className="flex w-full items-center gap-2">
                  <p className="text-sm text-gray-500 font-bold">جمع:</p>
                  <p className="text-[#28a745] text-sm font-bold">
                    {totalPrice.toLocaleString()} تومان
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <h3 className="text-[10px] text-gray-600">تعداد کالا:</h3>
                  <span className="text-xs text-red-500">{totalItems} عدد</span>
                </div>
              </div>
              <Link
                href="/cart"
                onClick={onClose} // close modal when redirecting to cart page
                className={clsx(
                  "flex items-center justify-center text-gray-800 py-3 px-4 rounded-2xl cursor-pointer",
                  "bg-[#f7f7f7] text-sm",
                )}
              >
                مشاهده سبد
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
