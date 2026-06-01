import { useQuery, useMutation, useQueryClient } from "react-query";
import { Link, useNavigate } from "react-router-dom";
import { fetchMyHotels, deleteHotel } from "../api/hotel";
import { HotelType } from "../shared/type";
import { useAppContext } from "../context/AppContext";
import StarRating from "../components/StarRating";
import { FaPlus, FaEdit, FaTrash, FaMapMarkerAlt, FaUsers, FaBookmark } from "react-icons/fa";

const MyHotels = () => {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();

  const { data: hotels = [], isLoading } = useQuery<HotelType[]>("fetchMyHotels", fetchMyHotels);

  const { mutate: deleteH, isLoading: deleting } = useMutation(
    (id: string) => deleteHotel(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("fetchMyHotels");
        queryClient.invalidateQueries("fetchAllHotels");
        showToast({ message: "Hotel deleted successfully", type: "SUCCESS" });
      },
      onError: (err: Error) => {
        showToast({ message: err.message || "Failed to delete hotel", type: "ERROR" });
      },
    }
  );

  if (isLoading) return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[1, 2, 3].map((i) => (
        <div key={i} className="card animate-pulse">
          <div className="h-40 bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Hotels</h1>
          <p className="text-gray-500 text-sm mt-1">{hotels.length} hotel{hotels.length !== 1 ? "s" : ""} listed</p>
        </div>
        <Link to="/add-hotel" className="btn-primary flex items-center gap-2 text-sm">
          <FaPlus className="text-xs" /> Add Hotel
        </Link>
      </div>

      {hotels.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <p className="text-5xl mb-4">🏨</p>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Hotels Listed</h3>
          <p className="text-gray-500 mb-6">List your first hotel and start earning</p>
          <Link to="/add-hotel" className="btn-primary">Add Your First Hotel</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hotels.map((hotel) => {
            const totalBookings = hotel.bookings?.length || 0;
            const revenue = (hotel.bookings || [])
              .filter((b: any) => b.status !== "Cancelled")
              .reduce((s: number, b: any) => s + b.totalCost, 0);

            return (
              <div key={hotel._id} className="card flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={hotel.imageUrls?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"; }}
                  />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">{hotel.type}</span>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{hotel.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mt-1 mb-2">
                    <FaMapMarkerAlt className="text-blue-500" />
                    <span>{hotel.city}, {hotel.country}</span>
                  </div>
                  <StarRating rating={hotel.starRating} size="sm" />

                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="bg-blue-50 rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-500">Bookings</p>
                      <p className="font-bold text-blue-700 text-lg">{totalBookings}</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-500">Revenue</p>
                      <p className="font-bold text-green-700 text-lg">${revenue}</p>
                    </div>
                  </div>

                  <div className="mt-3 text-sm text-gray-600">
                    <span className="font-semibold text-blue-600">${hotel.pricePerNight}</span>
                    <span className="text-gray-500">/night</span>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                    <Link to={`/detail/${hotel._id}`}
                      className="flex-1 text-center text-sm font-medium text-gray-600 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                      View
                    </Link>
                    <Link to={`/edit-hotel/${hotel._id}`}
                      className="flex-1 flex items-center justify-center gap-1 text-sm font-medium text-blue-600 border border-blue-200 py-2 rounded-lg hover:bg-blue-50 transition-colors">
                      <FaEdit className="text-xs" /> Edit
                    </Link>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete this hotel? This cannot be undone.")) {
                          deleteH(hotel._id);
                        }
                      }}
                      disabled={deleting}
                      className="flex-1 flex items-center justify-center gap-1 text-sm font-medium text-red-600 border border-red-200 py-2 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <FaTrash className="text-xs" /> Delete
                    </button>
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

export default MyHotels;
