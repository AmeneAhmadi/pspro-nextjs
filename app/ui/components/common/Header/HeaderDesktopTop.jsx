// "use client";
// import { useState, useRef, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { logout } from "@/app/store/slices/authSlice";
// import Link from "next/link";
// import Image from "next/image";
// import {
//   PiUser,
//   PiPhoneThin,
//   PiCaretDown,
//   PiPackage,
//   PiHeart,
//   PiSignOut,
// } from "react-icons/pi";
// import { FaSquareLetterboxd } from "react-icons/fa6";
// import { IoMdTv } from "react-icons/io";

// export default function HeaderDesktopTop() {
//   const [isMounted, setIsMounted] = useState(false);

//   const dispatch = useDispatch();
//   const { isAuthenticated, user } = useSelector((state) => state.auth);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);
//   const handleLogout = () => {
//     dispatch(logout());
//     setIsDropdownOpen(false);
//   };

//   return (
//     <div className="w-full flex justify-between items-center px-6 pt-3 relative z-[60]">
//       {/* right */}
//       <div className="flex items-center gap-1 text-xs font-semibold">
//         {!isMounted ? (
//           <div className="flex items-center gap-1">
//             <PiUser size={25} className="ms-1" />
//             <Link
//               href="/login"
//               className="flex items-center hover:text-[var(--main-blue)]"
//             >
//               ورود
//             </Link>
//           </div>
//         ) : isAuthenticated ? (
//           // authenticated
//           <div className="relative flex items-center gap-1" ref={dropdownRef}>
//             <p>سلام</p>
//             <button
//               onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//               className="flex items-center gap-1 hover:text-[var(--main-blue)] transition-colors"
//             >
//               <span>{user?.firstName}</span>
//               <span>{user?.lastName}</span>

//               <PiCaretDown
//                 size={14}
//                 className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
//               />
//             </button>

//             {/* Dropdown Menu */}
//             {isDropdownOpen && (
//               <div className="absolute top-full right-0 w-48 z-[70] bg-white border border-gray-100 rounded-lg shadow-lg py-2 flex flex-col text-gray-700">
//                 <Link
//                   href="/profile"
//                   className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
//                   onClick={() => setIsDropdownOpen(false)}
//                 >
//                   <PiUser size={18} />
//                   <span>حساب کاربری</span>
//                 </Link>
//                 <Link
//                   href="/profile/orders"
//                   className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
//                   onClick={() => setIsDropdownOpen(false)}
//                 >
//                   <PiPackage size={18} />
//                   <span>سفارش‌ها</span>
//                 </Link>
//                 <Link
//                   href="/profile/favorites"
//                   className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
//                   onClick={() => setIsDropdownOpen(false)}
//                 >
//                   <PiHeart size={18} />
//                   <span>علاقه‌مندی‌ها</span>
//                 </Link>
//                 <div className="border-t border-gray-100 my-1"></div>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center cursor-pointer gap-2 px-4 py-2 text-red-500 hover:bg-red-50 w-full text-right transition-colors"
//                 >
//                   <PiSignOut size={18} />
//                   <span>خروج</span>
//                 </button>
//               </div>
//             )}
//           </div>
//         ) : (
//           // not authenticated
//           <div className="flex items-center gap-1">
//             <PiUser size={25} className="ms-1" />
//             <Link
//               href="/login"
//               className="flex items-center hover:text-[var(--main-blue)]"
//             >
//               ورود
//             </Link>
//           </div>
//         )}

//         <span className="font-light mx-1"> | </span>
//         {!isMounted ? (
//           <Link
//             href="/register"
//             className="flex items-center hover:text-[var(--main-blue)]"
//           >
//             ثبت نام
//           </Link>
//         ) : isAuthenticated ? (
//           <Link
//             href="/track-order"
//             className="flex items-center hover:text-[var(--main-blue)]"
//           >
//             پیگیری سفارش
//           </Link>
//         ) : (
//           <Link
//             href="/register"
//             className="flex items-center hover:text-[var(--main-blue)]"
//           >
//             ثبت نام
//           </Link>
//         )}
//       </div>

//       {/* logo */}
//       <div className="flex items-center justify-center">
//         <Link href="/" className="flex items-center">
//           <Image
//             src="/assets/images/header-logo.svg"
//             alt="pspro"
//             width={100}
//             height={50}
//             style={{
//               width: "auto",
//               height: "auto",
//             }}
//             priority
//             className="object-contain"
//           />
//         </Link>
//       </div>

