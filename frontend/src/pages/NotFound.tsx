import { Link } from "react-router-dom";
import { FaHotel } from "react-icons/fa";

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <div className="text-8xl mb-6">🏨</div>
    <h1 className="text-6xl font-extrabold text-gray-900 mb-2">404</h1>
    <h2 className="text-2xl font-bold text-gray-700 mb-4">Page Not Found</h2>
    <p className="text-gray-500 mb-8 max-w-md">
      Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
    </p>
    <div className="flex gap-4">
      <Link to="/" className="btn-primary flex items-center gap-2">
        <FaHotel /> Go Home
      </Link>
      <Link to="/search" className="btn-secondary">
        Browse Hotels
      </Link>
    </div>
  </div>
);

export default NotFound;
