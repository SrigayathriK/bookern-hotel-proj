import { useQuery } from "react-query";
import { fetchAllHotels } from "../api/hotel";
import { HotelType } from "../shared/type";
import HotelCard from "../components/HotelCard";
import { Link } from "react-router-dom";
import { FaHotel, FaSearch, FaStar, FaShieldAlt, FaHeadset } from "react-icons/fa";

const POPULAR_DESTINATIONS = [
  { name: "Paris", country: "France", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400" },
  { name: "Tokyo", country: "Japan", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400" },
  { name: "New York", country: "USA", img: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=400" },
  { name: "London", country: "UK", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400" },
  { name: "Dubai", country: "UAE", img: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=400" },
  { name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400" },
];

const WHY_BOOKERN = [
  { icon: <FaSearch className="text-3xl text-blue-500" />, title: "Easy Search", desc: "Filter hotels by location, price, amenities, and star rating to find your perfect match." },
  { icon: <FaShieldAlt className="text-3xl text-green-500" />, title: "Secure Booking", desc: "Your bookings and personal data are protected with industry-standard security." },
  { icon: <FaStar className="text-3xl text-yellow-500" />, title: "Verified Reviews", desc: "Read real reviews from guests who actually stayed at the hotels." },
  { icon: <FaHeadset className="text-3xl text-purple-500" />, title: "24/7 AI Support", desc: "Our AI chatbot is always available to answer your questions and help you book." },
];

const Home = () => {
  const { data: hotels = [], isLoading } = useQuery<HotelType[]>("fetchAllHotels", fetchAllHotels);

  const featuredHotels = hotels.slice(0, 6);

  return (
    <div>
      {/* Popular Destinations */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Popular Destinations</h2>
            <p className="text-gray-500 text-sm mt-1">Explore top picks around the world</p>
          </div>
          <Link to="/search" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {POPULAR_DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              to={`/search?destination=${dest.name}`}
              className="group relative rounded-xl overflow-hidden h-32 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={dest.img}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
                <p className="font-bold text-sm leading-tight">{dest.name}</p>
                <p className="text-xs text-gray-300">{dest.country}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Featured Hotels</h2>
            <p className="text-gray-500 text-sm mt-1">Handpicked stays you'll love</p>
          </div>
          <Link to="/search" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-52 bg-gray-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : featuredHotels.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <FaHotel className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Hotels Yet</h3>
            <p className="text-gray-500 mb-6">Be the first to list your hotel on Bookern!</p>
            <Link to="/add-hotel" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Add Your Hotel
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel._id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* Why Bookern */}
      <section className="mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Why Choose Bookern?</h2>
          <p className="text-gray-500 text-sm mt-1">Everything you need for the perfect hotel booking</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_BOOKERN.map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
