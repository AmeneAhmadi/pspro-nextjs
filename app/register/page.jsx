"use client";

import React, { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import CategoryBreadcrumb from "../ui/components/common/CategoryBreadcrumb";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    newsletter: "no",
    acceptTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Form Data:", formData);
  };

  //internal component for inputs
  const InputGroup = ({ label, name, type = "text" }) => (
    <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 w-full">
      <label className="text-sm text-gray-700 md:w-1/6 shrink-0 text-right md:text-left">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required
        placeholder={label}
        className={clsx(
          "w-full bg-transparent border-2 border-gray-300 px-4 py-3 rounded-xl text-sm",
          "outline-none placeholder:text-right",
        )}
      />
    </div>
  );

  return (
    <div className="max-w-screen-xl mx-auto px-4 pt-1 lg:pt-2 lg:px-10 py-4 lg:bg-transparent bg-white">
      {/* Breadcrumb */}
      <CategoryBreadcrumb customTitle="ثبت نام" />

      {/* Main Container */}
      <div
        className={clsx(
          "w-full lg:bg-white lg:shadow-[0_0_2em_rgba(0,0,0,.04)] lg:rounded-2xl lg:p-4 bg-transparent",
          "flex items-center justify-center",
        )}
      >
        <div className="relative w-full rounded-3xl bg-white p-6 shadow-[0_0_2em_rgba(0,0,0,.15)] lg:shadow-none z-10">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-lg  text-gray-800 md:hidden border-b border-b-gray-300 pb-4">
              ثبت نام در Pspro
            </h1>

            <div className="hidden md:flex flex-col gap-2">
              <h1 className="text-xl font-bold text-gray-800">
                ايجاد حساب کاربری
              </h1>
              <p className="text-sm text-gray-400 mt-2">
                اگر شما قبلا ثبت نام کرده ايد، لطفا وارد شويد.
                <Link
                  href="/login"
                  className="text-gray-400 hover:text-[var(--main-blue)] transition-colors ms-1"
                >
                  صفحه ورود
                </Link>
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-6 lg:gap-0"
          >
            {/* personal information */}
            <div className="lg:mb-8">
              <h2 className="hidden lg:block font-bold text-gray-400 mb-6 pb-2">
                اطلاعات شخصی شما
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-x-12">
                <InputGroup label="نام" name="firstName" />
                <InputGroup label="نام خانوادگی" name="lastName" />
                <InputGroup label="ایمیل" name="email" type="email" />
                <InputGroup label="تلفن همراه" name="mobile" type="tel" />
              </div>
            </div>

            {/* password */}
            <div className="lg:mb-8">
              <h2 className="hidden lg:block font-bold text-gray-400 mb-6 pb-2">
                رمز عبور شما
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-x-12">
                <InputGroup label="رمز عبور" name="password" type="password" />
                <InputGroup
                  label="تکرار رمز عبور"
                  name="confirmPassword"
                  type="password"
                />
              </div>
            </div>

            {/* newsletter */}
            <div className="lg:mb-8">
              <h2 className="hidden lg:block font-bold text-gray-400 mb-6 pb-2">
                خبرنامه
              </h2>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4 w-full md:ps-12">
                <label className="text-sm text-gray-700 shrink-0 text-right">
                  عضویت در خبرنامه
                </label>
                <div className="flex items-center gap-6 w-full mt-1 md:mt-0">
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      name="newsletter"
                      value="yes"
                      checked={formData.newsletter === "yes"}
                      onChange={handleChange}
                      className="accent-gray-600 w-4 h-4 cursor-pointer"
                    />
                    بله
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      name="newsletter"
                      value="no"
                      checked={formData.newsletter === "no"}
                      onChange={handleChange}
                      className="accent-gray-600  w-4 h-4 cursor-pointer"
                    />
                    خیر
                  </label>
                </div>
              </div>
            </div>

            {/* condition and submit */}
            <div className="flex flex-col mt-4 lg:mt-0 gap-6 md:ps-12">
              {/* Checkbox Terms */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  required
                  className="accent-gray-600 w-4 h-4 rounded cursor-pointer shrink-0"
                />
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  حفظ
                  <Link
                    href="/privacy"
                    className="hover:text-[var(--main-blue)] transition-colors"
                  >
                    حریم شخصی
                  </Link>
                  و
                  <Link
                    href="/terms"
                    className=" hover:text-[var(--main-blue)] transition-colors"
                  >
                    شرایط و قوانین
                  </Link>
                  را خوانده ام و قبول دارم
                </span>
              </div>

              {/* Submit Button */}
              <div className="flex w-full md:justify-end">
                <button
                  type="submit"
                  className={clsx(
                    "w-full md:w-auto py-2 px-6 md:min-w-64 text-white rounded-xl text-sm font-medium cursor-pointer",
                    "bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1]",
                    "hover:text-green-800 hover:shadow-[0_10px_10px_-10px_#017e0c]",
                  )}
                >
                  ادامه
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
