"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import {
  useGetReviewsByProductIdQuery,
  useGetQAByProductIdQuery,
  useAddQAMutation,
  useAddReviewMutation,
} from "@/app/store/services/apiSlice";
import {
  TbPlus,
  TbMinus,
  TbFileDescription,
  TbListDetails,
  TbMessageStar,
  TbHelp,
} from "react-icons/tb";
import ProductRating from "../common/ProductRating";
import Pagination from "../common/Pagination";
import clsx from "clsx";

// internal component for accordion sections (mobile)
const AccordionItem = ({
  title,
  icon: Icon,
  isOpen,
  onToggle,
  badgeCount,
  children,
  childrenBg = false,
}) => {
  return (
    <div className="w-full bg-white shadow-[0_0_6px_#ddd] rounded-2xl overflow-hidden mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-6 h-6 text-gray-700" />
          <span className="text-black font-semibold">{title}</span>
          {badgeCount !== undefined && (
            <span className=" text-black">({badgeCount})</span>
          )}
        </div>
        <div>
          {isOpen ? (
            <TbMinus className="w-5 h-5 text-gray-500" />
          ) : (
            <TbPlus className="w-5 h-5 text-gray-500" />
          )}
        </div>
      </button>
      {isOpen && (
        <div
          className={clsx(
            "p-4 border-t border-gray-100",
            childrenBg ? "bg-[#f7f7f7]" : "",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default function ProductAccordionAndTab({ product }) {
  //authentication
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  const { data: reviewsResponse } = useGetReviewsByProductIdQuery(product.id);
  const { data: qaResponse } = useGetQAByProductIdQuery(product.id);

  const reviews = reviewsResponse?.data || [];
  const qaList = qaResponse?.data || [];

  // desktop tabs management
  const [activeTab, setActiveTab] = useState("intro");

  // mobile accordion open/close management
  const [openSection, setOpenSection] = useState({
    intro: true,
    specs: false,
    reviews: false,
    qa: false,
  });

  //states for adding review
  const [newReviewText, setNewReviewText] = useState("");
  const [newRating, setNewRating] = useState(0);

  //states for adding QA
  const [newQAText, setNewQAText] = useState("");
  const [privateQA, setPrivateQA] = useState(false);
  //use mutation hook
  const [addReview, { isLoading, isSuccess, isError }] = useAddReviewMutation();
  const [addQA, { isQALoading, isQASuccess, isQAError }] = useAddQAMutation();

  const toggleSection = (section) => {
    setOpenSection((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // pagination logic
  const [reviewPage, setReviewPage] = useState(1);
  const [qaPage, setQaPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  const reviewTotalItems = reviews?.length || 0;
  const totalReviewPages = Math.ceil(reviewTotalItems / ITEMS_PER_PAGE);
  const reviewStartIndex = (reviewPage - 1) * ITEMS_PER_PAGE;
  const reviewEndIndex = Math.min(
    reviewStartIndex + ITEMS_PER_PAGE,
    reviewTotalItems,
  );
  const paginatedReviews = reviews?.slice(reviewStartIndex, reviewEndIndex);

  const qaTotalItems = qaList?.length || 0;
  const totalQaPages = Math.ceil(qaTotalItems / ITEMS_PER_PAGE);
  const qaStartIndex = (qaPage - 1) * ITEMS_PER_PAGE;
  const qaEndIndex = Math.min(qaStartIndex + ITEMS_PER_PAGE, qaTotalItems);
  const paginatedQa = qaList?.slice(qaStartIndex, qaEndIndex);

  //submit review form
  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newReviewText || newRating === 0) {
      alert("لطفاً نظر و امتیاز خود را وارد کنید.");
      return;
    }

    try {
      await addReview({
        productId: product.id,
        reviewData: {
          comment: newReviewText,
          rating: newRating,
        },
      }).unwrap();

      //clear form after sending
      setNewReviewText("");
      setNewRating(0);
    } catch (err) {
      const message = err.data?.message || "خطایی در ثبت نظر رخ داد.";
      alert(message);
      console.error("Failed to save the review: ", err);
    }
  };
  //submit QA form
  const handleQASubmit = async (e) => {
    e.preventDefault();
    if (!newQAText) {
      alert("لطفاً سوال خود را وارد کنید.");
      return;
    }

    try {
      await addQA({
        productId: product.id,
        qaData: {
          question: newQAText,
          shareQA: !privateQA,
        },
      }).unwrap();

      //clear form after sending
      setNewQAText("");
      setPrivateQA(false);
    } catch (err) {
      console.error("Failed to save the question: ", err);
      alert("خطایی در ثبت سوال رخ داد.");
    }
  };
  // ----------------------------------------------------
  //add review form
  // ----------------------------------------------------
  const renderReviewForm = () => {
    if (!isAuthenticated) return null;

    return (
      <div className="w-full bg-white border border-gray-200 shadow-sm rounded-2xl p-4 mt-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4 text-right">
          نوشتن نظر
        </h3>
        <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-start gap-2">
            <label className="text-sm font-semibold text-gray-700 w-full md:w-32 shrink-0 md:pt-2">
              نظر شما <span className="text-red-500">*</span>
            </label>
            <textarea
              name="review"
              required
              placeholder="نظر شما"
              rows={4}
              value={newReviewText}
              onChange={(e) => setNewReviewText(e.target.value)}
              className="flex-1 resize-none bg-gray-50 border border-gray-300 rounded-xl p-3 text-sm outline-none focus:border-gray-400"
            ></textarea>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-700">
                امتیاز
              </span>
              <span className="text-xs text-gray-500">بد</span>
              <div className="flex items-center gap-2" dir="ltr">
                {[1, 2, 3, 4, 5].map((num) => (
                  <input
                    key={num}
                    type="radio"
                    name="rating"
                    value={num}
                    checked={newRating === num}
                    onChange={() => setNewRating(num)}
                    className="w-4 h-4 cursor-pointer accent-red-500"
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">خوب</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full md:w-auto bg-[linear-gradient(to_right,#e5443e_25%,#CE394C_100%)] shadow-[0_16px_10px_-13px_#d30000] hover:text-red-950 hover:shadow-[0_16px_10px_-12px_#c20202] cursor-pointer text-white px-8 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer"
            >
              {isLoading ? "در حال ارسال..." : "ادامه"}
            </button>
          </div>
          {isSuccess && (
            <p className="text-green-600 text-sm mt-2">
              نظر شما با موفقیت ثبت شد.
            </p>
          )}
          {isError && (
            <p className="text-red-600 text-sm mt-2">
              خطا در ثبت نظر. لطفاً دوباره تلاش کنید.
            </p>
          )}
        </form>
      </div>
    );
  };

  // ----------------------------------------------------
  //add question form
  // ----------------------------------------------------
  const renderQuestionForm = () => {
    if (!isAuthenticated) return null;

    return (
      <div className="w-full bg-white border border-gray-200 shadow-sm rounded-2xl p-4 mt-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4 text-right">
          یک سوال در مورد این کالا بپرسید
        </h3>
        <form onSubmit={handleQASubmit} className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-start gap-2">
            <label className="text-sm font-semibold text-gray-700 w-full md:w-32 shrink-0 md:pt-2">
              سوال شما <span className="text-red-500">*</span>
            </label>
            <textarea
              name="question"
              required
              rows={3}
              value={newQAText}
              onChange={(e) => setNewQAText(e.target.value)}
              className="flex-1 resize-none bg-gray-50 border border-gray-300 rounded-xl p-3 text-sm outline-none focus:border-gray-400"
            ></textarea>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={privateQA}
                onChange={(e) => setPrivateQA(e.target.checked)}
                className="w-4 h-4 cursor-pointer accent-blue-500 rounded"
              />
              <span className="text-sm text-gray-700 font-medium">
                مایل به انتشار این سوال نمی باشم
              </span>
            </label>

            <button
              type="submit"
              disabled={isQALoading}
              className="w-full md:w-auto bg-[linear-gradient(to_right,#4e9,#1b6)] shadow-[0_10px_10px_-10px_#0c1] hover:text-green-800 hover:shadow-[0_10px_10px_-10px_#017e0c] text-white px-8 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer"
            >
              ارسال
            </button>
          </div>
          {isQASuccess && (
            <p className="text-green-600 text-sm mt-2">
              سوال شما با موفقیت ثبت شد.
            </p>
          )}
          {isQAError && (
            <p className="text-red-600 text-sm mt-2">
              خطا در ثبت سوال. لطفاً دوباره تلاش کنید.
            </p>
          )}
        </form>
      </div>
    );
  };

  // shared content functions
  const renderIntroContent = () => (
    <div
      className="text-sm sm:text-base text-gray-700 leading-loose"
      dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
    />
  );

  const renderSpecsContent = () => (
    <div className="overflow-hidden">
      {product.specs.map((spec, index) => (
        <div key={index} className="flex items-center">
          <div className="w-full sm:w-1/3 bg-gray-100 p-3 sm:p-4 text-xs sm:text-sm text-gray-800 rounded-xl mb-2 ml-2">
            {spec.key}
          </div>
          <div className="w-full sm:w-2/3 p-3 sm:p-4 text-xs sm:text-sm text-gray-700 bg-white shadow-sm rounded-xl mb-2 border border-gray-100">
            {spec.value}
          </div>
        </div>
      ))}
    </div>
  );

  const renderReviewsContent = () => (
    <>
      {reviews && reviews.length > 0 ? (
        <div className="flex flex-col gap-4">
          {paginatedReviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl p-4 shadow-[0_0_8px_#ddd]"
            >
              <div className="flex sm:items-center justify-between mb-3 gap-2">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="text-black font-semibold">
                    {review.author}
                  </span>
                  <span className="text-gray-400">({review.date})</span>
                </div>
                <div className="flex items-center" dir="ltr">
                  <ProductRating score={review.rating} count={null} />
                </div>
              </div>
              <hr className="border-gray-200 mb-3" />
              <p className="text-sm text-gray-800 leading-relaxed">
                {review.comment}
              </p>
            </div>
          ))}

          <Pagination
            currentPage={reviewPage}
            totalPages={totalReviewPages}
            setCurrentPage={setReviewPage}
            totalItems={reviewTotalItems}
            startIndex={reviewStartIndex}
            endIndex={reviewEndIndex}
          />
        </div>
      ) : (
        <p className="text-sm text-gray-500 text-center py-4">
          نظری برای این محصول ثبت نشده است.
        </p>
      )}
      {renderReviewForm()}
    </>
  );

  const renderQaContent = () => (
    <>
      {qaList && qaList.length > 0 ? (
        <div className="flex flex-col gap-6">
          {paginatedQa.map((qa, index) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2 text-sm mb-2">
                  <span className="py-0.5 rounded text-xs font-bold text-red-500">
                    سوال
                  </span>
                  <span className="font-semibold text-xs text-gray-800">
                    {qa.question.author}
                  </span>
                </div>
                <hr className="border-gray-100 mb-2" />
                <p className="text-sm text-gray-800">{qa.question.text}</p>
              </div>

              {qa.answer && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mr-8 shadow-sm">
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <span className="py-0.5 rounded text-xs font-bold text-green-600">
                      پاسخ
                    </span>
                    <span className="font-semibold text-xs text-gray-800">
                      {qa.answer.author}:
                    </span>
                  </div>
                  <hr className="border-gray-200 mb-2" />
                  <p className="text-sm text-gray-800">{qa.answer.text}</p>
                </div>
              )}
            </div>
          ))}

          <Pagination
            currentPage={qaPage}
            totalPages={totalQaPages}
            setCurrentPage={setQaPage}
            totalItems={qaTotalItems}
            startIndex={qaStartIndex}
            endIndex={qaEndIndex}
          />
        </div>
      ) : (
        <p className="text-sm text-gray-500 text-center py-4">
          پرسش و پاسخی برای این محصول ثبت نشده است.
        </p>
      )}
      {renderQuestionForm()}
    </>
  );

  // tabs list
  const tabs = [
    {
      id: "intro",
      label: "معرفی محصول",
      icon: TbFileDescription,
      show: !!product.descriptionHtml,
    },
    {
      id: "specs",
      label: "خصوصیات",
      icon: TbListDetails,
      show: product.specs && product.specs.length > 0,
    },
    {
      id: "reviews",
      label: "نظرات",
      icon: TbMessageStar,
      show: true,
      badge: reviewTotalItems,
    },
    {
      id: "qa",
      label: "پرسش و پاسخ",
      icon: TbHelp,
      show: true,
      badge: qaTotalItems,
    },
  ];

  return (
    <div className="w-full">
      {/* mobile version (accordion) */}
      <div className="block lg:hidden">
        {product.descriptionHtml && (
          <AccordionItem
            title="معرفی محصول"
            icon={TbFileDescription}
            isOpen={openSection.intro}
            onToggle={() => toggleSection("intro")}
          >
            {renderIntroContent()}
          </AccordionItem>
        )}

        {product.specs && product.specs.length > 0 && (
          <AccordionItem
            title="خصوصیات"
            icon={TbListDetails}
            isOpen={openSection.specs}
            onToggle={() => toggleSection("specs")}
          >
            {renderSpecsContent()}
          </AccordionItem>
        )}

        <AccordionItem
          title="نظرات"
          icon={TbMessageStar}
          isOpen={openSection.reviews}
          onToggle={() => toggleSection("reviews")}
          badgeCount={reviewTotalItems}
        >
          {renderReviewsContent()}
        </AccordionItem>

        <AccordionItem
          title="پرسش و پاسخ"
          icon={TbHelp}
          isOpen={openSection.qa}
          onToggle={() => toggleSection("qa")}
          badgeCount={qaTotalItems}
          childrenBg={true}
        >
          {renderQaContent()}
        </AccordionItem>
      </div>

      {/*desktop version (tabs) */}
      <div className="hidden lg:block w-full">
        <div className="flex items-center justify-between gap-2 relative z-10">
          {tabs
            .filter((tab) => tab.show)
            .map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    "px-8 py-3 text-sm font-bold transition-all duration-300 cursor-pointer w-1/4",
                    isActive
                      ? "bg-white rounded-t-2xl text-red-500 pb-5 translate-y-[2px] shadow-[0_-4px_10px_-4px_rgba(0,0,0,0.1)]"
                      : "bg-white rounded-2xl text-gray-400 hover:text-blue-400 mb-3 shadow-[0_0_8px_#ddd]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
        </div>
        <div
          className={clsx(
            "bg-white shadow-[0_0_10px_#ddd] p-8 relative z-0 rounded-2xl transition-all duration-300",
            activeTab === "intro" && "rounded-tr-none",
            activeTab === "qa" && "rounded-tl-none",
          )}
        >
          {activeTab === "intro" && renderIntroContent()}
          {activeTab === "specs" && renderSpecsContent()}
          {activeTab === "reviews" && renderReviewsContent()}
          {activeTab === "qa" && renderQaContent()}
        </div>
      </div>
    </div>
  );
}
