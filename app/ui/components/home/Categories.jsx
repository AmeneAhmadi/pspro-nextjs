import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { categoriesData } from "@/app/data/data";
export default function Categories() {
  const { mobileCategories, desktopCategories } = categoriesData;
  return (
    <section>
      <div className="max-w-screen-xl mx-auto lg:px-5">
        <div className="grid lg:hidden grid-cols-2 md:grid-cols-3 my-3 px-2 bg-transparent rounded-2xl gap-2">
          {mobileCategories.map((cat, index) => (
            <Link
              className="w-full"
              href={cat.slug ? `/category/${cat.slug}` : "/"}
              key={index}
            >
              <Image
                src={cat.image}
                alt={cat.slug}
                width={160}
                height={60}
                style={{ width: "auto", height: "auto" }}
                priority
                className="object-contain w-full rounded-3xl"
              />
            </Link>
          ))}
        </div>
        <div className="hidden lg:grid grid-cols-4 m-3 px-2 bg-transparent rounded-2xl gap-3">
          {desktopCategories.map((cat, index) => (
            <Link
              className={clsx(
                "w-full relative",
                (index === 0 || index === 5) && "col-span-2"
              )}
              href={cat.slug ? `/category/${cat.slug}` : "/"}
              key={`desk-${index}`}
            >
              <Image
                src={cat.image}
                alt={cat.slug}
                width={160}
                height={60}
                style={{ width: "auto", height: "auto" }}
                priority
                className="object-contain w-full h-full rounded-3xl"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
