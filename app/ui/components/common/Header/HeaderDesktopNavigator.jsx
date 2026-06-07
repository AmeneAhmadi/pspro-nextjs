"use client";
import { useState } from "react";
import { menuData } from "@/app/data/data";
import DesktopMenuItem from "./DesktopMenuItem";
import MegaMenuPanel from "./MegaMenuPanel";
import clsx from "clsx";

export default function HeaderDesktopNavigator({ isScrolled }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem =
    activeIndex !== null ? menuData.menuItems[activeIndex] : null;

  const closeMenu = () => setActiveIndex(null);

  return (
    <div className="relative flex-1" onMouseLeave={() => setActiveIndex(null)}>
      <nav className="flex items-center justify-center gap-6 px-4 bg-white relative z-50 w-full">
        {menuData.menuItems.map((item, index) => (
          <div key={index} onClick={closeMenu}>
            <DesktopMenuItem
              item={item}
              active={activeIndex === index}
              onHover={() => setActiveIndex(index)}
            />
          </div>
        ))}
      </nav>
      {/* mega menu*/}
      <MegaMenuPanel item={activeItem} onClose={closeMenu}/>
      {/* black overlay */}
      {activeItem && (
        <div
          className={clsx(
            "fixed inset-0 bg-black/40 z-40  pointer-events-none transition-opacity duration-300",
            isScrolled ? "top-1/7" : "top-1/5",
          )}
        ></div>
      )}
    </div>
  );
}
