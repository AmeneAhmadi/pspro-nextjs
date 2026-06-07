export default function FooterNavigator() {
  return (
    <div className="flex items-center justify-center w-full">
      <div className="flex justify-around lg:hidden w-full mx-auto text-black">
        <ul className="flex flex-col gap-3">
          <li>
            <a href="#"> شرایط و قوانین</a>
          </li>
          <li>
            <a href="#"> حفظ حریم شخصی</a>
          </li>
          <li>
            <a href="#"> درباره ما</a>
          </li>
          <li>
            <a href="#">تماس با ما</a>
          </li>
          <li>
            <a href="#"> تبلیغات</a>
          </li>
        </ul>
        <ul className="flex flex-col gap-3">
          <li>
            <a href="#">ثبت شکایات و پیشنهادات</a>
          </li>
          <li>
            <a href="#">خرید کالا و خدمات درخواستی</a>
          </li>
          <li>
            <a href="#">گارانتی کنسول ها</a>
          </li>
          <li>
            <a href="#">
              شرایط خرید همکار
              <span className="bg-[#FCD637] rounded-lg py-0 px-0.5 text-xs text-white ms-1">
                CL
              </span>
            </a>
          </li>
        </ul>
      </div>
      <div className="hidden lg:flex flex-col gap-2 items-center bg-[#333] text-white w-full text-sm py-10">
        <ul className="flex items-center gap-4">
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              شرایط و قوانین
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              ثبت شکایات و پیشنهادات
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              حفظ حریم خصوصی
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              تماس با ما
            </a>
          </li>
        </ul>
        <ul className="flex items-center gap-4">
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              درباره ما
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              گارانتی کنسول ها
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              تبلیغات
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              شرایط خرید همکار
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-[var(--main-blue)]">
              خرید کالا / خدمات درخواستی
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
