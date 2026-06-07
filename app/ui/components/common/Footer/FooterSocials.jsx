import Link from "next/link";
import Image from "next/image";
import { socialNetworkData } from "@/app/data/data";
import clsx from "clsx";
export default function FooterSocials() {
  const { socialNetworks } = socialNetworkData;

  return (
    <div className="flex flex-col items-center justify-center lg:hidden gap-4 w-full">
      <ul className="flex items-center justify-center gap-2 w-full">
        {socialNetworks.map((item, index) => (
          <li key={index}>
            <Link className="flex items-center justify-center" href={item.href}>
              <Image
                src={item.image}
                alt={item.title}
                width={60}
                height={60}
                style={{ width: "auto", height: "auto" }}
                priority
                className="object-contain"
              />
            </Link>
          </li>
        ))}
      </ul>
      {/* e-namad */}
      <Link
        className={clsx(
          "flex items-center justify-center w-64 rounded-3xl py-1 px-2",
          "bg-[linear-gradient(to_top_left,#9b37ff,#3D39FF)] shadow-[0_25px_25px_-20px_#7154dc]"
        )}
        href="/"
      >
        <Image
          src="/assets/images/footer/enamad.png"
          alt="enamad"
          width={60}
          height={60}
          style={{ width: "auto", height: "auto" }}
          priority
          className="object-contain"
        />
      </Link>
      {/* torob */}
      <Link
        className={clsx(
          "flex items-center justify-center w-68 rounded-3xl px-2",
          
        )}
        href="/"
      >
        <Image
          src="/assets/images/footer/torob-mobile.png"
          alt="enamad"
          width={60}
          height={60}
          style={{ width: "auto", height: "auto" }}
          priority
          className="object-contain"
        />
      </Link>
    </div>
  );
}
