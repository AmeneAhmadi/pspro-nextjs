import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
export default function FooterAbout() {
  return (
    <div className="flex items-center justify-center w-full text-[#3b3b3b]">
      {/* mobile */}
      <div className="flex lg:hidden flex-col items-center gap-2 pt-6">
        <div className="flex items-center justify-center gap-2">
          <p>درباره</p>
          <Link
            className={clsx("flex items-center justify-center w-24")}
            href="/"
          >
            <Image
              src="/assets/images/logo-mobile.png"
              alt="logo"
              width={60}
              height={60}
              style={{ width: "auto", height: "auto" }}
              priority
              className="object-contain"
            />
          </Link>
        </div>
        <div
          className={clsx(
            "flex items-center justify-center w-full px-4 pb-5",
            "bg-[linear-gradient(to_bottom,rgba(255,255,255,0),#ddd)] "
          )}
        >
          <p className="text-center text-xs leading-5">
            وبسایت فروشگاه Pspro - پی اس پرو از فروردین ماه سال ۱۳۹۵ افتتاح شد.
            در پی اس پرو می‌توانید نسبت به خرید پی اس فایو PS5، خرید بازی، اطلاع
            از قیمت PS5 و PS4، خرید بازی PS5 و PS4، خرید ایکس باکس و نینتندو
            سوییچ ۲ و انواع محصولات گیمینگ مانند لوازم جانبی پلی استیشن 5، خرید
            مانیتور گیمینگ، لوازم جانبی ایکس باکس و Nintendo Switch 2‌ اقدام
            کنید. همچنین خرید کامپیوتر و قطعات کامپیوتر در کنار قیمت بروز
            کامپیوتر و قطعات در فروشگاه قابل دسترس هستند. اعضای موسس فروشگاه با
            بیش از ۲۰ سال سابقه تجاری در زمینه بازی‌های ویدیویی، افتخار خدمت
            رسانی به دوستان و مشتریان گرامی را در قالب برندهای تجاری مختلف
            داشتند. تجربه‌ای که در این سال‌ها بدست آمد، اندوخته بزرگی بود که تیم
            ایستگاه بازی حرفه‌ای‌ها را در خلق برندی تازه یاری کرد. با اطمینان از
            اصل بودن کالاها و مجوزهای فروشگاه Pspro از ارگان‌های معتبر، نسبت به
            خرید کنسول بازی و انواع محصولات مرتبط اقدام کنید. فروشگاه ایستگاه
            بازی حرفه‌ای‌ها دارای نماد اعتماد الکترونیک از وزارت صنعت و معدن
            تجارت و مجوز رسمی بنیاد ملی بازی های رایانه‌ای از وزارت فرهنگ و
            ارشاد اسلامی است. همچنین تمامی فعالیت‌های این سایت تابع قوانین و
            مقررات جمهوری اسلامی ایران است. فروشگاه ایستگاه بازی حرفه‌ای‌ها
            تمامی کنسول‌های بازی را با ضمانت به‌فروش می‌رساند.
          </p>
        </div>
      </div>
      {/* desktop */}
      <div className="hidden lg:flex items-center justify-center bg-[#292929] w-full py-6">
        <div className=" max-w-screen-lg flex items-center justify-around gap-6">
            <div className="flex items-center justify-center gap-1.5">
          <Link
            className={clsx(
              "flex items-center justify-center w-[125px] rounded-lg bg-white py-0.5"
            )}
            href="#"
          >
            <Image
              src="/assets/images/footer/torob-135x135.png"
              alt="logo"
              width={60}
              height={60}
              style={{ width: "auto", height: "auto" }}
              priority
              className="object-contain"
            />
          </Link>
          <Link
            className={clsx(
              "flex items-center justify-center w-[115px] rounded-lg bg-white p-1"
            )}
            href="#"
          >
            <Image
              src="/assets/images/footer/enamad-desktop.png"
              alt="logo"
              width={60}
              height={60}
              style={{ width: "auto", height: "auto" }}
              priority
              className="object-contain"
            />
          </Link>
        </div>
        <div className="flex items-center justify-center">
          <p className="text-justify text-xs leading-5 text-white px-4">
            وبسایت فروشگاه Pspro - پی اس پرو از فروردین ماه سال ۱۳۹۵ افتتاح شد.
            در پی اس پرو می‌توانید نسبت به خرید پی اس فایو PS5، خرید بازی، اطلاع
            از قیمت PS5 و PS4، خرید بازی PS5 و PS4، خرید ایکس باکس و نینتندو
            سوییچ ۲ و انواع محصولات گیمینگ مانند لوازم جانبی پلی استیشن 5، خرید
            مانیتور گیمینگ، لوازم جانبی ایکس باکس و Nintendo Switch 2‌ اقدام
            کنید. همچنین خرید کامپیوتر و قطعات کامپیوتر در کنار قیمت بروز
            کامپیوتر و قطعات در فروشگاه قابل دسترس هستند. اعضای موسس فروشگاه با
            بیش از ۲۰ سال سابقه تجاری در زمینه بازی‌های ویدیویی، افتخار خدمت
            رسانی به دوستان و مشتریان گرامی را در قالب برندهای تجاری مختلف
            داشتند. تجربه‌ای که در این سال‌ها بدست آمد، اندوخته بزرگی بود که تیم
            ایستگاه بازی حرفه‌ای‌ها را در خلق برندی تازه یاری کرد. با اطمینان از
            اصل بودن کالاها و مجوزهای فروشگاه Pspro از ارگان‌های معتبر، نسبت به
            خرید کنسول بازی و انواع محصولات مرتبط اقدام کنید. فروشگاه ایستگاه
            بازی حرفه‌ای‌ها دارای نماد اعتماد الکترونیک از وزارت صنعت و معدن
            تجارت و مجوز رسمی بنیاد ملی بازی های رایانه‌ای از وزارت فرهنگ و
            ارشاد اسلامی است. همچنین تمامی فعالیت‌های این سایت تابع قوانین و
            مقررات جمهوری اسلامی ایران است. فروشگاه ایستگاه بازی حرفه‌ای‌ها
            تمامی کنسول‌های بازی را با ضمانت به‌فروش می‌رساند.
          </p>
        </div>
        </div>
      </div>
    </div>
  );
}
