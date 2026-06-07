import Image from "next/image";
export default function SendPaymentGuarantee() {
  return (
    <div className="hidden lg:flex items-center justify-around pb-5 px-36 text-gray-400 w-full">
      {/* send */}
      <div className="flex items-center gap-2">
        <div>
          <Image
            src="/assets/images/footer/ersal.png"
            alt="send"
            width={100}
            height={100}
            style={{ width: "auto", height: "auto" }}
            priority
            className="object-contain"
          />
        </div>
        <div className="flex flex-col items-start justify-start">
          <h5>ارسال</h5>
          <h5 className="font-bold">سریع</h5>
        </div>
      </div>
      {/* payment */}
      <div className="flex items-center gap-2">
        <div>
          <Image
            src="/assets/images/footer/pardakht.png"
            alt="payment"
            width={100}
            height={100}
            style={{ width: "auto", height: "auto" }}
            priority
            className="object-contain"
          />
        </div>
        <div className="flex flex-col items-start justify-start">
          <h5>پرداخت</h5>
          <h5 className="font-bold">امن و مطمئن</h5>
        </div>
      </div>
      {/* guarantee */}
      <div className="flex items-center gap-2">
        <div>
          <Image
            src="/assets/images/footer/zemanat.png"
            alt="guarantee"
            width={100}
            height={100}
            style={{ width: "auto", height: "auto" }}
            priority
            className="object-contain"
          />
        </div>
        <div className="flex flex-col items-start justify-start">
          <h5>ضمانت</h5>
          <h5 className="font-bold">بازگشت 100% پول</h5>
        </div>
      </div>
    </div>
  );
}
