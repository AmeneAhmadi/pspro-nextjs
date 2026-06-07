// import { useState, useEffect, useRef } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import Link from "next/link";
// import Image from "next/image";
// import {
//   PiUser,
//   PiPhoneThin,
//   PiHandbag,
//   PiUserCheck,
//   PiSignOut,
//   PiClipboardText,
// } from "react-icons/pi";
// import { IoIosMenu, IoIosArrowDown } from "react-icons/io";
// import { menuData } from "@/app/data/data";
// import MobileMenu from "./MobileMenu";
// import HeaderMobileCart from "./HeaderMobileCart";
// import HeaderMobileUser from "./HeaderMobileUser";
// import HeaderMobileSearch from "./HeaderMobileSearch";
// import clsx from "clsx";
// import { logout } from "@/app/store/slices/authSlice";

// export default function HeaderMobile() {
//   const [activePanel, setActivePanel] = useState(null); // 'menu' | 'cart' | 'user' | null
//   const [isMounted, setIsMounted] = useState(false); //avoid hydration error
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false); // dropdown user state

//   const cartItems = useSelector((state) => state.cart.cartItems);
//   const { isAuthenticated, user } = useSelector((state) => state.auth);

//   const dispatch = useDispatch();
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     setIsMounted(true);
//   }, []);
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsDropdownOpen(false);
//       }
//     };

//     if (isDropdownOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     } else {
//       document.removeEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isDropdownOpen]);

//   const { menuItems } = menuData;

//   const togglePanel = (panelName) => {
//     setActivePanel((prevPanel) => (prevPanel === panelName ? null : panelName));
//   };

//   const closePanel = () => setActivePanel(null);

//   const handleLogout = () => {
//     dispatch(logout());
//     setIsDropdownOpen(false);
//   };
//   // Calculate cart items
//   const displayItems = isMounted ? cartItems : [];

//   const totalItems = displayItems.reduce(
//     (total, item) => total + item.quantity,
//     0,
//   );
//   const isEmpty = totalItems === 0;

//   return (
//     <div className="flex lg:hidden flex-col w-full pb-2 px-3">
//       <div className="flex items-center justify-between w-full mt-1 py-2 text-gray-900 gap-2">
//         <div className="flex items-center gap-4 relative z-[105]">
//           <div className="flex items-center justify-center">
//             <button
//               onClick={() => togglePanel("menu")}
//               className="cursor-pointer"
//             >
//               <IoIosMenu size={35} />
//             </button>
//           </div>
//           <div className="relative flex items-center justify-center">
//             <button
//               onClick={() => togglePanel("cart")}
//               className={clsx("cursor-pointer", isEmpty ? "" : "text-red-500")}
//             >
//               <PiHandbag size={30} />
//             </button>
//             {!isEmpty && isMounted && (
//               <span className="absolute top-5 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
//                 {totalItems}
//               </span>
//             )}
//           </div>

//           {/* user */}
//           <div
//             className="flex items-center justify-center relative"
//             ref={dropdownRef}
//           >
//             {isMounted && isAuthenticated ? (
//               //authenticated
//               <>
//                 <button
//                   onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                   className="cursor-pointer flex items-center gap-1 text-green-600"
//                 >
//                   <PiUserCheck size={30} />
//                   <IoIosArrowDown
//                     size={14}
//                     className={clsx(
//                       "transition-transform",
//                       isDropdownOpen && "rotate-180",
//                     )}
//                   />
//                 </button>

//                 {/* user dropdown */}
//                 {isDropdownOpen && (
//                   <div className="absolute top-full right-0 mt-3 w-52 bg-white rounded-md shadow-xl border border-gray-100 py-2 z-[120] flex flex-col text-sm text-gray-800">
//                     <div className="px-4 py-2 font-medium text-center">
//                       {user?.firstName} {user?.lastName}
//                     </div>
//                     <hr className="border-gray-200 my-1" />
//                     <Link
//                       href="/profile/orders"
//                       onClick={() => setIsDropdownOpen(false)}
//                       className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition-colors"
//                     >
//                       <PiClipboardText size={20} />
//                       تاریخچه سفارش‌ها
//                     </Link>
//                     <button
//                       onClick={handleLogout}
//                       className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-right text-red-500"
//                     >
//                       <PiSignOut size={20} />
//                       خروج
//                     </button>
//                   </div>
//                 )}
//               </>
//             ) : (
//               //not authenticated
//               <button
//                 onClick={() => togglePanel("user")}
//                 className="cursor-pointer"
//               >
//                 <PiUser size={30} />
//               </button>
//             )}
//           </div>
//         </div>

//         {/* search */}
//         <div className="flex-1 hidden md:block">
//           <HeaderMobileSearch />
//         </div>

//         <div className="flex items-center gap-2">
//           <PiPhoneThin size={25} className="rotate-90" />
//           {/* logo */}
//           <div className="flex items-center justify-center w-24">
//             <Link href="/" className="flex items-center">
//               <Image
//                 src="/assets/images/logo-mobile.png"
//                 alt="pspro"
//                 width={100}
//                 height={50}
//                 style={{
//                   width: "auto",
//                   height: "auto",
//                 }}
//                 priority
//                 className="object-contain "
//               />
//             </Link>
//           </div>
//         </div>

