import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { fetchHotelById, addReview } from "../api/hotel";
import { HotelType } from "../shared/type";
import StarRating from "../components/StarRating";
import { useAppContext } from "../context/AppContext";
import { useSearchContext } from "../context/SearchContext";
import {
  FaMapMarkerAlt, FaUsers, FaWifi, FaStar, FaRegStar,
  FaChevronLeft, FaChevronRight, FaCheckCircle, FaClock,
} from "react-icons/fa";

const Detail = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();
  const { isLoggedIn, userFirstName, showToast } = useAppContext();
  const search = useSearchContext();
  const queryClient = useQueryClient();

  const [imgIdx, setImgIdx] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const [checkIn, setCheckIn] = useState(
    search.checkIn instanceof Date ? search.checkIn.toISOString().split("T")[0] : new Date().toISOString().split("T")[0]
  );
  const [checkOut, setCheckOut] = useState(
    search.checkOut instanceof Date
      ? search.checkOut.toISOString().split("T")[0]
      : new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );

  const { data: hotel, isLoading, error } = useQuery<HotelType>(
    ["fetchHotelById", hotelId],
    () => fetchHotelById(hotelId!),
    { enabled: !!hotelId }
  );

  const { mutate: submitReview, isLoading: reviewLoading } = useMutation(
    (data: { rating: number; comment: string; userName: string }) =>
      addReview(hotelId!, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["fetchHotelById", hotelId]);
        showToast({ message: "Review submitted successfully!", type: "SUCCESS" });
        setShowReviewForm(false);
        setReviewForm({ rating: 5, comment: "" });
      },
      onError: (err: Error) => {
        showToast({ message: err.message || "Failed to submit review", type: "ERROR" });
      },
    }
  );

  if (isLoading) return (
    <div className="animate-pulse space-y-4">
      <div className="h-80 bg-gray-200 rounded-2xl" />
      <div className="h-6 bg-gray-200 rounded w-1/2" />
      <div className="h-4 bg-gray-200 rounded w-1/3" />
    </div>
  );
  if (error || !hotel) return (
    <div className="text-center py-16">
      <p className="text-gray-500 text-lg">Hotel not found.</p>
      <button onClick={() => navigate("/search")} className="btn-primary mt-4">Back to Search</button>
    </div>
  );

  const avgRating =
    hotel.reviews && hotel.reviews.length > 0
      ? hotel.reviews.reduce((s, r) => s + r.rating, 0) / hotel.reviews.length
      : hotel.starRating;

  const nights = Math.max(1, Math.ceil(
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 3600 * 24)
  ));
  const totalCost = hotel.pricePerNight * nights;

  const handleBooking = () => {
    if (!isLoggedIn) {
      showToast({ message: "Please sign in to book a hotel", type: "INFO" });
      navigate("/sign-in");
      return;
    }
    search.saveSearchValues(search.destination, new Date(checkIn), new Date(checkOut), search.adultCount, search.childCount);
    navigate(`/booking/${hotel._id}`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors">
        <FaChevronLeft className="text-sm" />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Image Gallery */}
      <div className="relative rounded-2xl overflow-hidden h-80 sm:h-[420px] mb-8 bg-gray-200 shadow-lg">
        {hotel.imageUrls && hotel.imageUrls.length > 0 ? (
          <>
            <img
              src={hotel.imageUrls[imgIdx]}
              alt={hotel.name}
              className="w-full h-full object-cover"
              onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"; }}
            />
            {hotel.imageUrls.length > 1 && (
              <>
                <button onClick={() => setImgIdx((imgIdx - 1 + hotel.imageUrls.length) % hotel.imageUrls.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                  <FaChevronLeft />
                </button>
                <button onClick={() => setImgIdx((imgIdx + 1) % hotel.imageUrls.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                  <FaChevronRight />
                </button>
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {hotel.imageUrls.map((_, i) => (
                    <button key={i} onClick={() => setImgIdx(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${i === imgIdx ? "bg-white" : "bg-white/50"}`} />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No Images</div>
        )}
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">
          {hotel.type}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & rating */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <FaMapMarkerAlt className="text-blue-500" />
                <span>{hotel.city}, {hotel.country}</span>
              </div>
              <StarRating rating={avgRating} size="sm" showCount count={hotel.reviews?.length || 0} />
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-900 mb-3">About This Hotel</h2>
            <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
          </div>

          {/* Facilities */}
          {hotel.facilities?.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h2 className="font-bold text-gray-900 mb-4">Facilities & Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {hotel.facilities.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <FaCheckCircle className="text-green-500 flex-shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Capacity */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h2 className="font-bold text-gray-900 mb-3">Room Capacity</h2>
            <div className="flex items-center gap-2 text-gray-600">
              <FaUsers className="text-blue-500" />
              <span>Up to <strong>{hotel.adultCount}</strong> adults and <strong>{hotel.childCount}</strong> children</span>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Guest Reviews</h2>
              {isLoggedIn && (
                <button onClick={() => setShowReviewForm(!showReviewForm)}
                  className="text-blue-600 text-sm font-medium hover:text-blue-700">
                  {showReviewForm ? "Cancel" : "+ Write Review"}
                </button>
              )}
            </div>

            {showReviewForm && (
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <p className="font-semibold text-gray-800 mb-3">Your Review</p>
                <div className="flex gap-2 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onClick={() => setReviewForm({ ...reviewForm, rating: s })} className="text-2xl">
                      {s <= reviewForm.rating ? <FaStar className="text-yellow-400" /> : <FaRegStar className="text-gray-300" />}
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Share your experience..."
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                />
                <button
                  onClick={() => submitReview({ ...reviewForm, userName: userFirstName || "Guest" })}
                  disabled={reviewLoading || !reviewForm.comment.trim()}
                  className="btn-primary text-sm py-2"
                >
                  {reviewLoading ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            )}

            {hotel.reviews && hotel.reviews.length > 0 ? (
              <div className="space-y-4">
                {hotel.reviews.map((r: any) => (
                  <div key={r._id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{r.userName}</p>
                        <StarRating rating={r.rating} size="sm" />
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <FaClock className="text-xs" />
                        <span>{new Date(r.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{r.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No reviews yet. Be the first to review!</p>
            )}
          </div>
        </div>

        {/* Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-5 sticky top-24">
            <div className="mb-4">
              <span className="text-3xl font-bold text-blue-600">${hotel.pricePerNight}</span>
              <span className="text-gray-500 text-sm">/night</span>
            </div>
            <StarRating rating={hotel.starRating} size="sm" />

            <div className="mt-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Check-In</label>
                <input type="date" value={checkIn} min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (e.target.value >= checkOut) {
                      const d = new Date(e.target.value);
                      d.setDate(d.getDate() + 1);
                      setCheckOut(d.toISOString().split("T")[0]);
                    }
                  }}
                  className="input-field text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Check-Out</label>
                <input type="date" value={checkOut} min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="input-field text-sm" />
              </div>
            </div>

            {/* Price summary */}
            <div className="mt-4 bg-blue-50 rounded-xl p-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>${hotel.pricePerNight} × {nights} night{nights > 1 ? "s" : ""}</span>
                <span>${totalCost}</span>
              </div>
              <div className="border-t border-blue-100 mt-2 pt-2 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>${totalCost}</span>
              </div>
            </div>

            <button onClick={handleBooking} className="btn-primary w-full mt-4 text-base py-3">
              {isLoggedIn ? "Book Now" : "Sign In to Book"}
            </button>

            {!isLoggedIn && (
              <p className="text-xs text-gray-400 text-center mt-2">
                You need to be signed in to make a booking
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
