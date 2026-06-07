"use client";
import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import CategoryBreadcrumb from "../ui/components/common/CategoryBreadcrumb";

function LoginForm() {
  const [formData, setFormData] = useState({ emailOrPhone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        emailOrPhone: formData.emailOrPhone,
        password: formData.password,
      });

      if (result?.error) {
        setError("نام کاربری یا رمز عبور اشتباه است.");
      } else {
        router.push(redirectUrl || "/");
        router.refresh();
      }
    } catch (err) {
      setError("خطایی در ارتباط با سرور رخ داد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
        {/* display errors */}
        {error && (
          <div className="text-red-500 text-sm font-bold text-center bg-red-50 p-2 rounded-xl">
            {error}
          </div>
        )}

        {/* Phone or Email Input */}
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label className="text-sm font-semibold text-gray-700 md:w-36 shrink-0 text-right md:text-left">
            شماره موبایل یا ایمیل
          </label>
          <div className="flex-1 flex items-center bg-transparent border-2 border-gray-300 rounded-xl">
            <input
              type="text"
              name="emailOrPhone"
              placeholder="شماره موبایل یا ایمیل را وارد نمایید"
              value={formData.emailOrPhone}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-0 p-2 text-sm outline-none placeholder:text-gray-300"
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
          <label className="text-sm font-semibold text-gray-700 md:w-36 shrink-0 text-right md:text-left">
            رمز عبور
          </label>
          <div className="flex-1 flex items-center bg-transparent border-2 border-gray-300 rounded-xl">
            <input
              type="password"
              name="password"
              placeholder="رمز عبور"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-0 p-2 text-sm outline-none placeholder:text-gray-300"
            />
          </div>
        </div>

        <div className="flex items-center justify-end px-2">
          <Link
            href="/forgot-password"
            className="text-[11px] text-[var(--main-red)] border-b border-[var(--main-red)] animate-pulse inline-block"
          >
            رمز عبور خود را فراموش کرده ام
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full justify-between ps-4">
          <button
            type="submit"
            disabled={loading}
            className={clsx(
              "w-full sm:w-auto py-1.5 px-8 text-white rounded-xl text-sm font-medium",
              "bg-[linear-gradient(to_right,#e5443e_25%,#CE394C_100%)] shadow-[0_16px_10px_-13px_#d30000]",
              "hover:text-red-950 hover:shadow-[0_16px_10px_-12px_#c20202] cursor-pointer disabled:opacity-50",
            )}
          >
            {loading ? "در حال بررسی..." : "ورود"}
          </button>
          <button
            type="button"
            className={clsx(
              "w-full sm:w-auto py-1.5 px-6 bg-[#ffc107] text-white hover:text-black ",
              "transition-colors cursor-pointer duration-300 rounded-xl text-sm font-medium",
              "shadow-[0_10px_10px_-10px_#e7ae03] hover:shadow-[0_10px_10px_-10px_#a47c02]",
            )}
          >
            ورود با شماره موبایل و پیامک
          </button>
        </div>
        <hr className="w-full border-2 border-gray-200 my-2" />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
          <span className="text-sm text-gray-800 font-medium">
            حساب کاربری ندارم
          </span>
          <Link href="/register" className="w-full sm:w-auto">
            <button
              type="button"
              className={clsx(
                "w-full py-1.5 px-8 text-white rounded-xl text-sm font-medium cursor-pointer",
                "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1]",
                "hover:text-green-800 hover:shadow-[0_10px_10px_-10px_#017e0c]",
              )}
            >
              ثبت نام حساب کاربری
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-2 lg:px-10 py-4 lg:bg-transparent bg-white">
      <CategoryBreadcrumb customTitle="ورود" />

      <div
        className={clsx(
          "w-full lg:bg-white lg:shadow-[0_0_2em_rgba(0,0,0,.04)] lg:rounded-2xl lg:p-4 bg-transparent",
          "flex items-center justify-center",
        )}
      >
        <div className="shadow-[0_0_2em_rgba(0,0,0,.15)] md:shadow-none rounded-2xl lg:max-w-md py-6 px-4">
          <div className="w-full flex justify-center mb-6">
            <Image
              src="/assets/images/PS5-login.png"
              alt="login"
              width={120}
              height={60}
              style={{ width: "auto", height: "auto" }}
              priority
              className="object-contain"
            />
          </div>

          <Suspense
            fallback={
              <div className="text-center text-sm">در حال بارگذاری...</div>
            }
          >
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