//         {activePanel === "menu" && (
//           <MobileMenu menuItems={menuItems} onClose={closePanel} />
//         )}
//         {activePanel === "cart" && <HeaderMobileCart onClose={closePanel} />}
//         {activePanel === "user" && !isAuthenticated && (
//           <HeaderMobileUser onClose={closePanel} />
//         )}
//       </div>
//       {/* search */}
//       <div className="flex-1 md:hidden">
//         <HeaderMobileSearch />
//       </div>
//     </div>
//   );
// }
import { useState, useEffect, useRef } from "react";
// تغییر ۱: اضافه کردن هوک‌های NextAuth و حفظ useSelector فقط برای سبد خرید
import { useSelector } from "react-redux";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import {
  PiUser,
  PiPhoneThin,
  PiHandbag,
  PiUserCheck,
  PiSignOut,
  PiClipboardText,
} from "react-icons/pi";
import { IoIosMenu, IoIosArrowDown } from "react-icons/io";
import { menuData } from "@/app/data/data";
import MobileMenu from "./MobileMenu";
import HeaderMobileCart from "./HeaderMobileCart";
import HeaderMobileUser from "./HeaderMobileUser";
import HeaderMobileSearch from "./HeaderMobileSearch";
import clsx from "clsx";

export default function HeaderMobile() {
  const [activePanel, setActivePanel] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // استخراج اطلاعات سبد خرید از Redux
  const cartItems = useSelector((state) => state.cart.cartItems);

  // تغییر ۲: دریافت اطلاعات کاربر از NextAuth
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const user = session?.user;

  const dropdownRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const { menuItems } = menuData;

  const togglePanel = (panelName) => {
    setActivePanel((prevPanel) => (prevPanel === panelName ? null : panelName));
  };

  const closePanel = () => setActivePanel(null);

  // تغییر ۳: استفاده از signOut برای خروج
  const handleLogout = async () => {
    setIsDropdownOpen(false);
    await signOut({ redirect: false });
  };

  const displayItems = isMounted ? cartItems : [];

  const totalItems = displayItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );
  const isEmpty = totalItems === 0;

  // مدیریت حالت لودینگ
  const isLoading = !isMounted || status === "loading";

  return (
    <div className="flex lg:hidden flex-col w-full pb-2 px-3">
      <div className="flex items-center justify-between w-full mt-1 py-2 text-gray-900 gap-2">
        <div className="flex items-center gap-4 relative z-[105]">
          <div className="flex items-center justify-center">
            <button
              onClick={() => togglePanel("menu")}
              className="cursor-pointer"
            >
              <IoIosMenu size={35} />
            </button>
          </div>
          <div className="relative flex items-center justify-center">
            <button
              onClick={() => togglePanel("cart")}
              className={clsx("cursor-pointer", isEmpty ? "" : "text-red-500")}
            >
              <PiHandbag size={30} />
            </button>
            {!isEmpty && isMounted && (
              <span className="absolute top-5 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>

          {/* user */}
          <div
            className="flex items-center justify-center relative"
            ref={dropdownRef}
          >
            {isLoading ? (
               // در حالت لودینگ دکمه خام را نشان می‌دهیم تا پرش صفحه (layout shift) رخ ندهد
              <button className="cursor-pointer text-gray-300">
                 <PiUser size={30} />
              </button>
            ) : isAuthenticated ? (
              //authenticated
              <>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="cursor-pointer flex items-center gap-1 text-green-600"
                >
                  <PiUserCheck size={30} />
                  <IoIosArrowDown
                    size={14}
                    className={clsx(
                      "transition-transform",
                      isDropdownOpen && "rotate-180",
                    )}
                  />
                </button>

                {/* user dropdown */}
                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-3 w-52 bg-white rounded-md shadow-xl border border-gray-100 py-2 z-[120] flex flex-col text-sm text-gray-800">
                    <div className="px-4 py-2 font-medium text-center">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <hr className="border-gray-200 my-1" />
                    <Link
                      href="/profile/orders"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <PiClipboardText size={20} />
                      تاریخچه سفارش‌ها
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 transition-colors w-full text-right text-red-500"
                    >
                      <PiSignOut size={20} />
                      خروج
                    </button>
                  </div>
                )}
              </>
            ) : (
              //not authenticated
              <button
                onClick={() => togglePanel("user")}
                className="cursor-pointer"
              >
                <PiUser size={30} />
              </button>
            )}
          </div>
        </div>

        {/* search */}
        <div className="flex-1 hidden md:block">
          <HeaderMobileSearch />
        </div>

        <div className="flex items-center gap-2">
          <PiPhoneThin size={25} className="rotate-90" />
          {/* logo */}
          <div className="flex items-center justify-center w-24">
            <Link href="/" className="flex items-center">
              <Image
                src="/assets/images/logo-mobile.png"
                alt="pspro"
                width={100}
                height={50}
                style={{
                  width: "auto",
                  height: "auto",
                }}
                priority
                className="object-contain "
              />
            </Link>
          </div>
        </div>

        {activePanel === "menu" && (
          <MobileMenu menuItems={menuItems} onClose={closePanel} />
        )}
        {activePanel === "cart" && <HeaderMobileCart onClose={closePanel} />}
        {activePanel === "user" && !isAuthenticated && (
          <HeaderMobileUser onClose={closePanel} />
        )}
      </div>
      {/* search */}
      <div className="flex-1 md:hidden">
        <HeaderMobileSearch />
      </div>
    </div>
  );
}
