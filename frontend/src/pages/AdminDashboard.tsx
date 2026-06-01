import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Link } from "react-router-dom";
import {
  fetchAdminStats,
  fetchAdminUsers,
  fetchAdminHotels,
  fetchAdminBookings,
  deleteAdminHotel,
  deleteAdminUser,
  updateUserRole,
} from "../api/admin";
import { useAppContext } from "../context/AppContext";
import StarRating from "../components/StarRating";
import {
  FaHotel, FaUsers, FaBookmark, FaDollarSign,
  FaTrash, FaEdit, FaCheckCircle, FaTimesCircle,
  FaTachometerAlt, FaChartBar, FaList, FaUserShield,
} from "react-icons/fa";

type Tab = "overview" | "hotels" | "users" | "bookings";

const STATUS_COLORS: Record<string, string> = {
  Confirmed: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Completed: "bg-blue-100 text-blue-700",
};

const AdminDashboard = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();

  const { data: stats, isLoading: statsLoading } = useQuery("adminStats", fetchAdminStats);
  const { data: users = [], isLoading: usersLoading } = useQuery("adminUsers", fetchAdminUsers, { enabled: tab === "users" });
  const { data: hotels = [], isLoading: hotelsLoading } = useQuery("adminHotels", fetchAdminHotels, { enabled: tab === "hotels" });
  const { data: bookings = [], isLoading: bookingsLoading } = useQuery("adminBookings", fetchAdminBookings, { enabled: tab === "bookings" });

  const { mutate: delHotel } = useMutation((id: string) => deleteAdminHotel(id), {
    onSuccess: () => { queryClient.invalidateQueries("adminHotels"); queryClient.invalidateQueries("adminStats"); showToast({ message: "Hotel deleted", type: "SUCCESS" }); },
    onError: () => showToast({ message: "Failed to delete hotel", type: "ERROR" }),
  });

  const { mutate: delUser } = useMutation((id: string) => deleteAdminUser(id), {
    onSuccess: () => { queryClient.invalidateQueries("adminUsers"); queryClient.invalidateQueries("adminStats"); showToast({ message: "User deleted", type: "SUCCESS" }); },
    onError: () => showToast({ message: "Failed to delete user", type: "ERROR" }),
  });

  const { mutate: changeRole } = useMutation(
    ({ id, role }: { id: string; role: string }) => updateUserRole(id, role),
    {
      onSuccess: () => { queryClient.invalidateQueries("adminUsers"); showToast({ message: "User role updated", type: "SUCCESS" }); },
      onError: () => showToast({ message: "Failed to update role", type: "ERROR" }),
    }
  );

  const TABS = [
    { key: "overview", label: "Overview", icon: <FaTachometerAlt /> },
    { key: "hotels", label: "Hotels", icon: <FaHotel /> },
    { key: "users", label: "Users", icon: <FaUsers /> },
    { key: "bookings", label: "Bookings", icon: <FaBookmark /> },
  ];

  const StatCard = ({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string | number; color: string }) => (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color}`}>{icon}</div>
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your platform</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-8 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as Tab)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex-1 justify-center ${
              tab === t.key ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {tab === "overview" && (
        <div className="space-y-8">
          {statsLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <div key={i} className="h-24 bg-gray-200 rounded-xl animate-pulse" />)}
            </div>
          ) : stats ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<FaHotel />} label="Total Hotels" value={stats.totalHotels} color="bg-blue-100 text-blue-600" />
                <StatCard icon={<FaUsers />} label="Total Users" value={stats.totalUsers} color="bg-purple-100 text-purple-600" />
                <StatCard icon={<FaBookmark />} label="Total Bookings" value={stats.totalBookings} color="bg-orange-100 text-orange-600" />
                <StatCard icon={<FaDollarSign />} label="Total Revenue" value={`$${stats.totalRevenue?.toLocaleString() || 0}`} color="bg-green-100 text-green-600" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Booking Status */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4">Booking Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500" /><span className="text-sm text-gray-600">Confirmed</span></div>
                      <span className="font-semibold">{stats.confirmedBookings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500" /><span className="text-sm text-gray-600">Cancelled</span></div>
                      <span className="font-semibold">{stats.cancelledBookings}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-gray-300" /><span className="text-sm text-gray-600">Others</span></div>
                      <span className="font-semibold">{stats.totalBookings - stats.confirmedBookings - stats.cancelledBookings}</span>
                    </div>
                  </div>
                </div>

                {/* Top Hotels */}
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-4">Top Performing Hotels</h3>
                  <div className="space-y-3">
                    {stats.topHotels?.map((h: any, i: number) => (
                      <div key={h._id} className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-yellow-400 text-white" : i === 1 ? "bg-gray-300 text-gray-700" : i === 2 ? "bg-orange-300 text-white" : "bg-gray-100 text-gray-600"}`}>{i+1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{h.name}</p>
                          <p className="text-xs text-gray-400">{h.city} • {h.totalBookings} bookings</p>
                        </div>
                        <span className="text-sm font-bold text-green-600">${h.revenue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Bookings */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Recent Bookings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-2 px-3 text-gray-500 font-medium">Guest</th>
                        <th className="text-left py-2 px-3 text-gray-500 font-medium">Hotel</th>
                        <th className="text-left py-2 px-3 text-gray-500 font-medium">Check-In</th>
                        <th className="text-left py-2 px-3 text-gray-500 font-medium">Amount</th>
                        <th className="text-left py-2 px-3 text-gray-500 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentBookings?.map((b: any) => (
                        <tr key={b._id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 px-3 font-medium">{b.firstName} {b.lastName}</td>
                          <td className="py-3 px-3 text-gray-600">{b.hotelName}</td>
                          <td className="py-3 px-3 text-gray-600">{new Date(b.checkIn).toLocaleDateString()}</td>
                          <td className="py-3 px-3 font-semibold text-green-600">${b.totalCost}</td>
                          <td className="py-3 px-3">
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${STATUS_COLORS[b.status] || "bg-gray-100 text-gray-600"}`}>{b.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* HOTELS TAB */}
      {tab === "hotels" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">All Hotels ({hotels.length})</h2>
            <Link to="/add-hotel" className="btn-primary text-sm py-2 flex items-center gap-2">
              + Add Hotel
            </Link>
          </div>
          {hotelsLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 bg-gray-200 rounded-xl animate-pulse" />)}</div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Hotel</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Location</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Price/Night</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Bookings</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Rating</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hotels.map((h: any) => (
                      <tr key={h._id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img src={h.imageUrls?.[0] || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=60"} alt=""
                              className="w-10 h-10 rounded-lg object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=60"; }} />
                            <div>
                              <p className="font-medium text-gray-900">{h.name}</p>
                              <p className="text-xs text-gray-400">{h.type}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{h.city}, {h.country}</td>
                        <td className="py-3 px-4 font-semibold text-blue-600">${h.pricePerNight}</td>
                        <td className="py-3 px-4 text-gray-600">{h.bookings?.length || 0}</td>
                        <td className="py-3 px-4"><StarRating rating={h.starRating} size="sm" /></td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Link to={`/edit-hotel/${h._id}`} className="text-blue-600 hover:text-blue-700 p-1.5 hover:bg-blue-50 rounded-lg transition-colors" title="Edit"><FaEdit /></Link>
                            <button onClick={() => { if(window.confirm("Delete this hotel?")) delHotel(h._id); }}
                              className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><FaTrash /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {tab === "users" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">All Users ({users.length})</h2>
          </div>
          {usersLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 bg-gray-200 rounded-xl animate-pulse" />)}</div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Name</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Location</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Role</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Joined</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u: any) => (
                      <tr key={u._id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                              {u.firstName?.[0]}{u.lastName?.[0]}
                            </div>
                            <span className="font-medium text-gray-900">{u.firstName} {u.lastName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{u.email}</td>
                        <td className="py-3 px-4 text-gray-600">{u.city}, {u.country}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400 text-xs">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => changeRole({ id: u._id, role: u.role === "admin" ? "user" : "admin" })}
                              className="text-purple-600 hover:text-purple-700 p-1.5 hover:bg-purple-50 rounded-lg transition-colors"
                              title={u.role === "admin" ? "Remove admin" : "Make admin"}
                            >
                              <FaUserShield />
                            </button>
                            <button
                              onClick={() => { if(window.confirm("Delete this user?")) delUser(u._id); }}
                              className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete user"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* BOOKINGS TAB */}
      {tab === "bookings" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-900">All Bookings ({bookings.length})</h2>
          </div>
          {bookingsLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 bg-gray-200 rounded-xl animate-pulse" />)}</div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Guest</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Hotel</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Check-In</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Check-Out</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Guests</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Amount</th>
                      <th className="text-left py-3 px-4 text-gray-500 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b: any) => (
                      <tr key={b._id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">{b.firstName} {b.lastName}</p>
                          <p className="text-xs text-gray-400">{b.email}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-700">{b.hotelName}</p>
                          <p className="text-xs text-gray-400">{b.hotelCity}</p>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{new Date(b.checkIn).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-gray-600">{new Date(b.checkOut).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-gray-600">{b.adultCount}A {b.childCount > 0 ? `${b.childCount}C` : ""}</td>
                        <td className="py-3 px-4 font-semibold text-green-600">${b.totalCost}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${STATUS_COLORS[b.status] || "bg-gray-100 text-gray-600"}`}>
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
