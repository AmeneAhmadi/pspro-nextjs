"use client";
import { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import { PiShoppingCart, PiCaretDownBold } from "react-icons/pi";
import { useSelector } from "react-redux";
import CartItem from "../../cart/CartItem";
import Link from "next/link";

export default function HeaderDesktopCart({ isScrolled }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false); //avoid hydration error
  const dropdownRef = useRef(null);
  const cartItems = useSelector((state) => state.cart.cartItems);

  // Wait for client-side mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Calculate items and prices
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

  const isEmpty = totalItems === 0;

  // Show placeholder until mounted
  if (!mounted) {
    return (
      <div
        className={clsx(
          "flex items-center justify-between py-2 rounded-xl gap-2 mt-1.5",
          "overflow-hidden transition-all duration-1000 cursor-pointer",
          isScrolled ? "px-3" : "px-5 w-60",
          "bg-[var(--light-gray)]",
        )}
      >
        <div className="relative flex items-center">
          <PiShoppingCart size={25} />
        </div>
        <div
          className={clsx(
            "flex-1 items-center justify-center gap-1 text-xs font-bold",
            isScrolled ? "hidden" : "block",
          )}
        >
          <h5 className="flex-1 text-center">سبد خرید خالی است !</h5>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={dropdownRef}
      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      className={clsx(
        "flex items-center justify-between py-2 rounded-xl gap-2 mt-1.5",
        "overflow-hidden transition-all duration-1000 cursor-pointer",
        isScrolled ? "px-3" : "px-5 w-60",
        isEmpty
          ? "bg-[var(--light-gray)] hover:bg-gray-300"
          : "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1] hover:shadow-[0_10px_10px_-8px_#01aa0f] text-white",
      )}
    >
      <div className="relative flex items-center">
        <PiShoppingCart size={25} />
        {!isEmpty && (
          <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </div>
      <div
        className={clsx(
          "flex-1 items-center justify-center gap-1 text-xs font-bold",
          isScrolled ? "hidden" : "block",
        )}
      >
        {isEmpty ? (
          <h5 className="flex-1 text-center">سبد خرید خالی است !</h5>
        ) : (
          <div className="flex items-center gap-2">
            <h5 className="text-xs flex-1 text-center">
              {totalPrice.toLocaleString()} تومان
            </h5>
            <PiCaretDownBold
              size={14}
              className={clsx(
                "transition-transform duration-300",
                isDropdownOpen && "rotate-180",
              )}
            />
          </div>
        )}
      </div>

      {isDropdownOpen && !isEmpty && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={clsx(
            "absolute top-full left-6 w-60 bg-white rounded-b-xl z-50 overflow-hidden text-gray-800",
            "shadow-[inset_0_35px_10px_-25px_rgba(0,0,0,0.1),0_5px_10px_#0005]",
          )}
        >
          <div
            className={clsx(
              "max-h-60 overflow-y-auto p-3",
              "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            )}
          >
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} variant="desktop" />
            ))}
          </div>

          <div className="p-3 border-t-3 border-t-gray-200 flex flex-col gap-3">
            <div className="flex w-full items-center justify-between">
              <p className="text-xs text-gray-500 font-bold">جمع:</p>
              <p className="text-[#28a745] text-xs font-bold">
                {totalPrice.toLocaleString()} تومان
              </p>
            </div>
            <Link
              href={"/cart"}
              onClick={() => setIsDropdownOpen(false)}
              className={clsx(
                "flex items-center justify-center text-white hover:text-black w-full py-1.5 px-2 rounded-xl cursor-pointer",
                "bg-[linear-gradient(to_right,#f54,#c34)] shadow-[0_10px_10px_-10px_#f01] text-sm",
              )}
            >
              مشاهده سبد خرید
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
