import { useState, useEffect } from "react";
import { useQuery } from "react-query";
import { useLocation } from "react-router-dom";
import { searchHotels } from "../api/hotel";
import { HotelSearchResponse } from "../shared/type";
import HotelCard from "../components/HotelCard";
import FilterFacilities from "../components/FilterFacilities";
import FilterHotelsType from "../components/FilterHotelsType";
import FilterRating from "../components/FilterRating";
import FilterPrice from "../components/FilterPrice";
import Pagination from "../components/Pagination";
import { useSearchContext } from "../context/SearchContext";
import { FaFilter, FaTimes, FaSort } from "react-icons/fa";

const Search = () => {
  const location = useLocation();
  const search = useSearchContext();

  const [page, setPage] = useState(1);
  const [stars, setStars] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [facilities, setFacilities] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [sortOption, setSortOption] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Read destination from URL query param too
  const urlParams = new URLSearchParams(location.search);
  const urlDestination = urlParams.get("destination") || search.destination;

  const { data, isLoading } = useQuery<HotelSearchResponse>(
    ["searchHotels", urlDestination, page, stars, types, facilities, maxPrice, sortOption],
    () =>
      searchHotels({
        destination: urlDestination || undefined,
        page,
        stars: stars.map(Number),
        types,
        facilities,
        maxPrice,
        sortOption: sortOption || undefined,
      }),
    { keepPreviousData: true }
  );

  const clearFilters = () => {
    setStars([]);
    setTypes([]);
    setFacilities([]);
    setMaxPrice(undefined);
    setSortOption("");
    setPage(1);
  };

  const hasFilters = stars.length > 0 || types.length > 0 || facilities.length > 0 || maxPrice || sortOption;

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900">Filters</h2>
        {hasFilters && (
          <button onClick={clearFilters} className="text-blue-600 text-sm font-medium hover:text-blue-700 flex items-center gap-1">
            <FaTimes className="text-xs" /> Clear all
          </button>
        )}
      </div>
      <div className="border-b border-gray-100 pb-6"><FilterRating selectedStars={stars} onChange={(s) => { setStars(s); setPage(1); }} /></div>
      <div className="border-b border-gray-100 pb-6"><FilterPrice maxPrice={maxPrice} onChange={(p) => { setMaxPrice(p); setPage(1); }} /></div>
      <div className="border-b border-gray-100 pb-6"><FilterHotelsType selectedTypes={types} onChange={(t) => { setTypes(t); setPage(1); }} /></div>
      <div><FilterFacilities selectedFacilities={facilities} onChange={(f) => { setFacilities(f); setPage(1); }} /></div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {urlDestination ? `Hotels in "${urlDestination}"` : "All Hotels"}
          </h1>
          {data && (
            <p className="text-gray-500 text-sm mt-1">
              {data.pagination.total} hotel{data.pagination.total !== 1 ? "s" : ""} found
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <FaSort className="text-gray-400 text-sm" />
            <select
              value={sortOption}
              onChange={(e) => { setSortOption(e.target.value); setPage(1); }}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sort by: Default</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="starDesc">Rating: High to Low</option>
              <option value="starAsc">Rating: Low to High</option>
            </select>
          </div>
          {/* Mobile filter toggle */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50"
          >
            <FaFilter className="text-xs" /> Filters {hasFilters && <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">{[stars.length, types.length, facilities.length, maxPrice ? 1 : 0].reduce((a, b) => a + b, 0)}</span>}
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Desktop filters sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sticky top-24">
            <FilterPanel />
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-3 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : !data || data.data.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
              <p className="text-5xl mb-4">🏨</p>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Hotels Found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
              {hasFilters && (
                <button onClick={clearFilters} className="btn-primary">
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {data.data.map((hotel) => (
                  <HotelCard key={hotel._id} hotel={hotel} />
                ))}
              </div>
              <Pagination page={data.pagination.page} pages={data.pagination.pages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-lg">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-400 hover:text-gray-600">
                <FaTimes className="text-xl" />
              </button>
            </div>
            <FilterPanel />
            <button onClick={() => setMobileFiltersOpen(false)} className="btn-primary w-full mt-6">
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
