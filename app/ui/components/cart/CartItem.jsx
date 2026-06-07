import Image from "next/image";
import clsx from "clsx";
import { useDispatch } from "react-redux";
import { removeFromCart } from "@/app/store/slices/cartSlice";

export default function CartItem({ item, variant = "desktop" }) {
  const dispatch = useDispatch();

  const finalPrice = item.discount
    ? item.price - (item.price * item.discount) / 100
    : item.price;

  const isDesktop = variant === "desktop";

  return (
    <div className={clsx("flex items-start", isDesktop ? "gap-1 py-1" : "gap-4 py-3")}>
      <div className={clsx("flex items-center", isDesktop ? "gap-1" : "gap-4 w-full")}>
        <div className="flex-shrink-0 flex items-center justify-center">
          <Image
            src={item.images[0]}
            alt={item.slug}
            width={isDesktop ? 60 : 100}
            height={isDesktop ? 60 : 100}
            style={{
              width: "auto",
              height: "auto",
              maxHeight: isDesktop ? "80px" : "120px",
              maxWidth: isDesktop ? "70px" : "100px",
            }}
            priority
            className="object-contain"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <p className={clsx("font-semibold text-gray-700 line-clamp-1 break-words", isDesktop ? "text-xs" : "text-sm")}>
            {item.titleFa}
          </p>
          <p className={clsx("text-gray-600 truncate", isDesktop ? "text-[10px]" : "text-xs")}>
            {item.model}
          </p>
          <p className={clsx("text-[#28a745] font-bold", isDesktop ? "text-[10px]" : "text-sm mt-2")}>
            {finalPrice.toLocaleString()} تومان
          </p>
          <p className={clsx("text-gray-500", isDesktop ? "text-[10px]" : "text-xs")}>
            {item.quantity} عدد
          </p>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          dispatch(removeFromCart(item.id));
        }}
        className={clsx(
          "flex-shrink-0 flex items-center justify-center rounded transition-colors cursor-pointer self-center me-1",
          isDesktop 
            ? "w-4 h-4 bg-red-500 text-white hover:text-red-950" 
            : "w-8 h-8 bg-white text-red-500 hover:bg-red-50 !shadow-[0_0.15rem_0.40rem_rgba(0,0,0,0.25)] text-3xl"
        )}
        aria-label="حذف محصول"
      >
        ×
      </button>
    </div>
  );
}
