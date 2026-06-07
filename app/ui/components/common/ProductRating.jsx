import { useId } from "react";
const toPersianDigits = (num) => {
  return num?.toString().replace(/\d/g, (x) => "۰۱۲۳۴۵۶۷۸۹"[x]);
};

export default function ProductRating({ score, count }) {
  if (!score) return null;

  const fullStars = Math.floor(score);
  const hasHalfStar = score - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1 lg:gap-2" dir="rtl">
      <div className="flex items-center text-yellow-400 ">
        {[...Array(fullStars)].map((_, i) => (
          <StarIcon key={`full-${i}`} type="full" />
        ))}

        {hasHalfStar && <StarIcon type="half" />}

        {[...Array(emptyStars)].map((_, i) => (
          <StarIcon key={`empty-${i}`} type="empty" />
        ))}
      </div>

      {count && (
        <span className="text-[10px] lg:text-base text-gray-600 mt-1">
          (از {toPersianDigits(count)} نفر)
        </span>
      )}
    </div>
  );
}

function StarIcon({ type }) {
  const gradientId = useId();
  const gradientUrl = `url(#${gradientId})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="shrink-0 w-3 h-3 lg:w-5 lg:h-5"
    >
      {type === "full" && (
        <path
          fill="currentColor"
          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        />
      )}

      {type === "half" && (
        <>
          <defs>
            <linearGradient
              id={gradientId} /* استفاده از آیدی یکتا */
              x1="100%"
              y1="0%"
              x2="0%"
              y2="0%"
            >
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="#D1D5DB" />
            </linearGradient>
          </defs>
          <path
            fill={gradientUrl} /* استفاده از آیدی یکتا */
            d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
          />
        </>
      )}

      {type === "empty" && (
        <path
          fill="#D1D5DB"
          d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        />
      )}
    </svg>
  );
}
