"use client";
import { useState, useEffect } from "react";
import HeaderAds from "./HeaderAds";
import HeaderDesktop from "./HeaderDesktop";
import HeaderMobile from "./HeaderMobile";

export default function Header({ onCartOpen }) {
  return (
    <header className="sticky top-0 left-0 right-0 z-[999] transition-all duration-300 w-full bg-white">
      <div className="mx-auto flex flex-col justify-center items-center">
        {/* top advertise */}
        <HeaderAds />
        {/* header desktop */}
        <HeaderDesktop />
        {/* header mobile */}
        <HeaderMobile />
      </div>
    </header>
  );
}
