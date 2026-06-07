import Link from "next/link";
import Image from "next/image";
export default function HeaderAds() {
  return (
    <div className="w-full sticky top-0 right-0">
      <Link href="/" className="hidden lg:flex items-center" target="_blank">
        <Image
          src="/assets/images/header-top.gif"
          alt="اطلاعیه"
          width={100}
          height={50}
          style={{
            width: "auto",
            height: "auto",
          }}
          priority
          className="w-full h-7 object-cover lg:h-auto "
        />
      </Link>
      <Link href="/" className="flex lg:hidden items-center" target="_blank">
        <Image
          src="/assets/images/header-top-mobile.gif"
          alt="اطلاعیه"
          width={100}
          height={50}
          style={{
            width: "auto",
            height: "auto",
          }}
          priority
          className="w-full h-7 object-cover lg:h-auto "
        />
      </Link>
    </div>
  );
}
