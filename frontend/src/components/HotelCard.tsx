import { Link } from "react-router-dom";
import { HotelType } from "../shared/type";
import StarRating from "./StarRating";
import { FaMapMarkerAlt, FaUsers } from "react-icons/fa";

type Props = { hotel: HotelType };

const HotelCard = ({ hotel }: Props) => {
  const avgRating =
    hotel.reviews && hotel.reviews.length > 0
      ? hotel.reviews.reduce((sum, r) => sum + r.rating, 0) / hotel.reviews.length
      : hotel.starRating;

  return (
    <div className="card flex flex-col">
      <div className="relative h-52 overflow-hidden">
        <img
          src={hotel.imageUrls?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute top-3 right-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">{hotel.type}</span>
        <div className="absolute bottom-3 left-3"><StarRating rating={hotel.starRating} size="sm" /></div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1 hover:text-blue-600">
          <Link to={`/detail/${hotel._id}`}>{hotel.name}</Link>
        </h3>
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-2">
          <FaMapMarkerAlt className="text-blue-500 flex-shrink-0" />
          <span>{hotel.city}, {hotel.country}</span>
        </div>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{hotel.description}</p>
        {hotel.facilities?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.facilities.slice(0, 3).map((f) => (
              <span key={f} className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full font-medium">{f}</span>
            ))}
            {hotel.facilities.length > 3 && <span className="text-xs text-gray-400">+{hotel.facilities.length - 3} more</span>}
          </div>
        )}
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <FaUsers className="text-gray-400" />
          <span>Up to {hotel.adultCount} adults, {hotel.childCount} children</span>
        </div>
        {hotel.reviews && hotel.reviews.length > 0 && (
          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={avgRating} size="sm" />
            <span className="text-xs text-gray-500">({hotel.reviews.length} reviews)</span>
          </div>
        )}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-blue-600">${hotel.pricePerNight}</span>
            <span className="text-gray-500 text-sm">/night</span>
          </div>
          <Link to={`/detail/${hotel._id}`} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