//       {/* left */}
//       <div className="flex items-center gap-2 text-sm font-semibold">
//         <div className="flex items-center">
//           <PiPhoneThin size={22} className="rotate-90" />
//           <Link
//             href="/"
//             className="text-[var(--light-blue)] hover:text-[var(--main-blue)]"
//             target="_blank"
//           >
//             021-91010500
//           </Link>
//         </div>
//         <Link
//           href="/"
//           className="flex items-center hover:text-[var(--mid-gray)]"
//           target="_blank"
//         >
//           <IoMdTv size={25} className="ms-1" />
//         </Link>
//         <span className="font-light"> | </span>
//         <Link
//           href="/"
//           className="flex items-center hover:text-[var(--mid-gray)]"
//           target="_blank"
//         >
//           <FaSquareLetterboxd size={25} className="ms-1" />
//         </Link>
//       </div>
//     </div>
//   );
// }
"use client";
import { useState, useRef, useEffect } from "react";
// تغییر ۱: ایمپورت کردن هوک‌های NextAuth
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import {
  PiUser,
  PiPhoneThin,
  PiCaretDown,
  PiPackage,
  PiHeart,
  PiSignOut,
} from "react-icons/pi";
import { FaSquareLetterboxd } from "react-icons/fa6";
import { IoMdTv } from "react-icons/io";

export default function HeaderDesktopTop() {
  const [isMounted, setIsMounted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // تغییر ۲: استفاده از useSession به جای Redux
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const user = session?.user; // اطلاعات کاربر از سشن گرفته می‌شود

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // تغییر ۳: استفاده از signOut
  const handleLogout = async () => {
    setIsDropdownOpen(false);
    await signOut({ redirect: false }); // خارج شدن کاربر
  };

  // تا زمانی که وضعیت سشن مشخص نشده یا کامپوننت مونت نشده، حالت لودینگ/مهمان نشان داده شود
  const isLoading = !isMounted || status === "loading";

  return (
    <div className="w-full flex justify-between items-center px-6 pt-3 relative z-[60]">
      {/* right */}
      <div className="flex items-center gap-1 text-xs font-semibold">
        {isLoading ? (
          <div className="flex items-center gap-1">
            <PiUser size={25} className="ms-1" />
            <Link
              href="/login"
              className="flex items-center hover:text-[var(--main-blue)]"
            >
              ورود
            </Link>
          </div>
        ) : isAuthenticated ? (
          // authenticated
          <div className="relative flex items-center gap-1" ref={dropdownRef}>
            <p>سلام</p>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1 hover:text-[var(--main-blue)] transition-colors"
            >
              <span>{user?.firstName}</span>
              <span>{user?.lastName}</span>

              <PiCaretDown
                size={14}
                className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-full right-0 w-48 z-[70] bg-white border border-gray-100 rounded-lg shadow-lg py-2 flex flex-col text-gray-700">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <PiUser size={18} />
                  <span>حساب کاربری</span>
                </Link>
                <Link
                  href="/profile/orders"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <PiPackage size={18} />
                  <span>سفارش‌ها</span>
                </Link>
                <Link
                  href="/profile/favorites"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 hover:text-[var(--main-blue)] transition-colors"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <PiHeart size={18} />
                  <span>علاقه‌مندی‌ها</span>
                </Link>
                <div className="border-t border-gray-100 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="flex items-center cursor-pointer gap-2 px-4 py-2 text-red-500 hover:bg-red-50 w-full text-right transition-colors"
                >
                  <PiSignOut size={18} />
                  <span>خروج</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          // not authenticated
          <div className="flex items-center gap-1">
            <PiUser size={25} className="ms-1" />
            <Link
              href="/login"
              className="flex items-center hover:text-[var(--main-blue)]"
            >
              ورود
            </Link>
          </div>
        )}

        <span className="font-light mx-1"> | </span>
        {isLoading ? (
          <Link
            href="/register"
            className="flex items-center hover:text-[var(--main-blue)]"
          >
            ثبت نام
          </Link>
        ) : isAuthenticated ? (
          <Link
            href="/track-order"
            className="flex items-center hover:text-[var(--main-blue)]"
          >
            پیگیری سفارش
          </Link>
        ) : (
          <Link
            href="/register"
            className="flex items-center hover:text-[var(--main-blue)]"
          >
            ثبت نام
          </Link>
        )}
      </div>

      {/* logo */}
      <div className="flex items-center justify-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/images/header-logo.svg"
            alt="pspro"
            width={100}
            height={50}
            style={{
              width: "auto",
              height: "auto",
            }}
            priority
            className="object-contain"
          />
        </Link>
      </div>

      {/* left */}
      <div className="flex items-center gap-2 text-sm font-semibold">
        <div className="flex items-center">
          <PiPhoneThin size={22} className="rotate-90" />
          <Link
            href="/"
            className="text-[var(--light-blue)] hover:text-[var(--main-blue)]"
            target="_blank"
          >
            021-91010500
          </Link>
        </div>
        <Link
          href="/"
          className="flex items-center hover:text-[var(--mid-gray)]"
          target="_blank"
        >
          <IoMdTv size={25} className="ms-1" />
        </Link>
        <span className="font-light"> | </span>
        <Link
          href="/"
          className="flex items-center hover:text-[var(--mid-gray)]"
          target="_blank"
        >
          <FaSquareLetterboxd size={25} className="ms-1" />
        </Link>
      </div>
    </div>
  );
}
