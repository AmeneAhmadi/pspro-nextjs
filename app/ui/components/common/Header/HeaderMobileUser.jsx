"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { IoIosClose, IoMdEyeOff, IoMdEye } from "react-icons/io";
import { PiUser, PiLockBold } from "react-icons/pi";

export default function HeaderMobileUser({ onClose }) {
  // form data control
  const [formData, setFormData] = useState({
    phoneOrEmail: "",
    password: "",
  });
  //control of show password
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    setFormData({ phoneOrEmail: "", password: "" });
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-start pt-[20vh] p-4">
      {/* black overlay */}
      <div
        className="absolute top-1/5 inset-0 bg-black/70 transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* close button*/}
      <div className="relative z-[101] w-full max-w-sm flex justify-start mb-2">
        <button onClick={onClose} className="text-white">
          <IoIosClose size={40} />
        </button>
      </div>

      {/* main content box */}
      <div
        className={clsx(
          "relative w-full max-w-sm rounded-3xl bg-white p-6 sm:p-8 z-[101]",
          "transform transition-all duration-500 ease-in-out shadow-2xl"
        )}
      >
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

        {/* login form  */}
        <div className="w-full">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            <div className="flex items-center bg-gray-100 rounded-2xl ps-2">
              <PiUser size={25} className="text-gray-500" />
              <input
                type="text"
                name="phoneOrEmail"
                placeholder="شماره موبایل یا ایمیل"
                value={formData.phoneOrEmail}
                onChange={handleChange}
                required
                className="w-full border-0 px-4 py-3 text-sm outline-none placeholder:text-[var(--dark-gray)]"
              />
            </div>
            <div className="relative flex items-center bg-gray-100 rounded-2xl ps-2">
              <PiLockBold size={25} className="text-gray-500" />
              <input
                type={showPassword ? "text" : "password"} // تغییر نوع فیلد
                name="password"
                placeholder="کلمه عبور"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border-0 px-4 py-3 text-sm outline-none placeholder:text-[var(--dark-gray)]"
              />

              {/* eye button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 p-1"
              >
                {showPassword ? (
                  <IoMdEyeOff size={22} />
                ) : (
                  <IoMdEye size={22} />
                )}
              </button>
            </div>

            {/* Remember me & Forgot Password */}
            <div className="flex items-center justify-between mt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  className="w-4 h-4 cursor-pointer accent-[var(--main-red)] "
                />
                <span className="text-xs text-gray-600 group-hover:text-gray-900 transition-colors">
                  مرا به خاطر بسپار
                </span>
              </label>

              <Link
                href="#"
                className="text-[10px] text-[var(--main-red)] border-b"
              >
                رمز عبور خود را فراموش کرده ام
              </Link>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 mt-4 w-full justify-between">
              <button
                type="submit"
                className="bg-gray-100 py-2 px-6 text-[var(--dark-gray)] rounded-3xl shadow text-sm"
              >
                ثبت نام
              </button>
              <button
                type="button"
                className={clsx("py-2 px-8 text-white rounded-3xl text-sm bg-[linear-gradient(to_right,#e5443e_25%,#CE394C_100%)] shadow-[0_16px_10px_-13px_#d30000]")}
              >
                ورود
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
