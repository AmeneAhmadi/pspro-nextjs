"use client";
import { useState, useEffect } from "react";
import HeaderDesktopTop from "./HeaderDesktopTop";
import HeaderDesktopBottom from "./HeaderDesktopBottom";
export default function HeaderDesktop(params) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 30) {
        setIsScrolled(false);
      }

      if (currentScrollY >= 30) {
        setIsScrolled(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <div className="relative w-full z-[100]">
      <div className="hidden lg:flex flex-col w-full items-center justify-center">
        {!isScrolled && <HeaderDesktopTop />}
        {/* navigator */}
        <HeaderDesktopBottom isScrolled={isScrolled} />
        <div></div>
      </div>
    </div>
  );
}
