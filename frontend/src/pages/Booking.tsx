import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "react-query";
import { fetchHotelById } from "../api/hotel";
import { createBooking } from "../api/booking";
import { HotelType } from "../shared/type";
import { useAppContext } from "../context/AppContext";
import { useSearchContext } from "../context/SearchContext";
import StarRating from "../components/StarRating";
import { FaCheckCircle, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaCreditCard } from "react-icons/fa";

const Booking = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();
  const { userId, userFirstName, showToast } = useAppContext();
  const search = useSearchContext();

  const [formData, setFormData] = useState({
    firstName: userFirstName || "",
    lastName: "",
    email: "",
    adultCount: search.adultCount || 1,
    childCount: search.childCount || 0,
    checkIn: search.checkIn instanceof Date ? search.checkIn.toISOString().split("T")[0] : new Date().toISOString().split("T")[0],
    checkOut: search.checkOut instanceof Date ? search.checkOut.toISOString().split("T")[0] : new Date(Date.now() + 86400000).toISOString().split("T")[0],
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookedBookingId, setBookedBookingId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: hotel, isLoading } = useQuery<HotelType>(
    ["fetchHotelById", hotelId],
    () => fetchHotelById(hotelId!),
    { enabled: !!hotelId }
  );

  const nights = Math.max(1, Math.ceil(
    (new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 3600 * 24)
  ));
  const totalCost = hotel ? hotel.pricePerNight * nights : 0;

  const { mutate: book, isLoading: booking } = useMutation(
    () => createBooking(hotelId!, { ...formData, totalCost }),
    {
      onSuccess: (data) => {
        setBookedBookingId(data.booking?._id || "");
        setBookingSuccess(true);
        showToast({ message: "Booking confirmed! Check your email for details.", type: "SUCCESS" });
      },
      onError: (err: Error) => {
        showToast({ message: err.message || "Booking failed. Please try again.", type: "ERROR" });
      },
    }
  );

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.firstName.trim()) e.firstName = "Required";
    if (!formData.lastName.trim()) e.lastName = "Required";
    if (!formData.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Invalid email";
    if (formData.adultCount < 1) e.adultCount = "At least 1 adult";
    if (new Date(formData.checkIn) >= new Date(formData.checkOut)) e.checkOut = "Check-out must be after check-in";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) book();
  };

  if (isLoading) return (
    <div className="animate-pulse space-y-4 max-w-2xl mx-auto">
      <div className="h-48 bg-gray-200 rounded-2xl" />
      <div className="h-6 bg-gray-200 rounded w-1/2" />
    </div>
  );

  if (!hotel) return (
    <div className="text-center py-16">
      <p className="text-gray-500">Hotel not found.</p>
      <button onClick={() => navigate("/search")} className="btn-primary mt-4">Back to Search</button>
    </div>
  );

  if (bookingSuccess) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-10">
          <div className="text-green-500 text-6xl mb-6 flex justify-center">
            <FaCheckCircle />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-500 mb-6">
            A confirmation email has been sent to <strong>{formData.email}</strong>
          </p>
          <div className="bg-gray-50 rounded-xl p-5 text-left space-y-2 mb-6">
            <div className="flex justify-between text-sm"><span className="text-gray-500">Hotel:</span><span className="font-medium">{hotel.name}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Guest:</span><span className="font-medium">{formData.firstName} {formData.lastName}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Check-In:</span><span className="font-medium">{new Date(formData.checkIn).toDateString()}</span></div>
            <div className="flex justify-between text-sm"><span className="text-gray-500">Check-Out:</span><span className="font-medium">{new Date(formData.checkOut).toDateString()}</span></div>
            <div className="flex justify-between text-sm font-bold text-blue-600"><span>Total:</span><span>${totalCost}</span></div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/my-bookings")} className="btn-primary flex-1">My Bookings</button>
            <button onClick={() => navigate("/")} className="btn-secondary flex-1">Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 text-sm font-medium transition-colors">
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Booking</h1>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Guest Info */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaUsers className="text-blue-500" /> Guest Information
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className={`input-field ${errors.firstName ? "border-red-400" : ""}`} placeholder="John" />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className={`input-field ${errors.lastName ? "border-red-400" : ""}`} placeholder="Doe" />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                </div>
                <div className="mt-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`input-field ${errors.email ? "border-red-400" : ""}`} placeholder="john@example.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Dates */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaCalendarAlt className="text-blue-500" /> Stay Dates
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-In *</label>
                    <input type="date" value={formData.checkIn} min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData((prev) => {
                          const updatedOut = val >= prev.checkOut ? (() => { const d = new Date(val); d.setDate(d.getDate() + 1); return d.toISOString().split("T")[0]; })() : prev.checkOut;
                          return { ...prev, checkIn: val, checkOut: updatedOut };
                        });
                      }}
                      className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Check-Out *</label>
                    <input type="date" value={formData.checkOut} min={formData.checkIn}
                      onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                      className={`input-field ${errors.checkOut ? "border-red-400" : ""}`} />
                    {errors.checkOut && <p className="text-red-500 text-xs mt-1">{errors.checkOut}</p>}
                  </div>
                </div>
              </div>

              {/* Guests */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Guests</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adults *</label>
                    <input type="number" value={formData.adultCount} min={1} max={hotel.adultCount}
                      onChange={(e) => setFormData({ ...formData, adultCount: Number(e.target.value) })}
                      className={`input-field ${errors.adultCount ? "border-red-400" : ""}`} />
                    {errors.adultCount && <p className="text-red-500 text-xs mt-1">{errors.adultCount}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Children</label>
                    <input type="number" value={formData.childCount} min={0} max={hotel.childCount}
                      onChange={(e) => setFormData({ ...formData, childCount: Number(e.target.value) })}
                      className="input-field" />
                  </div>
                </div>
              </div>

              {/* Payment note */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                <FaCreditCard className="text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-yellow-800">Payment at Hotel</p>
                  <p className="text-xs text-yellow-700 mt-0.5">No payment required now. You'll pay directly at the hotel upon check-in.</p>
                </div>
              </div>

              <button type="submit" disabled={booking} className="btn-primary w-full py-3 text-base">
                {booking ? "Confirming Booking..." : `Confirm Booking — $${totalCost}`}
              </button>
            </form>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="font-bold text-gray-900 mb-4">Booking Summary</h2>
            {hotel.imageUrls?.[0] && (
              <img src={hotel.imageUrls[0]} alt={hotel.name}
                className="w-full h-40 object-cover rounded-xl mb-4"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"; }} />
            )}
            <h3 className="font-bold text-gray-900">{hotel.name}</h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm mt-1 mb-2">
              <FaMapMarkerAlt className="text-blue-500" />
              <span>{hotel.city}, {hotel.country}</span>
            </div>
            <StarRating rating={hotel.starRating} size="sm" />

            <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Check-In</span>
                <span className="font-medium">{new Date(formData.checkIn).toDateString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Check-Out</span>
                <span className="font-medium">{new Date(formData.checkOut).toDateString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Duration</span>
                <span className="font-medium">{nights} night{nights > 1 ? "s" : ""}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Guests</span>
                <span className="font-medium">{formData.adultCount} adult{formData.adultCount > 1 ? "s" : ""}{formData.childCount > 0 ? `, ${formData.childCount} child${formData.childCount > 1 ? "ren" : ""}` : ""}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>${hotel.pricePerNight} × {nights} nights</span>
                <span>${totalCost}</span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-blue-600 text-lg">
                <span>Total</span>
                <span>${totalCost}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
