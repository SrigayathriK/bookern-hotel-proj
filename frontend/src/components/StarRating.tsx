import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";

type Props = {
  rating: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
};

const StarRating = ({ rating, size = "md", showCount = false, count }: Props) => {
  const sizeClass = size === "sm" ? "text-sm" : size === "lg" ? "text-2xl" : "text-lg";
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star) return <FaStar key={star} className={`text-yellow-400 ${sizeClass}`} />;
        if (rating >= star - 0.5) return <FaStarHalfAlt key={star} className={`text-yellow-400 ${sizeClass}`} />;
        return <FaRegStar key={star} className={`text-gray-300 ${sizeClass}`} />;
      })}
      {showCount && count !== undefined && (
        <span className="text-gray-500 text-sm ml-1">({count})</span>
      )}
    </div>
  );
};

export default StarRating;
