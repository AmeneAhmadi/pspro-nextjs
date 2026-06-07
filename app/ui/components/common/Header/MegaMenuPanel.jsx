"use client";
import Link from "next/link";
import { useMemo } from "react";

export default function MegaMenuPanel({ item, onClose }) {
  const columnCount = useMemo(() => {
    if (!item?.children) return 1;

    const hasLevel3 = item.children.some(
      (category) => category.children && category.children.length > 0,
    );

    let totalItemsCount = 0;

    if (hasLevel3) {
      totalItemsCount = item.children.reduce((acc, category) => {
        return acc + 1 + (category.children ? category.children.length : 0);
      }, 0);
      return Math.min(3, Math.max(1, Math.ceil(totalItemsCount / 14)));
    } else {
      totalItemsCount = item.children.length;
      return Math.min(3, Math.max(1, Math.ceil(totalItemsCount / 8)));
    }
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="absolute right-0 top-full w-full bg-white shadow-2xl z-50 animate-dropdown rounded-bl-xl rounded-br-xl"
      dir="rtl"
    >
      <div className="flex gap-6 p-6">
        <div
          className="flex-1 gap-6"
          style={{
            columnCount: columnCount,
            columnGap: "1.5rem",
          }}
        >
          {item.children?.map((category, i) => (
            <div key={i} className="mb-4 break-inside-avoid">
              <Link
                href={`/category/${category.slug}`}
                onClick={onClose}
                className="block text-[var(--main-red)] font-bold mb-3 text-xs hover:text-[var(--dark-gray)] hover:font-normal transition-colors"
              >
                {category.title}
              </Link>

              {category.children && (
                <ul className="flex flex-col space-y-2 ">
                  {category.children.map((child, j) => (
                    <li key={j}>
                      <Link
                        href={`/category/${child.slug}`}
                        onClick={onClose}
                        className="block text-[11px] font-bold text-[var(--dark-gray)] hover:font-light transition-colors"
                      >
                        {child.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {item.image && (
          <div className="w-[350px] border-l border-gray-100 pl-2">
            <div className="sticky top-0  overflow-hidden  h-[400px]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
