"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { IoIosClose, IoMdTv } from "react-icons/io";
import { FaAngleDown, FaAngleUp, FaSquareLetterboxd } from "react-icons/fa6";
import { PiToolboxLight } from "react-icons/pi";

export default function MobileMenu({ menuItems, onClose }) {
  const [activeLevel1, setActiveLevel1] = useState(null);
  const [activeLevel2, setActiveLevel2] = useState(null);

  const toggleLevel1 = (index) => {
    setActiveLevel1(activeLevel1 === index ? null : index);
    setActiveLevel2(null);
  };

  const toggleLevel2 = (index) => {
    setActiveLevel2(activeLevel2 === index ? null : index);
  };

  return (
    <>
      {/* black overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-[100] transition-opacity duration-1000"
        onClick={onClose}
      ></div>
      {/* menu panel */}
      <div
        className={clsx(
          "fixed top-0 right-0 w-[280px] sm:w-[320px] h-screen bg-white z-[110] transform",
          " transition-transform duration-5000 ease-in-out flex flex-col shadow-2xl"
        )}
      >
        {/* top part close button and logo */}
        <div className="flex items-center justify-between py-6 px-3 shrink-0">
          <button onClick={onClose} className="text-gray-500">
            <IoIosClose size={32} />
          </button>
          <div className="w-32">
            <Link href="/" onClick={onClose} className="flex items-center">
              <Image
                src="/assets/images/logo-mobile-menu.png"
                alt="pspro"
                width={100}
                height={50}
                style={{ width: "auto", height: "auto" }}
                priority
                className="object-contain"
              />
            </Link>
          </div>
        </div>

        {/* menu */}
        <nav
          className="flex-1 overflow-y-auto pb-20 px-3"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

          <ul className="flex flex-col border-b-3 border-b-gray-200 pb-1">
            {menuItems.map((item, index) => {
              const hasLevel2 = item.children && item.children.length > 0;
              const isLevel1Open = activeLevel1 === index;

              return (
                <li key={index}>
                  {hasLevel2 ? (
                    <div className="flex flex-col">
                      {/* --- Level 1 : Split Click --- */}
                      <div className="flex items-center justify-between w-full">
                        <Link
                          href={item.slug ? `/category/${item.slug}` : "/"}
                          onClick={onClose}
                          className={clsx(
                            "flex-1 p-4 text-sm font-bold transition-colors",
                            isLevel1Open
                              ? "text-[var(--main-blue)]"
                              : "text-gray-900"
                          )}
                        >
                          {item.title}
                        </Link>
                        <button
                          onClick={() => toggleLevel1(index)}
                          className="p-4 text-gray-500"
                        >
                          {isLevel1Open ? (
                            <FaAngleUp size={16} />
                          ) : (
                            <FaAngleDown size={16} />
                          )}
                        </button>
                      </div>

                      {/* level 2 items */}
                      <div
                        className={clsx(
                          "overflow-hidden transition-all duration-300 ease-in-out",
                          isLevel1Open
                            ? "max-h-[2000px] opacity-100 py-1"
                            : "max-h-0 opacity-0"
                        )}
                      >
                        <ul className="flex flex-col pe-4 pr-6">
                          {item.children.map((child, childIdx) => {
                            const hasLevel3 =
                              child.children && child.children.length > 0;
                            const isLevel2Open = activeLevel2 === childIdx;

                            return (
                              <li key={childIdx} className="py-1">
                                {hasLevel3 ? (
                                  <div className="flex flex-col">
                                    {/* --- Level 2 : Split Click --- */}
                                    <div className="flex items-center justify-between w-full">
                                      <Link
                                        href={
                                          child.slug
                                            ? `/category/${child.slug}`
                                            : "/"
                                        }
                                        onClick={onClose}
                                        className={clsx(
                                          "flex-1 py-2 text-sm font-medium transition-colors",
                                          isLevel2Open
                                            ? "text-[var(--main-blue)]"
                                            : "text-gray-900"
                                        )}
                                      >
                                        {child.title}
                                      </Link>
                                      <button
                                        onClick={() => toggleLevel2(childIdx)}
                                        className="p-2 text-gray-500"
                                      >
                                        {isLevel2Open ? (
                                          <FaAngleUp size={14} />
                                        ) : (
                                          <FaAngleDown size={14} />
                                        )}
                                      </button>
                                    </div>

                                    {/* level 3 items */}
                                    <div
                                      className={clsx(
                                        "overflow-hidden transition-all duration-300 ease-in-out",
                                        isLevel2Open
                                          ? "max-h-[1000px] opacity-100 mt-2"
                                          : "max-h-0 opacity-0"
                                      )}
                                    >
                                      <ul className="flex flex-col pr-2 gap-3">
                                        {child.children.map((sub, subIdx) => (
                                          <li key={subIdx}>
                                            <Link
                                              href={
                                                sub.slug
                                                  ? `/category/${sub.slug}`
                                                  : "/"
                                              }
                                              onClick={onClose}
                                              className="block text-sm text-gray-900 py-1"
                                            >
                                              {sub.title}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                ) : (
                                  <Link
                                    href={
                                      child.slug
                                        ? `/category/${child.slug}`
                                        : "/"
                                    }
                                    onClick={onClose}
                                    className="block w-full py-2 text-sm text-gray-900"
                                  >
                                    {child.title}
                                  </Link>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.slug ? `/category/${item.slug}` : "/"}
                      onClick={onClose}
                      className="block w-full p-4 text-sm font-bold text-gray-900"
                    >
                      {item.title}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 px-3 py-6">
            <PiToolboxLight size={32} className="text-gray-500" />
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center text-sm font-medium"
            >
              خرید کالا/خدمات درخواستی
            </Link>
          </div>
        </nav>

        <div className="flex items-center justify-around gap-2 px-3 py-6">
          <Link
            href="/"
            className="flex items-center bg-gray-200 rounded-4xl px-6 py-3"
            target="_blank"
          >
            <IoMdTv size={35} />
          </Link>
          <Link
            href="/"
            className="flex items-center bg-gray-200 rounded-4xl px-6 py-3"
            target="_blank"
          >
            <FaSquareLetterboxd size={35} />
          </Link>
        </div>
      </div>
    </>
  );
}
