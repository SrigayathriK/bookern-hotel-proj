import { useQuery, useMutation, useQueryClient } from "react-query";
import { fetchMyBookings, cancelBooking } from "../api/booking";
import { BookingType } from "../shared/type";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";
import StarRating from "../components/StarRating";
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaTimesCircle, FaCheckCircle, FaClock } from "react-icons/fa";

const STATUS_STYLES: Record<string, string> = {
  Confirmed: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Completed: "bg-blue-100 text-blue-700",
};

const MyBookings = () => {
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();

  const { data: bookings = [], isLoading, error } = useQuery<BookingType[]>(
    "fetchMyBookings",
    fetchMyBookings
  );

  const { mutate: cancelBook, isLoading: cancelling } = useMutation(
    (id: string) => cancelBooking(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("fetchMyBookings");
        showToast({ message: "Booking cancelled successfully", type: "SUCCESS" });
      },
      onError: (err: Error) => {
        showToast({ message: err.message || "Failed to cancel booking", type: "ERROR" });
      },
    }
  );

  if (isLoading) return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-xl animate-pulse h-40 border border-gray-100" />
      ))}
    </div>
  );

  if (error) return (
    <div className="text-center py-12">
      <p className="text-red-500">Failed to load bookings. Please try again.</p>
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-500 text-sm mt-1">
            {bookings.length} booking{bookings.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link to="/search" className="btn-primary text-sm py-2">Find Hotels</Link>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-5xl mb-4">🏨</p>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Bookings Yet</h3>
          <p className="text-gray-500 mb-6">Start exploring hotels and book your perfect stay</p>
          <Link to="/search" className="btn-primary">Search Hotels</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const checkIn = new Date(booking.checkIn);
            const checkOut = new Date(booking.checkOut);
            const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24));
            const canCancel = booking.status === "Confirmed" && checkIn > new Date();

            return (
              <div key={booking._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row">
                  {/* Hotel image */}
                  {booking.hotelImage && (
                    <div className="sm:w-48 h-40 sm:h-auto flex-shrink-0">
                      <img
                        src={booking.hotelImage}
                        alt={booking.hotelName}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300"; }}
                      />
                    </div>
                  )}

                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{booking.hotelName}</h3>
                        <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                          <FaMapMarkerAlt className="text-blue-500 flex-shrink-0" />
                          <span>{booking.hotelCity}, {booking.hotelCountry}</span>
                        </div>
                        {booking.hotelStarRating && (
                          <div className="mt-1">
                            <StarRating rating={booking.hotelStarRating} size="sm" />
                          </div>
                        )}
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUS_STYLES[booking.status] || "bg-gray-100 text-gray-600"}`}>
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaCalendarAlt className="text-blue-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Check-In</p>
                          <p className="font-medium">{checkIn.toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaCalendarAlt className="text-blue-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Check-Out</p>
                          <p className="font-medium">{checkOut.toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaClock className="text-blue-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Duration</p>
                          <p className="font-medium">{nights} night{nights > 1 ? "s" : ""}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaUsers className="text-blue-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-gray-400">Guests</p>
                          <p className="font-medium">{booking.adultCount} adult{booking.adultCount > 1 ? "s" : ""}{booking.childCount > 0 ? `, ${booking.childCount} child` : ""}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400">Total Cost</p>
                        <p className="text-xl font-bold text-blue-600">${booking.totalCost}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link to={`/detail/${booking.hotelId}`}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium border border-blue-200 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                          View Hotel
                        </Link>
                        {canCancel && (
                          <button
                            onClick={() => {
                              if (window.confirm("Are you sure you want to cancel this booking?")) {
                                cancelBook(booking._id);
                              }
                            }}
                            disabled={cancelling}
                            className="text-red-600 hover:text-red-700 text-sm font-medium border border-red-200 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-1"
                          >
                            <FaTimesCircle className="text-xs" />
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
