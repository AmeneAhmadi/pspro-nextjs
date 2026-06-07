
import HeaderDesktopSearch from "./HeaderDesktopSearch";
import HeaderDesktopNavigator from "./HeaderDesktopNavigator";
import HeaderDesktopCart from "./HeaderDesktopCart";
import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";

export default function HeaderDesktopBottom({ isScrolled }) {
  return (
    <div className="relative flex justify-between items-center w-full px-6 py-1 bg-white z-50">
      <HeaderDesktopSearch />
      <HeaderDesktopNavigator isScrolled={isScrolled} />
      <HeaderDesktopCart isScrolled={isScrolled} />

      {/* logo */}
      <div className={clsx("ms-1", isScrolled ? "block" : "hidden")}>
        <Link className="group flex items-center justify-center w-28" href="/">
        {/* images changes in hover */}
          <Image
            src="/assets/images/logo-desktop-b.png"
            alt="logo"
            width={60}
            height={60}
            style={{ width: "auto", height: "auto" }}
            priority
            className="object-contain block group-hover:hidden"
          />
          <Image
            src="/assets/images/logo-desktop-h.png"
            alt="logo"
            width={60}
            height={60}
            style={{ width: "auto", height: "auto" }}
            priority
            className="object-contain hidden group-hover:block"
          />
        </Link>
      </div>
    </div>
  );
}
