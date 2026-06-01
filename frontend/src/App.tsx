import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext";
import { SearchContextProvider } from "./context/SearchContext";
import Layout from "./layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import Detail from "./pages/Detail";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import MyHotels from "./pages/MyHotels";
import AddHotel from "./pages/AddHotel";
import EditHotel from "./pages/EditHotel";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <AppContextProvider>
        <SearchContextProvider>
          <Routes>
            {/* Public routes */}
            <Route
              path="/"
              element={
                <Layout showHero>
                  <Home />
                </Layout>
              }
            />
            <Route
              path="/search"
              element={
                <Layout showSearch>
                  <Search />
                </Layout>
              }
            />
            <Route
              path="/detail/:hotelId"
              element={
                <Layout>
                  <Detail />
                </Layout>
              }
            />
            <Route
              path="/sign-in"
              element={
                <Layout>
                  <Login />
                </Layout>
              }
            />
            <Route
              path="/register"
              element={
                <Layout>
                  <Register />
                </Layout>
              }
            />

            {/* Protected routes */}
            <Route
              path="/booking/:hotelId"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Booking />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MyBookings />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-hotels"
              element={
                <ProtectedRoute>
                  <Layout>
                    <MyHotels />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-hotel"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddHotel />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-hotel/:hotelId"
              element={
                <ProtectedRoute>
                  <Layout>
                    <EditHotel />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin-only route */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <Layout>
                    <AdminDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <Layout>
                  <NotFound />
                </Layout>
              }
            />
          </Routes>
        </SearchContextProvider>
      </AppContextProvider>
    </Router>
  );
}

export default App;
