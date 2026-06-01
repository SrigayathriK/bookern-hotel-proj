import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearchContext } from "../context/SearchContext";
import { FaSearch, FaCalendarAlt, FaUser } from "react-icons/fa";

const SearchBar = () => {
  const navigate = useNavigate();
  const search = useSearchContext();

  const [destination, setDestination] = useState(search.destination);
  const [checkIn, setCheckIn] = useState<string>(
    search.checkIn instanceof Date
      ? search.checkIn.toISOString().split("T")[0]
      : new Date().toISOString().split("T")[0]
  );
  const [checkOut, setCheckOut] = useState<string>(
    search.checkOut instanceof Date
      ? search.checkOut.toISOString().split("T")[0]
      : new Date(Date.now() + 86400000).toISOString().split("T")[0]
  );
  const [adultCount, setAdultCount] = useState(search.adultCount || 1);
  const [childCount, setChildCount] = useState(search.childCount || 0);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    search.saveSearchValues(
      destination,
      new Date(checkIn),
      new Date(checkOut),
      adultCount,
      childCount
    );
    navigate("/search");
  };

  const inputClass =
    "w-full bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium";

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-5xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">

        {/* Destination */}
        <div className="flex-1 relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Where are you going?"
            className={`${inputClass} pl-10`}
          />
        </div>

        {/* Check In */}
        <div className="relative">
          <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10 pointer-events-none" />
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (e.target.value >= checkOut) {
                const next = new Date(e.target.value);
                next.setDate(next.getDate() + 1);
                setCheckOut(next.toISOString().split("T")[0]);
              }
            }}
            className={`${inputClass} pl-10 w-full md:w-44`}
            style={{ colorScheme: "light" }}
          />
        </div>

        {/* Check Out */}
        <div className="relative">
          <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10 pointer-events-none" />
          <input
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
            className={`${inputClass} pl-10 w-full md:w-44`}
            style={{ colorScheme: "light" }}
          />
        </div>

        {/* Guests */}
        <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl px-4 py-2 md:w-44">
          <FaUser className="text-gray-400 text-sm flex-shrink-0" />
          <div className="flex flex-col gap-1 w-full">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs text-gray-500 w-10">Adults</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setAdultCount(Math.max(1, adultCount - 1))}
                  className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold hover:bg-gray-300 text-gray-700">−</button>
                <span className="text-sm font-semibold text-gray-900 w-4 text-center">{adultCount}</span>
                <button type="button" onClick={() => setAdultCount(adultCount + 1)}
                  className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold hover:bg-gray-300 text-gray-700">+</button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs text-gray-500 w-10">Kids</span>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setChildCount(Math.max(0, childCount - 1))}
                  className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold hover:bg-gray-300 text-gray-700">−</button>
                <span className="text-sm font-semibold text-gray-900 w-4 text-center">{childCount}</span>
                <button type="button" onClick={() => setChildCount(childCount + 1)}
                  className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold hover:bg-gray-300 text-gray-700">+</button>
              </div>
            </div>
          </div>
        </div>

        {/* Search button */}
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap shadow-md"
        >
          <FaSearch />
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
