"use client";
import Link from "next/link";
import clsx from "clsx";

export default function DesktopMenuItem({ item, active, onHover }) {
  return (
    <div onMouseEnter={onHover} className="relative flex items-center h-full">
      <Link
        href={item.slug ? `/category/${item.slug}` : "/"}
        className={clsx(
          "text-xs font-bold pb-1 transition-all duration-200",
          active
            ? "text-[var(--dark-gray)] border-b-2 border-red-600 hover:text-[var(--light-blue)]"
            : "text-[var(--dark-gray)] border-b-2 border-transparent"
        )}
      >
        {item.title}
      </Link>
    </div>
  );
}
